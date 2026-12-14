'use client';

import React, { useState } from 'react';
import { X, AlertCircle, Check } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { InterestCategory } from '@/types';
import { INTEREST_OPTIONS } from '@/lib/mockData';
import { calculateAge, getZodiacSign, validateBirthDate } from '@/lib/zodiac';

interface ProfileModalProps {
    onClose: () => void;
}

export function ProfileModal({ onClose }: ProfileModalProps) {
    const { profile, updateProfile } = useApp();
    const [name, setName] = useState(profile.name);
    const [birthDate, setBirthDate] = useState(profile.birthDate);
    const [interests, setInterests] = useState<InterestCategory[]>(profile.interests);
    const [error, setError] = useState<string | null>(null);

    const dateCheck = validateBirthDate(birthDate);
    const previewAge = dateCheck.valid ? calculateAge(birthDate) : null;
    const previewZodiac = dateCheck.valid ? getZodiacSign(birthDate) : null;

    const toggleInterest = (key: InterestCategory) => {
        setInterests((prev) =>
            prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
        );
    };

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        const check = validateBirthDate(birthDate);
        if (!check.valid) {
            setError(check.error ?? 'Некорректная дата рождения');
            return;
        }

        updateProfile({
            name: name.trim() || 'Гость',
            birthDate,
            interests,
        });
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full p-6 border border-slate-200">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-slate-900">Профиль и интересы</h2>
                    <button
                        onClick={onClose}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
                        aria-label="Закрыть"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSave} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Имя</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Как к вам обращаться?"
                            className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                            Дата рождения
                        </label>
                        <input
                            type="date"
                            value={birthDate}
                            onChange={(e) => {
                                setBirthDate(e.target.value);
                                setError(null);
                            }}
                            className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                        {error && (
                            <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                                <AlertCircle className="w-3.5 h-3.5" />
                                {error}
                            </p>
                        )}
                        {!error && previewAge !== null && previewZodiac && (
                            <p className="mt-1.5 text-xs text-slate-500">
                                Рассчитано: {previewAge} лет • {previewZodiac.symbol} {previewZodiac.name} (
                                {previewZodiac.element})
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                            Интересы (влияют на подборку новостей)
                        </label>
                        <div className="flex flex-wrap gap-2">
                            {INTEREST_OPTIONS.map((opt) => {
                                const selected = interests.includes(opt.key);
                                return (
                                    <button
                                        key={opt.key}
                                        type="button"
                                        onClick={() => toggleInterest(opt.key)}
                                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium border transition cursor-pointer ${selected
                                                ? 'bg-indigo-600 text-white border-indigo-600'
                                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                                            }`}
                                    >
                                        {selected && <Check className="w-3.5 h-3.5" />}
                                        {opt.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
                        >
                            Отмена
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 rounded-xl text-sm font-medium bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer"
                        >
                            Сохранить
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}