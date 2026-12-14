'use client';

import React, { useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatDateKey } from '@/lib/zodiac';

const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
const MONTHS = [
    'Январь',
    'Февраль',
    'Март',
    'Апрель',
    'Май',
    'Июнь',
    'Июль',
    'Август',
    'Сентябрь',
    'Октябрь',
    'Ноябрь',
    'Декабрь',
];

export function CalendarTile() {
    const { selectedDate, setSelectedDate, habits } = useApp();
    const [viewDate, setViewDate] = useState(() => {
        const [y, m] = selectedDate.split('-').map(Number);
        return new Date(y, m - 1, 1);
    });

    const todayKey = formatDateKey(new Date());
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();

    const firstDayOfMonth = new Date(year, month, 1);
    const startOffset = (firstDayOfMonth.getDay() + 6) % 7; // Пн = 0
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const completedDateSet = new Set(habits.flatMap((h) => h.completedDates));

    const goPrevMonth = () => setViewDate(new Date(year, month - 1, 1));
    const goNextMonth = () => setViewDate(new Date(year, month + 1, 1));
    const goToday = () => {
        const now = new Date();
        setViewDate(new Date(now.getFullYear(), now.getMonth(), 1));
        setSelectedDate(formatDateKey(now));
    };

    return (
        <section className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <CalendarIcon className="w-5 h-5 text-indigo-600" />
                    <h2 className="font-semibold text-slate-900">Календарь</h2>
                </div>
                <button
                    onClick={goToday}
                    className="text-xs font-medium text-indigo-600 hover:text-indigo-700 px-2 py-1 rounded-lg hover:bg-indigo-50 cursor-pointer"
                >
                    Сегодня
                </button>
            </div>

            <div className="flex items-center justify-between mb-3">
                <button
                    onClick={goPrevMonth}
                    className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer"
                    aria-label="Предыдущий месяц"
                >
                    <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-sm font-medium text-slate-800">
                    {MONTHS[month]} {year}
                </span>
                <button
                    onClick={goNextMonth}
                    className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer"
                    aria-label="Следующий месяц"
                >
                    <ChevronRight className="w-4 h-4" />
                </button>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center mb-1">
                {WEEKDAYS.map((day) => (
                    <div key={day} className="text-[11px] font-medium text-slate-400 py-1">
                        {day}
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-7 gap-1 text-center">
                {Array.from({ length: startOffset }).map((_, i) => (
                    <div key={`empty-${i}`} />
                ))}
                {Array.from({ length: daysInMonth }).map((_, idx) => {
                    const dayNum = idx + 1;
                    const dateKey = formatDateKey(new Date(year, month, dayNum));
                    const isSelected = dateKey === selectedDate;
                    const isToday = dateKey === todayKey;
                    const hasCompleted = completedDateSet.has(dateKey);

                    return (
                        <button
                            key={dateKey}
                            onClick={() => setSelectedDate(dateKey)}
                            className={`relative h-9 rounded-xl text-sm font-medium transition flex flex-col items-center justify-center cursor-pointer ${isSelected
                                    ? 'bg-indigo-600 text-white shadow-xs'
                                    : isToday
                                        ? 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200'
                                        : 'text-slate-700 hover:bg-slate-100'
                                }`}
                        >
                            <span>{dayNum}</span>
                            {hasCompleted && (
                                <span
                                    className={`w-1 h-1 rounded-full absolute bottom-1 ${isSelected ? 'bg-white' : 'bg-emerald-500'
                                        }`}
                                />
                            )}
                        </button>
                    );
                })}
            </div>

            <p className="mt-3 text-xs text-slate-500">
                Выбран день: <span className="font-medium text-slate-700">{selectedDate}</span>
            </p>
        </section>
    );
}