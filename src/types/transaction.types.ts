import type { TransactionType } from "../../generated/prisma";
import type { CategorySummary } from "./category.types";



export type TransactionFilter = {
    userId: string;
    date?: {
        gte: Date;
        lte: Date;
    },
    type?: TransactionType,
    categoryId?: string;
}

export interface TransactionSummary {
    totalIncomes: number;
    totalExpenses: number;
    balance: number;
    expensesByCategory: CategorySummary[];
}

