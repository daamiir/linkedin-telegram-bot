import { Vacancy } from '../types/vacancy';
import { escapeMarkdown } from './escaper';

export const formatVacancyPost = (vacancy: Vacancy): string =>
    [
        `💼 *${vacancy.title}*\n`,
        `📝 *Описание:*`,
        `${vacancy.description}\n`,
        `🏢 *Компания:* ${vacancy.company}`,
        `💰 *Зарплата:* ${vacancy.salary}`,
        `📍 *Локация:* ${vacancy.location}`,
        `📞 *Контакт:* ${vacancy.contact}`,
        `🔗 *Источник:* ${vacancy.source}`,
    ].join('\n');

export const formatAdminSuccess = (source: string, title: string, count: number): string => {
    const timestamp = new Date().toLocaleString('ru-RU', { timeZone: 'Asia/Almaty' });

    return [
        `✅ *Новая вакансия опубликована*\n`,
        `*Источник:* ${escapeMarkdown(source)}`,
        `*Название:* ${escapeMarkdown(title)}`,
        `*Время:* ${escapeMarkdown(timestamp)}\n`,
        `*Всего сегодня:* ${escapeMarkdown(count.toString())} вакансий`,
    ].join('\n');
};

export const formatAdminError = (source: string, errorDescription: string): string => {
    const timestamp = new Date().toLocaleString('ru-RU', { timeZone: 'Asia/Almaty' });

    return [
        `❌ *Ошибка при публикации*\n`,
        `*Источник:* ${escapeMarkdown(source)}`,
        `*Ошибка:* ${escapeMarkdown(errorDescription)}`,
        `*Время:* ${escapeMarkdown(timestamp)}`,
    ].join('\n');
};