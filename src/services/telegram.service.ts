import bot from '../lib/bot';
import { config } from '../config';
import { Vacancy } from '../types/vacancy';
import { formatVacancyPost, formatAdminSuccess, formatAdminError } from '../utils/formatter';
import logger from '../utils/logger';

const MARKDOWN_OPTIONS = { parse_mode: 'MarkdownV2' } as const;

class TelegramService {
    async sendVacancyToChannel(vacancy: Vacancy): Promise<void> {
        await bot.telegram.sendMessage(
            config.channelId,
            formatVacancyPost(vacancy),
            {
                ...MARKDOWN_OPTIONS,
                reply_markup: {
                    inline_keyboard: [[{ text: '🔗 Подробнее', url: vacancy.url }]],
                },
            }
        );
        logger.success(`Vacancy published: "${vacancy.title}"`);
    }

    async notifyAdminSuccess(source: string, title: string, count: number): Promise<void> {
        try {
            await bot.telegram.sendMessage(
                config.adminChatId,
                formatAdminSuccess(source, title, count),
                MARKDOWN_OPTIONS
            );
        } catch (err) {
            logger.error('Failed to notify admin about success:', err);
        }
    }

    async notifyAdminError(source: string, errorDescription: string): Promise<void> {
        try {
            await bot.telegram.sendMessage(
                config.adminChatId,
                formatAdminError(source, errorDescription),
                MARKDOWN_OPTIONS
            );
        } catch (err) {
            logger.error('Failed to notify admin about error:', err);
        }
    }
}

export const telegramService = new TelegramService();