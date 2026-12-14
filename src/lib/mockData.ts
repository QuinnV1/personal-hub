import { InterestCategory, NewsItem, TarotCard } from '@/types';

export const INTEREST_OPTIONS: {
    key: InterestCategory;
    label: string;
    color: string;
}[] = [
        { key: 'tech', label: 'Технологии и IT', color: 'bg-blue-100 text-blue-700' },
        { key: 'science', label: 'Наука', color: 'bg-violet-100 text-violet-700' },
        { key: 'business', label: 'Бизнес и финансы', color: 'bg-emerald-100 text-emerald-700' },
        { key: 'culture', label: 'Культура и медиа', color: 'bg-amber-100 text-amber-700' },
        { key: 'health', label: 'Здоровье и психология', color: 'bg-rose-100 text-rose-700' },
        { key: 'world', label: 'Мир и общество', color: 'bg-slate-100 text-slate-700' },
    ];

export const INTEREST_LABELS: Record<InterestCategory, string> = {
    tech: 'Технологии и IT',
    science: 'Наука',
    business: 'Бизнес и финансы',
    culture: 'Культура и медиа',
    health: 'Здоровье и психология',
    world: 'Мир и общество',
};

export const TAROT_DECK: TarotCard[] = [
    {
        id: 'fool',
        name: 'Шут',
        arcana: '0 — Старший аркан',
        meaning: 'Новое начало, спонтанность и готовность пробовать непривычное.',
        advice: 'Позвольте себе небольшой эксперимент без страха ошибиться.',
    },
    {
        id: 'magician',
        name: 'Маг',
        arcana: 'I — Старший аркан',
        meaning: 'Концентрация, инициатива и наличие всех нужных ресурсов.',
        advice: 'Выберите одну главную задачу и доведите её до ощутимого результата.',
    },
    {
        id: 'high-priestess',
        name: 'Верховная Жрица',
        arcana: 'II — Старший аркан',
        meaning: 'Интуиция, пауза для наблюдения и скрытые детали.',
        advice: 'Не спешите с выводами — сначала соберите больше контекста.',
    },
    {
        id: 'empress',
        name: 'Императрица',
        arcana: 'III — Старший аркан',
        meaning: 'Творчество, комфорт, рост и забота о себе.',
        advice: 'Уделите внимание среде вокруг себя и восстановите ресурс.',
    },
    {
        id: 'chariot',
        name: 'Колесница',
        arcana: 'VII — Старший аркан',
        meaning: 'Движение вперёд, дисциплина и преодоление препятствий.',
        advice: 'Держите фокус на цели и не распыляйтесь на мелкие отвлечения.',
    },
    {
        id: 'strength',
        name: 'Сила',
        arcana: 'VIII — Старший аркан',
        meaning: 'Спокойная уверенность, выдержка и мягкое влияние.',
        advice: 'Решайте сложные вопросы через терпение, а не через давление.',
    },
    {
        id: 'hermit',
        name: 'Отшельник',
        arcana: 'IX — Старший аркан',
        meaning: 'Осмысление, тишина и поиск собственного ответа.',
        advice: 'Выделите 20 минут без уведомлений, чтобы спокойно подумать.',
    },
    {
        id: 'wheel',
        name: 'Колесо Фортуны',
        arcana: 'X — Старший аркан',
        meaning: 'Поворотный момент, перемены и удачное стечение обстоятельств.',
        advice: 'Будьте гибкими: неожиданный поворот может сыграть в вашу пользу.',
    },
    {
        id: 'star',
        name: 'Звезда',
        arcana: 'XVII — Старший аркан',
        meaning: 'Вдохновение, ясность и спокойная вера в выбранный путь.',
        advice: 'Зафиксируйте идеи, которые придут сегодня — они пригодятся позже.',
    },
    {
        id: 'sun',
        name: 'Солнце',
        arcana: 'XIX — Старший аркан',
        meaning: 'Энергия, открытость, радость и заметный прогресс.',
        advice: 'Поделитесь результатами своей работы или поблагодарите близких.',
    },
];

const AFFIRMATIONS = [
    'Маленький регулярный шаг сегодня ценнее идеального плана на потом.',
    'Я выбираю ясность и спокойный темп вместо суеты.',
    'Каждая завершённая задача укрепляет мою уверенность.',
    'Достаточно сфокусироваться на одном важном деле за раз.',
    'Я замечаю свой прогресс и бережно отношусь к своему ресурсу.',
    'Новые идеи приходят, когда я оставляю пространство для тишины.',
    'Сегодня хороший день, чтобы упростить сложное и довести начатое.',
];

const HOROSCOPE_TEMPLATES = [
    'День благоприятен для структурных задач и наведения порядка в планах. Вечером полезно сменить обстановку.',
    'Хороший момент для общения и обмена идеями: случайный разговор может подсказать нестандартное решение.',
    'Лучше опираться на проверенные привычки и не брать на себя лишних обязательств. Короткий перерыв вернёт фокус.',
    'Энергия дня подходит для обучения и экспериментов. Не бойтесь тестировать новые подходы в работе.',
    'Обратите внимание на детали и мелочи — именно там сегодня скрыт главный результат. Вечер посвятите отдыху.',
    'Удачный день для творческих задач и личных проектов. Интуиция поможет быстро отсеять лишнее.',
];

function hashString(input: string): number {
    let hash = 0;
    for (let i = 0; i < input.length; i++) {
        hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
    }
    return hash;
}

export function getDailyAffirmation(dateKey: string): string {
    const index = hashString(dateKey) % AFFIRMATIONS.length;
    return AFFIRMATIONS[index];
}

export function getDailyHoroscope(dateKey: string, zodiacKey: string): string {
    const index = hashString(`${dateKey}-${zodiacKey}`) % HOROSCOPE_TEMPLATES.length;
    return HOROSCOPE_TEMPLATES[index];
}

export const MOCK_NEWS: NewsItem[] = [
    {
        id: 'mock-1',
        title: 'Демо-новость: Новые инструменты разработки интерфейсов ускоряют прототипирование',
        link: 'https://habr.com',
        source: 'Демо-лента (IT)',
        category: 'tech',
        pubDate: new Date().toISOString(),
        snippet: 'Показывается только при недоступности реальных RSS-источников.',
        isMock: true,
    },
    {
        id: 'mock-2',
        title: 'Демо-новость: Исследователи изучили влияние регулярных микропривычек на продуктивность',
        link: 'https://nplus1.ru',
        source: 'Демо-лента (Наука)',
        category: 'science',
        pubDate: new Date().toISOString(),
        snippet: 'Показывается только при недоступности реальных RSS-источников.',
        isMock: true,
    },
    {
        id: 'mock-3',
        title: 'Демо-новость: Как короткие перерывы помогают снижать когнитивную усталость',
        link: 'https://lenta.ru',
        source: 'Демо-лента (Здоровье)',
        category: 'health',
        pubDate: new Date().toISOString(),
        snippet: 'Показывается только при недоступности реальных RSS-источников.',
        isMock: true,
    },
];