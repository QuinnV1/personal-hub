'use client';

import React, { useState } from 'react';
import { Dices, Sparkles, MoonStar, RotateCcw } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { getZodiacSign, validateBirthDate } from '@/lib/zodiac';
import { getDailyAffirmation, getDailyHoroscope, TAROT_DECK } from '@/lib/mockData';

export function EntertainmentTile() {
    const { profile, selectedDate, tarotDraws, diceRolls, drawTarotForDate, rollDice } = useApp();
    const [diceSides, setDiceSides] = useState<number>(6);
    const [isRolling, setIsRolling] = useState(false);

    const isValidDate = validateBirthDate(profile.birthDate).valid;
    const zodiac = isValidDate ? getZodiacSign(profile.birthDate) : null;
    const affirmation = getDailyAffirmation(selectedDate);
    const horoscope = zodiac ? getDailyHoroscope(selectedDate, zodiac.key) : null;

    const currentTarotDraw = tarotDraws[selectedDate];
    const drawnCard = currentTarotDraw
        ? TAROT_DECK.find((c) => c.id === currentTarotDraw.cardId)
        : null;

    const lastRoll = diceRolls[0] ?? null;

    const handleRoll = () => {
        setIsRolling(true);
        setTimeout(() => {
            rollDice(diceSides);
            setIsRolling(false);
        }, 220);
    };

    return (
        <section className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-violet-600" />
                    <h2 className="font-semibold text-slate-900">Настрой дня и развлечения</h2>
                </div>
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-violet-50 text-violet-700 border border-violet-200">
                    Развлекательный раздел
                </span>
            </div>

            {/* Установка и гороскоп */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80">
                    <p className="text-xs font-semibold text-amber-800 mb-1">
                        Установка на {selectedDate}
                    </p>
                    <p className="text-sm text-slate-700 leading-relaxed">{affirmation}</p>
                </div>

                <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200/80">
                    <p className="text-xs font-semibold text-indigo-800 mb-1 flex items-center gap-1">
                        <MoonStar className="w-3.5 h-3.5" />
                        Гороскоп {zodiac ? `(${zodiac.symbol} ${zodiac.name})` : ''}
                    </p>
                    <p className="text-sm text-slate-700 leading-relaxed">
                        {horoscope ?? 'Укажите корректную дату рождения в профиле, чтобы увидеть гороскоп.'}
                    </p>
                </div>
            </div>

            {/* Таро и кубик */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* Карта Таро */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-3">
                    <div>
                        <div className="flex items-center justify-between mb-1.5">
                            <p className="text-xs font-semibold text-slate-700">Карта Таро на {selectedDate}</p>
                            {drawnCard && (
                                <button
                                    onClick={() => drawTarotForDate(selectedDate)}
                                    className="text-[11px] text-violet-600 hover:text-violet-700 inline-flex items-center gap-1 cursor-pointer"
                                    title="Перетянуть карту"
                                >
                                    <RotateCcw className="w-3 h-3" />
                                    Перетянуть
                                </button>
                            )}
                        </div>

                        {drawnCard ? (
                            <div className="space-y-1">
                                <p className="text-sm font-semibold text-violet-900">
                                    {drawnCard.name}{' '}
                                    <span className="text-xs font-normal text-slate-500">
                                        ({drawnCard.arcana}
                                        {currentTarotDraw.reversed ? ', перевёрнутая' : ''})
                                    </span>
                                </p>
                                <p className="text-xs text-slate-600">{drawnCard.meaning}</p>
                                <p className="text-xs text-violet-700 font-medium">Совет: {drawnCard.advice}</p>
                            </div>
                        ) : (
                            <p className="text-xs text-slate-500">
                                Нажмите кнопку ниже, чтобы вытянуть карту. Правило: карта сохраняется за выбранным
                                днём, при желании её можно перетянуть.
                            </p>
                        )}
                    </div>

                    {!drawnCard && (
                        <button
                            onClick={() => drawTarotForDate(selectedDate)}
                            className="w-full py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-medium transition cursor-pointer"
                        >
                            Вытянуть карту Таро
                        </button>
                    )}
                </div>

                {/* Виртуальный кубик */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-3">
                    <div>
                        <div className="flex items-center justify-between mb-1.5">
                            <p className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                                <Dices className="w-3.5 h-3.5 text-slate-600" />
                                Виртуальный кубик
                            </p>
                            <div className="flex gap-1">
                                {[6, 20].map((sides) => (
                                    <button
                                        key={sides}
                                        onClick={() => setDiceSides(sides)}
                                        className={`px-2 py-0.5 rounded-md text-[11px] font-medium cursor-pointer ${diceSides === sides
                                                ? 'bg-slate-800 text-white'
                                                : 'bg-white text-slate-600 border border-slate-200'
                                            }`}
                                    >
                                        d{sides}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {lastRoll ? (
                            <div className="flex items-center gap-3 mt-2">
                                <div
                                    className={`w-12 h-12 rounded-xl bg-white border-2 border-indigo-500 flex items-center justify-center text-xl font-bold text-indigo-700 shadow-xs transition-transform ${isRolling ? 'scale-90 rotate-12' : 'scale-100'
                                        }`}
                                >
                                    {lastRoll.result}
                                </div>
                                <div className="text-xs text-slate-500">
                                    <p className="font-medium text-slate-700">
                                        Выпало {lastRoll.result} из {lastRoll.sides}
                                    </p>
                                    {diceRolls.length > 1 && (
                                        <p className="mt-0.5">
                                            История: {diceRolls.slice(0, 5).map((r) => r.result).join(', ')}
                                        </p>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <p className="text-xs text-slate-500">
                                Нажмите «Бросить кубик», чтобы получить случайное число. Повторный бросок доступен
                                без ограничений.
                            </p>
                        )}
                    </div>

                    <button
                        onClick={handleRoll}
                        disabled={isRolling}
                        className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-900 disabled:opacity-60 text-white text-xs font-medium transition cursor-pointer"
                    >
                        {isRolling ? 'Бросаем...' : `Бросить кубик (d${diceSides})`}
                    </button>
                </div>
            </div>
        </section>
    );
}