'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
    Newspaper,
    RefreshCw,
    ThumbsUp,
    ThumbsDown,
    ExternalLink,
    AlertTriangle,
} from 'lucide-react';
import { NewsItem } from '@/types';
import { useApp } from '@/context/AppContext';
import { rankNews } from '@/lib/adaptation';
import { INTEREST_LABELS } from '@/lib/mockData';

export function NewsTile() {
    const { profile, adaptation, rateNews } = useApp();
    const [rawNews, setRawNews] = useState<NewsItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [warning, setWarning] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const loadNews = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch('/api/news');
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();
            setRawNews(data.items ?? []);
            setWarning(data.message ?? null);
        } catch {
            setError('Не удалось загрузить новости. Проверьте подключение и попробуйте снова.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadNews();
    }, [loadNews]);

    const rankedNews = useMemo(
        () => rankNews(rawNews, profile, adaptation),
        [rawNews, profile, adaptation]
    );

    return (
        <section className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col">
            <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                    <Newspaper className="w-5 h-5 text-blue-600" />
                    <h2 className="font-semibold text-slate-900">Персональная подборка новостей</h2>
                </div>
                <button
                    onClick={loadNews}
                    disabled={loading}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 disabled:opacity-50 cursor-pointer"
                >
                    <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                    Обновить
                </button>
            </div>

            {warning && (
                <div className="mb-4 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{warning}</span>
                </div>
            )}

            {error && (
                <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
                    {error}
                </div>
            )}

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="p-4 rounded-xl border border-slate-100 bg-slate-50 animate-pulse space-y-2">
                            <div className="h-3 w-24 bg-slate-200 rounded" />
                            <div className="h-4 w-full bg-slate-200 rounded" />
                            <div className="h-4 w-3/4 bg-slate-200 rounded" />
                            <div className="h-3 w-1/2 bg-slate-200 rounded" />
                        </div>
                    ))}
                </div>
            ) : rankedNews.length === 0 ? (
                <div className="text-center py-10 text-sm text-slate-400">
                    Новостей пока нет. Нажмите «Обновить».
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {rankedNews.slice(0, 12).map((item) => {
                        const isLiked = adaptation.likedIds.includes(item.id);
                        const isDisliked = adaptation.dislikedIds.includes(item.id);

                        return (
                            <article
                                key={item.id}
                                className={`p-4 rounded-xl border flex flex-col justify-between gap-3 transition ${isDisliked
                                        ? 'bg-slate-50/70 border-slate-200 opacity-70'
                                        : 'bg-white border-slate-200 hover:border-indigo-300'
                                    }`}
                            >
                                <div className="space-y-2">
                                    <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px]">
                                        <div className="flex items-center gap-1.5">
                                            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-medium">
                                                {INTEREST_LABELS[item.category]}
                                            </span>
                                            <span className="text-slate-500">{item.source}</span>
                                            {item.isMock && (
                                                <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800">
                                                    Демо
                                                </span>
                                            )}
                                        </div>
                                        <span className="font-semibold text-indigo-600">
                                            Рейтинг: {item.score > 0 ? `+${item.score}` : item.score}
                                        </span>
                                    </div>

                                    <a
                                        href={item.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group inline-flex items-start gap-1 text-sm font-semibold text-slate-900 hover:text-indigo-600 leading-snug"
                                    >
                                        <span>{item.title}</span>
                                        <ExternalLink className="w-3.5 h-3.5 shrink-0 mt-0.5 opacity-50 group-hover:opacity-100" />
                                    </a>

                                    {item.snippet && (
                                        <p className="text-xs text-slate-500 line-clamp-2">{item.snippet}</p>
                                    )}
                                </div>

                                <div className="pt-2 border-t border-slate-100 space-y-2">
                                    <p className="text-[11px] text-slate-500">
                                        <span className="font-medium text-slate-700">Почему в подборке:</span>{' '}
                                        {item.reasons.join(' • ')}
                                    </p>

                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => rateNews(item, 'like')}
                                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${isLiked
                                                    ? 'bg-emerald-600 text-white'
                                                    : 'bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700'
                                                }`}
                                        >
                                            <ThumbsUp className="w-3.5 h-3.5" />
                                            Интересно
                                        </button>

                                        <button
                                            onClick={() => rateNews(item, 'dislike')}
                                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${isDisliked
                                                    ? 'bg-rose-600 text-white'
                                                    : 'bg-slate-100 hover:bg-rose-50 text-slate-700 hover:text-rose-700'
                                                }`}
                                        >
                                            <ThumbsDown className="w-3.5 h-3.5" />
                                            Не интересно
                                        </button>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            )}
        </section>
    );
}