'use client';

import React from 'react';
import { X, RotateCcw } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { INTEREST_LABELS } from '@/lib/mockData';
import { InterestCategory } from '@/types';

interface AdaptationModalProps {
    onClose: () => void;
}

export function AdaptationModal({ onClose }: AdaptationModalProps) {
    const { adaptation, resetAdaptation } = useApp();
    const sourceEntries = Object.entries(adaptation.sourceWeights);

    return (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-xl max-w-xl w-full max-h-[85vh] flex flex-col border border-slate-200">
                <div className="flex items-center justify-between p-5 border-b border-slate-100">
                    <div>
                        <h2 className="text-lg font-semibold text-slate-900">Параметры адаптации</h2>
                        <p className="text-xs text-slate-500 mt-0.5">
                            Отметки «Интересно» (+2 к теме, +1 к источнику) и «Не интересно» (-2 / -1) меняют
                            порядок новостей.
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-5 overflow-y-auto space-y-5">
                    <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                            Веса тем (от -10 до +10)
                        </h3>
                        <div className="grid grid-cols-2 gap-2">
                            {(Object.keys(adaptation.categoryWeights) as InterestCategory[]).map((key) => {
                                const val = adaptation.categoryWeights[key];
                                return (
                                    <div
                                        key={key}
                                        className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm"
                                    >
                                        <span className="text-slate-700">{INTEREST_LABELS[key]}</span>
                                        <span
                                            className={`font-semibold ${val > 0
                                                    ? 'text-emerald-600'
                                                    : val < 0
                                                        ? 'text-rose-600'
                                                        : 'text-slate-400'
                                                }`}
                                        >
                                            {val > 0 ? `+${val}` : val}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {sourceEntries.length > 0 && (
                        <div>
                            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                                Веса источников (от -6 до +6)
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {sourceEntries.map(([src, val]) => (
                                    <span
                                        key={src}
                                        className="px-3 py-1 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700"
                                    >
                                        {src}: {val > 0 ? `+${val}` : val}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                            История сигналов ({adaptation.logs.length})
                        </h3>
                        {adaptation.logs.length === 0 ? (
                            <p className="text-xs text-slate-400">
                                Сигналов пока нет. Оцените любую новость или измените интересы профиля.
                            </p>
                        ) : (
                            <ul className="space-y-1.5">
                                {adaptation.logs.map((log) => (
                                    <li
                                        key={log.id}
                                        className="text-xs p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700"
                                    >
                                        {log.details}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>

                <div className="p-4 border-t border-slate-100 flex items-center justify-between">
                    <button
                        onClick={resetAdaptation}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium bg-rose-50 hover:bg-rose-100 text-rose-700 cursor-pointer"
                    >
                        <RotateCcw className="w-4 h-4" />
                        Сбросить адаптацию
                    </button>

                    <button
                        onClick={onClose}
                        className="px-4 py-2 rounded-xl text-sm font-medium bg-slate-900 hover:bg-slate-800 text-white cursor-pointer"
                    >
                        Готово
                    </button>
                </div>
            </div>
        </div>
    );
}