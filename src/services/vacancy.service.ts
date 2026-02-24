import { query } from '../lib/db';
import { RawVacancy } from '../types/vacancy';

const SQL = {
    getUnpublished: `
        SELECT * FROM table_1_linkedin_parser
        WHERE is_published = false
        ORDER BY id
        LIMIT 1
    `,
    markPublished: `
        UPDATE table_1_linkedin_parser
        SET is_published = true
        WHERE id = $1
    `,
    countPublishedToday: `
        SELECT count(*)::int AS count
        FROM table_1_linkedin_parser
        WHERE created_at >= CURRENT_DATE
          AND is_published = true
    `,
};

export class VacancyService {
    async getUnpublished(): Promise<RawVacancy[]> {
        const result = await query(SQL.getUnpublished);
        return result.rows as RawVacancy[];
    }

    async markPublished(id: number): Promise<void> {
        await query(SQL.markPublished, [id]);
    }

    async countPublishedToday(): Promise<number> {
        const result = await query(SQL.countPublishedToday);
        return result.rows[0].count as number;
    }
}