export enum BountyStatus {
    PENDING = 'PENDING',
    APPROVED = 'APPROVED',
    PAID = 'PAID',
}

export class Bounty {
    id: number;
    reportId: number;
    amount: number;
    status: BountyStatus;
    reason: string;
    createdAt: Date;
    updatedAt: Date;
}