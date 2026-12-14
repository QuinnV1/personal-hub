export interface ZodiacInfo {
    key: string;
    name: string;
    symbol: string;
    element: string;
}

export function formatDateKey(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

export function validateBirthDate(dateStr: string): { valid: boolean; error?: string } {
    if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
        return { valid: false, error: 'Введите корректную дату рождения' };
    }

    const [year, month, day] = dateStr.split('-').map(Number);
    const parsed = new Date(year, month - 1, day);

    if (
        parsed.getFullYear() !== year ||
        parsed.getMonth() !== month - 1 ||
        parsed.getDate() !== day
    ) {
        return { valid: false, error: 'Такой даты не существует в календаре' };
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (parsed > today) {
        return { valid: false, error: 'Дата рождения не может быть в будущем' };
    }

    const age = calculateAge(dateStr);
    if (age > 120) {
        return { valid: false, error: 'Проверьте год рождения (возраст больше 120 лет)' };
    }

    return { valid: true };
}

export function calculateAge(dateStr: string): number {
    const [year, month, day] = dateStr.split('-').map(Number);
    const today = new Date();
    let age = today.getFullYear() - year;
    const monthDiff = today.getMonth() + 1 - month;

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < day)) {
        age--;
    }

    return Math.max(0, age);
}

export function getZodiacSign(dateStr: string): ZodiacInfo {
    const [, month, day] = dateStr.split('-').map(Number);

    if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) {
        return { key: 'aries', name: 'Овен', symbol: '♈', element: 'Огонь' };
    }
    if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) {
        return { key: 'taurus', name: 'Телец', symbol: '♉', element: 'Земля' };
    }
    if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) {
        return { key: 'gemini', name: 'Близнецы', symbol: '♊', element: 'Воздух' };
    }
    if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) {
        return { key: 'cancer', name: 'Рак', symbol: '♋', element: 'Вода' };
    }
    if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) {
        return { key: 'leo', name: 'Лев', symbol: '♌', element: 'Огонь' };
    }
    if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) {
        return { key: 'virgo', name: 'Дева', symbol: '♍', element: 'Земля' };
    }
    if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) {
        return { key: 'libra', name: 'Весы', symbol: '♎', element: 'Воздух' };
    }
    if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) {
        return { key: 'scorpio', name: 'Скорпион', symbol: '♏', element: 'Вода' };
    }
    if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) {
        return { key: 'sagittarius', name: 'Стрелец', symbol: '♐', element: 'Огонь' };
    }
    if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) {
        return { key: 'capricorn', name: 'Козерог', symbol: '♑', element: 'Земля' };
    }
    if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) {
        return { key: 'aquarius', name: 'Водолей', symbol: '♒', element: 'Воздух' };
    }
    return { key: 'pisces', name: 'Рыбы', symbol: '♓', element: 'Вода' };
}