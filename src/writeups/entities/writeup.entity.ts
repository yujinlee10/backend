export enum WriteupCategory {
    XSS = 'XSS',
    CSRF = 'CSRF',
    SQL_INJECTION = 'SQL_INJECTION',
    OTHER = 'OTHER',
}

export class Writeup {
    id: number;
    title: string;
    content: string;
    author: string;
    category: WriteupCategory;
    views: number;
    likes: number;
    createdAt: Date;
    updatedAt: Date;
}