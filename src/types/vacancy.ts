export interface RawVacancy {
    id: number;
    source: string;
    title: string;
    company: string;
    location: string;
    url: string;
    description: string;
    salary: string;
    contact: string;
    desc200: string;
    contact_norm: string;
    created_at: Date;
    updated_at: Date;
    is_published: boolean
}

export type Company = string | 'не указана';
export type Salary = string | 'не указана';
export type Location = 
    'Almaty' | 'Astana' | 'Karaganda' |
    'Алматы' | 'Астана' | 'Караганда' | 
    'не указана';

export interface Vacancy {
    id: number;
    title: string;
    description: string;
    company: Company;
    salary: Salary;
    location: Location;
    contact: string;
    source: string;
    url: string;
}