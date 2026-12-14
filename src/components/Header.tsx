'use client';

import React from 'react';
import { SlidersHorizontal, Sparkles, User } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { calculateAge, getZodiacSign, validateBirthDate } from '@/lib/zodiac';
import { INTEREST_LABELS } from '@/lib/mockData';

interface HeaderProps {
    onOpenProfile: () => void;
    onOpenAdaptation: () => void;
}

export function Header({ onOpenProfile, onOpenAdaptation }: HeaderProps) {
    const { profile, adaptation } = useApp();
    const isValidDate = validateBirthDate(profile.birthDate).valid;
    const age = isValidDate ? calculateAge(profile.birthDate) : null;
    const zodiac = isValidDate ? getZodiacSign(profile.birthDate) : null;
    const activeSignals = adaptation.likedIds.length + adaptation.dislikedIds.length;

    return (
        <header className="bg-white/90 backdrop-blur border-b border-slate-200 sticky top-0 z-30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-sm shrink-0">
                        <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                        <h1 className="text-lg font-semibold text-slate-900 leading-tight">
                            Личный кабинет — {profile.name}
                        </h1>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 mt-0.5">
                            {age !== null && <span>Возраст: {age}</span>}
                            {zodiac && (
                                <span>
                                    • {zodiac.symbol} {zodiac.name} ({zodiac.element})
                                </span>
                            )}
                            {profile.interests.length > 0 && (
                                <span className="hidden md:inline">
                                    • Интересы: {profile.interests.map((k) => INTEREST_LABELS[k]).join(', ')}
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={onOpenAdaptation}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 transition cursor-pointer"
                    >
                        <SlidersHorizontal className="w-4 h-4" />
                        <span>Адаптация</span>
                        {activeSignals > 0 && (
                            <span className="ml-1 px-1.5 py-0.5 text-xs rounded-full bg-indigo-600 text-white">
                                {activeSignals}
                            </span>
                        )}
                    </button>

                    <button
                        onClick={onOpenProfile}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition cursor-pointer"
                    >
                        <User className="w-4 h-4" />
                        <span>Профиль</span>
                    </button>
                </div>
            </div>
        </header>
    );
}