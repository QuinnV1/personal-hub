export type InterestCategory =
    | 'tech'
    | 'science'
    | 'business'
    | 'culture'
    | 'health'
    | 'world';

export interface UserProfile {
    name: string;
    birthDate: string;
    interests: InterestCategory[];
}

export interface Habit {
    id: string;
    title: string;
    createdAt: string;
    completedDates: string[];
}

export interface NewsItem {
    id: string;
    title: string;
    link: string;
    source: string;
    category: InterestCategory;
    pubDate: string;
    snippet?: string;
    isMock?: boolean;
}

export interface RankedNewsItem extends NewsItem {
    score: number;
    reasons: string[];
}

export interface AdaptationLogEntry {
    id: string;
    timestamp: string;
    action: 'like' | 'dislike' | 'interest_change' | 'reset';
    target: string;
    delta: number;
    details: string;
}

export interface AdaptationState {
    categoryWeights: Record<InterestCategory, number>;
    sourceWeights: Record<string, number>;
    likedIds: string[];
    dislikedIds: string[];
    logs: AdaptationLogEntry[];
}

export interface TarotCard {
    id: string;
    name: string;
    arcana: string;
    meaning: string;
    advice: string;
}

export interface DailyTarotDraw {
    date: string;
    cardId: string;
    reversed: boolean;
    drawnAt: string;
}

export interface DiceRoll {
    id: string;
    sides: number;
    result: number;
    rolledAt: string;
}