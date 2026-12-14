'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
    AdaptationState,
    DailyTarotDraw,
    DiceRoll,
    Habit,
    NewsItem,
    UserProfile,
} from '@/types';
import { clamp, DEFAULT_ADAPTATION_STATE } from '@/lib/adaptation';
import { formatDateKey } from '@/lib/zodiac';
import { INTEREST_LABELS, TAROT_DECK } from '@/lib/mockData';

const STORAGE_KEY = 'personal_hub_state_v1';

interface PersistedData {
    profile: UserProfile;
    habits: Habit[];
    adaptation: AdaptationState;
    tarotDraws: Record<string, DailyTarotDraw>;
    diceRolls: DiceRoll[];
}

const DEFAULT_DATA: PersistedData = {
    profile: {
        name: 'Гость',
        birthDate: '1998-05-15',
        interests: ['tech', 'science'],
    },
    habits: [
        {
            id: 'habit-default-1',
            title: 'Выпить стакан воды утром',
            createdAt: new Date().toISOString(),
            completedDates: [],
        },
        {
            id: 'habit-default-2',
            title: '20 минут чтения или обучения',
            createdAt: new Date().toISOString(),
            completedDates: [],
        },
    ],
    adaptation: DEFAULT_ADAPTATION_STATE,
    tarotDraws: {},
    diceRolls: [],
};

interface AppContextValue extends PersistedData {
    isHydrated: boolean;
    selectedDate: string;
    setSelectedDate: (dateKey: string) => void;
    updateProfile: (profile: UserProfile) => void;
    addHabit: (title: string) => void;
    toggleHabitForDate: (habitId: string, dateKey: string) => void;
    deleteHabit: (habitId: string) => void;
    rateNews: (item: NewsItem, rating: 'like' | 'dislike') => void;
    resetAdaptation: () => void;
    drawTarotForDate: (dateKey: string) => DailyTarotDraw;
    rollDice: (sides?: number) => DiceRoll;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
    const [data, setData] = useState<PersistedData>(DEFAULT_DATA);
    const [selectedDate, setSelectedDate] = useState<string>('');
    const [isHydrated, setIsHydrated] = useState(false);

    useEffect(() => {
        setSelectedDate(formatDateKey(new Date()));

        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw) as Partial<PersistedData>;
                setData({
                    profile: parsed.profile ?? DEFAULT_DATA.profile,
                    habits: parsed.habits ?? DEFAULT_DATA.habits,
                    adaptation: {
                        ...DEFAULT_ADAPTATION_STATE,
                        ...(parsed.adaptation ?? {}),
                        categoryWeights: {
                            ...DEFAULT_ADAPTATION_STATE.categoryWeights,
                            ...(parsed.adaptation?.categoryWeights ?? {}),
                        },
                    },
                    tarotDraws: parsed.tarotDraws ?? {},
                    diceRolls: parsed.diceRolls ?? [],
                });
            }
        } catch {
            // Если localStorage повреждён, используем значения по умолчанию
        } finally {
            setIsHydrated(true);
        }
    }, []);

    useEffect(() => {
        if (!isHydrated) return;
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        } catch {
            // Игнорируем ошибку переполнения хранилища
        }
    }, [data, isHydrated]);

    const updateProfile = (newProfile: UserProfile) => {
        setData((prev) => {
            const interestsChanged =
                prev.profile.interests.slice().sort().join(',') !==
                newProfile.interests.slice().sort().join(',');

            const nextLogs = interestsChanged
                ? [
                    {
                        id: crypto.randomUUID(),
                        timestamp: new Date().toISOString(),
                        action: 'interest_change' as const,
                        target: newProfile.interests.map((k) => INTEREST_LABELS[k]).join(', ') || 'Нет',
                        delta: 0,
                        details: 'Обновлены интересы профиля — порядок новостей пересчитан',
                    },
                    ...prev.adaptation.logs,
                ].slice(0, 30)
                : prev.adaptation.logs;

            return {
                ...prev,
                profile: newProfile,
                adaptation: {
                    ...prev.adaptation,
                    logs: nextLogs,
                },
            };
        });
    };

    const addHabit = (title: string) => {
        const trimmed = title.trim();
        if (!trimmed) return;
        const newHabit: Habit = {
            id: crypto.randomUUID(),
            title: trimmed,
            createdAt: new Date().toISOString(),
            completedDates: [],
        };
        setData((prev) => ({
            ...prev,
            habits: [newHabit, ...prev.habits],
        }));
    };

    const toggleHabitForDate = (habitId: string, dateKey: string) => {
        setData((prev) => ({
            ...prev,
            habits: prev.habits.map((habit) => {
                if (habit.id !== habitId) return habit;
                const exists = habit.completedDates.includes(dateKey);
                return {
                    ...habit,
                    completedDates: exists
                        ? habit.completedDates.filter((d) => d !== dateKey)
                        : [...habit.completedDates, dateKey],
                };
            }),
        }));
    };

    const deleteHabit = (habitId: string) => {
        setData((prev) => ({
            ...prev,
            habits: prev.habits.filter((h) => h.id !== habitId),
        }));
    };

    const rateNews = (item: NewsItem, rating: 'like' | 'dislike') => {
        setData((prev) => {
            const wasLiked = prev.adaptation.likedIds.includes(item.id);
            const wasDisliked = prev.adaptation.dislikedIds.includes(item.id);

            let catDelta = 0;
            let srcDelta = 0;
            let likedIds = prev.adaptation.likedIds.filter((id) => id !== item.id);
            let dislikedIds = prev.adaptation.dislikedIds.filter((id) => id !== item.id);
            let details = '';

            if (rating === 'like') {
                if (wasLiked) {
                    // Повторный клик — снимаем лайк
                    catDelta = -2;
                    srcDelta = -1;
                    details = `Снята отметка «Интересно»: тема ${INTEREST_LABELS[item.category]} (-2), источник ${item.source} (-1)`;
                } else {
                    // Если раньше был дизлайк, компенсируем его (+2/+1) и добавляем лайк (+2/+1)
                    catDelta = wasDisliked ? 4 : 2;
                    srcDelta = wasDisliked ? 2 : 1;
                    likedIds = [...likedIds, item.id];
                    details = `«Интересно»: тема ${INTEREST_LABELS[item.category]} (+2), источник ${item.source} (+1)`;
                }
            } else {
                if (wasDisliked) {
                    // Повторный клик — снимаем дизлайк
                    catDelta = 2;
                    srcDelta = 1;
                    details = `Снята отметка «Не интересно»: тема ${INTEREST_LABELS[item.category]} (+2), источник ${item.source} (+1)`;
                } else {
                    // Если раньше был лайк, компенсируем его (-2/-1) и добавляем дизлайк (-2/-1)
                    catDelta = wasLiked ? -4 : -2;
                    srcDelta = wasLiked ? -2 : -1;
                    dislikedIds = [...dislikedIds, item.id];
                    details = `«Не интересно»: тема ${INTEREST_LABELS[item.category]} (-2), источник ${item.source} (-1)`;
                }
            }

            const currentCatWeight = prev.adaptation.categoryWeights[item.category] ?? 0;
            const currentSrcWeight = prev.adaptation.sourceWeights[item.source] ?? 0;

            const logEntry = {
                id: crypto.randomUUID(),
                timestamp: new Date().toISOString(),
                action: rating,
                target: `${INTEREST_LABELS[item.category]} / ${item.source}`,
                delta: catDelta,
                details,
            };

            return {
                ...prev,
                adaptation: {
                    categoryWeights: {
                        ...prev.adaptation.categoryWeights,
                        [item.category]: clamp(currentCatWeight + catDelta, -10, 10),
                    },
                    sourceWeights: {
                        ...prev.adaptation.sourceWeights,
                        [item.source]: clamp(currentSrcWeight + srcDelta, -6, 6),
                    },
                    likedIds,
                    dislikedIds,
                    logs: [logEntry, ...prev.adaptation.logs].slice(0, 30),
                },
            };
        });
    };

    const resetAdaptation = () => {
        setData((prev) => ({
            ...prev,
            adaptation: {
                ...DEFAULT_ADAPTATION_STATE,
                categoryWeights: { ...DEFAULT_ADAPTATION_STATE.categoryWeights },
                logs: [
                    {
                        id: crypto.randomUUID(),
                        timestamp: new Date().toISOString(),
                        action: 'reset',
                        target: 'Все веса',
                        delta: 0,
                        details: 'Параметры адаптации сброшены к начальным значениям',
                    },
                ],
            },
        }));
    };

    const drawTarotForDate = (dateKey: string): DailyTarotDraw => {
        const randomCard = TAROT_DECK[Math.floor(Math.random() * TAROT_DECK.length)];
        const draw: DailyTarotDraw = {
            date: dateKey,
            cardId: randomCard.id,
            reversed: Math.random() < 0.3,
            drawnAt: new Date().toISOString(),
        };
        setData((prev) => ({
            ...prev,
            tarotDraws: {
                ...prev.tarotDraws,
                [dateKey]: draw,
            },
        }));
        return draw;
    };

    const rollDice = (sides = 6): DiceRoll => {
        const result = Math.floor(Math.random() * sides) + 1;
        const roll: DiceRoll = {
            id: crypto.randomUUID(),
            sides,
            result,
            rolledAt: new Date().toISOString(),
        };
        setData((prev) => ({
            ...prev,
            diceRolls: [roll, ...prev.diceRolls].slice(0, 10),
        }));
        return roll;
    };

    return (
        <AppContext.Provider
            value={{
                ...data,
                isHydrated,
                selectedDate,
                setSelectedDate,
                updateProfile,
                addHabit,
                toggleHabitForDate,
                deleteHabit,
                rateNews,
                resetAdaptation,
                drawTarotForDate,
                rollDice,
            }}
        >
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const ctx = useContext(AppContext);
    if (!ctx) {
        throw new Error('useApp должен использоваться внутри AppProvider');
    }
    return ctx;
}