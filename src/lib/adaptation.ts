import {
    AdaptationState,
    InterestCategory,
    NewsItem,
    RankedNewsItem,
    UserProfile,
} from '@/types';
import { INTEREST_LABELS } from './mockData';

export const DEFAULT_CATEGORY_WEIGHTS: Record<InterestCategory, number> = {
    tech: 0,
    science: 0,
    business: 0,
    culture: 0,
    health: 0,
    world: 0,
};

export const DEFAULT_ADAPTATION_STATE: AdaptationState = {
    categoryWeights: { ...DEFAULT_CATEGORY_WEIGHTS },
    sourceWeights: {},
    likedIds: [],
    dislikedIds: [],
    logs: [],
};

export function clamp(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value));
}

export function rankNews(
    items: NewsItem[],
    profile: UserProfile,
    adaptation: AdaptationState
): RankedNewsItem[] {
    const now = Date.now();
    const oneDayMs = 24 * 60 * 60 * 1000;

    const filteredItems =
        profile.interests.length > 0
            ? items.filter((item) => profile.interests.includes(item.category))
            : items;

    return filteredItems
        .map((item) => {
            let score = 0;
            const reasons: string[] = [];

            // 1. Совпадение с интересами профиля
            if (profile.interests.includes(item.category)) {
                score += 5;
                reasons.push(`Интерес профиля: ${INTEREST_LABELS[item.category]} (+5)`);
            }

            // 2. Адаптивный вес категории
            const catWeight = adaptation.categoryWeights[item.category] ?? 0;
            if (catWeight !== 0) {
                score += catWeight;
                const sign = catWeight > 0 ? '+' : '';
                reasons.push(`Адаптация темы (${sign}${catWeight})`);
            }

            // 3. Адаптивный вес источника
            const srcWeight = adaptation.sourceWeights[item.source] ?? 0;
            if (srcWeight !== 0) {
                score += srcWeight;
                const sign = srcWeight > 0 ? '+' : '';
                reasons.push(`Источник «${item.source}» (${sign}${srcWeight})`);
            }

            // 4. Прямая оценка конкретной новости
            if (adaptation.likedIds.includes(item.id)) {
                score += 3;
                reasons.push('Отмечено «Интересно» (+3)');
            } else if (adaptation.dislikedIds.includes(item.id)) {
                score -= 8;
                reasons.push('Отмечено «Не интересно» (-8)');
            }

            // 5. Свежесть публикации
            const pubTime = new Date(item.pubDate).getTime();
            if (!Number.isNaN(pubTime) && now - pubTime < oneDayMs) {
                score += 1;
                reasons.push('Свежая за 24ч (+1)');
            }

            if (reasons.length === 0) {
                reasons.push('Общая лента (базовый приоритет)');
            }

            return {
                ...item,
                score,
                reasons,
            };
        })
        .sort((a, b) => {
            if (b.score !== a.score) return b.score - a.score;
            return new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime();
        });
}