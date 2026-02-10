import type { TransactionType } from "../../generated/prisma";



export type TransactionFilter = {
    userId: string;
    date?: {
        gte: Date;
        lte: Date;
    },
    type?: TransactionType,
    categoryId?: string;
}