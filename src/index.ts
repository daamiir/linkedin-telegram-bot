import { closePool } from './lib/db';
import { VacancyService } from './services/vacancy.service';
import { telegramService } from './services/telegram.service';
import { cleanerVacancies } from './utils/cleaner';
import logger from './utils/logger';

const vacancyService = new VacancyService();

async function main(): Promise<void> {
    logger.info('Fetching unpublished vacancies from DB...');
    const rawVacancies = await vacancyService.getUnpublished();
    logger.info(`Found ${rawVacancies.length} raw vacancies`);

    const vacancies = cleanerVacancies(rawVacancies);
    logger.info(`Cleaned and valid vacancies: ${vacancies.length}`);

    if (vacancies.length === 0) {
        logger.warn('No vacancies to publish. Exiting.');
        return;
    }

    logger.info('Publishing vacancies to Telegram...');

    for (const vacancy of vacancies) {
        try {
            await telegramService.sendVacancyToChannel(vacancy);
            await vacancyService.markPublished(vacancy.id);

            const count = await vacancyService.countPublishedToday();
            await telegramService.notifyAdminSuccess(vacancy.source, vacancy.title, count);

        } catch (error: any) {
            logger.error(`Failed to publish "${vacancy.title}":`, error);
            await telegramService.notifyAdminError(vacancy.source, error.message || 'Unknown error');
        }
    }

    logger.success('All done!');
}

main()
    .catch((error) => {
        logger.error('Fatal error in main:', error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await closePool();
    });