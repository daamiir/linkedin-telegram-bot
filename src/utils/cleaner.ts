import { RawVacancy, Vacancy, Location } from '../types/vacancy';
import { escapeMarkdown } from './escaper';

const DESCRIPTION_MAX_LENGTH = 500;
const FALLBACK_URL = 'https://linkedin.com';


export const cleanerVacancies = (vacancies: RawVacancy[]): Vacancy[] => {
    return vacancies
        .filter(v => v.title && v.url)
        .map((vacancy: RawVacancy): Vacancy => {
            const description = (vacancy.description || '').trim();

            const truncatedDescription = description.length > DESCRIPTION_MAX_LENGTH
                ? description.substring(0, DESCRIPTION_MAX_LENGTH) + '...'
                : description;

            return {
                id: vacancy.id,
                title: escapeMarkdown(vacancy.title.trim()),
                description: escapeMarkdown(truncatedDescription),
                company: escapeMarkdown((vacancy.company || 'не указана').trim()),
                salary: escapeMarkdown((vacancy.salary || 'не указана').trim()),
                location: escapeMarkdown((vacancy.location || 'не указана').trim()) as Location,
                contact: escapeMarkdown((vacancy.contact || '').trim()),
                source: escapeMarkdown(vacancy.source || 'LinkedIn').trim(), 
                url: (vacancy.url || FALLBACK_URL).trim(), 
            };
        });
};