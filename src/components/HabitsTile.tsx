'use client';

import React, { useState } from 'react';
import { CheckCircle2, Circle, Plus, Trash2, Flame } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export function HabitsTile() {
    const { habits, selectedDate, addHabit, toggleHabitForDate, deleteHabit } = useApp();
    const [title, setTitle] = useState('');

    const completedCount = habits.filter((h) => h.completedDates.includes(selectedDate)).length;
    const progress = habits.length > 0 ? Math.round((completedCount / habits.length) * 100) : 0;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;
        addHabit(title);
        setTitle('');
    };

    return (
        <section className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col">
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                    <Flame className="w-5 h-5 text-emerald-600" />
                    <h2 className="font-semibold text-slate-900">Привычки</h2>
                </div>
                <span className="text-xs font-medium text-slate-500">
                    {completedCount} из {habits.length} за {selectedDate}
                </span>
            </div>

            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-4">
                <div
                    className="h-full bg-emerald-500 transition-all duration-300"
                    style={{ width: `${progress}%` }}
                />
            </div>

            <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Новая привычка..."
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button
                    type="submit"
                    className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium inline-flex items-center gap-1 cursor-pointer"
                >
                    <Plus className="w-4 h-4" />
                    <span className="hidden sm:inline">Добавить</span>
                </button>
            </form>

            {habits.length === 0 ? (
                <div className="text-center py-8 text-sm text-slate-400">
                    Привычек пока нет. Добавьте первую выше!
                </div>
            ) : (
                <ul className="space-y-2 overflow-y-auto max-h-64 pr-1">
                    {habits.map((habit) => {
                        const done = habit.completedDates.includes(selectedDate);
                        return (
                            <li
                                key={habit.id}
                                className={`flex items-center justify-between gap-2 p-2.5 rounded-xl border transition ${done
                                        ? 'bg-emerald-50/70 border-emerald-200'
                                        : 'bg-slate-50/60 border-slate-200/80 hover:bg-slate-50'
                                    }`}
                            >
                                <button
                                    onClick={() => toggleHabitForDate(habit.id, selectedDate)}
                                    className="flex items-center gap-2.5 text-left flex-1 cursor-pointer"
                                >
                                    {done ? (
                                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                                    ) : (
                                        <Circle className="w-5 h-5 text-slate-400 shrink-0" />
                                    )}
                                    <div>
                                        <p
                                            className={`text-sm font-medium ${done ? 'line-through text-slate-500' : 'text-slate-800'
                                                }`}
                                        >
                                            {habit.title}
                                        </p>
                                        <p className="text-[11px] text-slate-400">
                                            Всего выполнено: {habit.completedDates.length} дн.
                                        </p>
                                    </div>
                                </button>

                                <button
                                    onClick={() => deleteHabit(habit.id)}
                                    className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 cursor-pointer"
                                    aria-label="Удалить привычку"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </li>
                        );
                    })}
                </ul>
            )}
        </section>
    );
}