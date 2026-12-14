import { NextResponse } from 'next/server';
import { XMLParser } from 'fast-xml-parser';
import { InterestCategory, NewsItem } from '@/types';
import { MOCK_NEWS } from '@/lib/mockData';

interface FeedConfig {
    url: string;
    source: string;
    category: InterestCategory;
}

const FEEDS: FeedConfig[] = [
    { url: 'https://habr.com/ru/rss/articles/?fl=ru', source: 'Habr', category: 'tech' },
    { url: 'https://nplus1.ru/rss', source: 'N+1', category: 'science' },
    { url: 'https://lenta.ru/rss/news/economics', source: 'Lenta.ru', category: 'business' },
    { url: 'https://lenta.ru/rss/news/culture', source: 'Lenta.ru', category: 'culture' },
    { url: 'https://lenta.ru/rss/news/life', source: 'Lenta.ru', category: 'health' },
    { url: 'https://lenta.ru/rss/news/world', source: 'Lenta.ru', category: 'world' },
];

const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: '',
});

function stripHtml(text: unknown): string {
    if (typeof text !== 'string') return '';
    return text
        .replace(/<[^>]*>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 160);
}

async function fetchFeed(feed: FeedConfig): Promise<NewsItem[]> {
    const res = await fetch(feed.url, {
        signal: AbortSignal.timeout(5000),
        next: { revalidate: 300 },
        headers: {
            'User-Agent': 'PersonalHubRSSReader/1.0',
        },
    });

    if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
    }

    const xml = await res.text();
    const parsed = parser.parse(xml);
    const rawItems = parsed?.rss?.channel?.item;
    const itemsArray = Array.isArray(rawItems) ? rawItems : rawItems ? [rawItems] : [];

    return itemsArray.slice(0, 5).map((entry: Record<string, unknown>, idx: number) => {
        const title = typeof entry.title === 'string' ? entry.title.trim() : 'Без заголовка';
        const link = typeof entry.link === 'string' ? entry.link.trim() : '#';
        const pubDate =
            typeof entry.pubDate === 'string' ? entry.pubDate : new Date().toISOString();

        return {
            id: `${feed.category}-${feed.source}-${idx}-${link.slice(-16)}`,
            title,
            link,
            source: feed.source,
            category: feed.category,
            pubDate,
            snippet: stripHtml(entry.description),
            isMock: false,
        };
    });
}

export async function GET() {
    const results = await Promise.allSettled(FEEDS.map((feed) => fetchFeed(feed)));

    const items: NewsItem[] = [];
    const failedSources: string[] = [];

    results.forEach((result, index) => {
        if (result.status === 'fulfilled') {
            items.push(...result.value);
        } else {
            failedSources.push(`${FEEDS[index].source} (${FEEDS[index].category})`);
        }
    });

    if (items.length === 0) {
        return NextResponse.json({
            items: MOCK_NEWS,
            failedSources,
            isFallback: true,
            message: 'Реальные источники новостей временно недоступны. Показаны демонстрационные данные.',
        });
    }

    return NextResponse.json({
        items,
        failedSources,
        isFallback: false,
        message:
            failedSources.length > 0
                ? `Часть источников недоступна: ${failedSources.join(', ')}`
                : null,
    });
}