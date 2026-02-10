import { z } from "zod";
import { ObjectId } from "mongodb";
import { TransactionType } from "../../generated/prisma";

const isValideObjectId = (id: string): boolean => {
    return ObjectId.isValid(id);
}

export const createTransactionSchema = z.object({
    description: z.string().min(1, 'A descrição é obrigatória'),
    amount: z.number().positive('O valor deve ser positivo'),
    date: z.coerce.date({
        errorMap: () => ({ message: 'Data inválida' })
    }),
    categoryId: z.string().refine(isValideObjectId, {
        message: 'ID de categoria inválido'
    }),
    type: z.enum([TransactionType.INCOME, TransactionType.EXPENSE], {
        errorMap: () => ({ message: 'Tipo de transação inválido' })
    })
})

export const getTransactionsSchema = z.object({
    month: z.string().optional(),
    year: z.string().optional(),
    type: z.enum([TransactionType.INCOME, TransactionType.EXPENSE], {
        errorMap: () => ({ message: 'Tipo de transação inválido' })
    }).optional(),
    categoryId: z.string().refine(isValideObjectId, {
        message: 'ID de categoria inválido'
    }).optional(),
})

export const getTransactionsSummarySchema = z.object({
    month: z.string({message: 'O mês é obrigatório'}),
    year: z.string({message: 'O ano é obrigatório'}),
})

export const deleteTransactionSchema = z.object({
    id: z.string().refine(isValideObjectId, {
        message: 'ID de transação inválido'
    })
})

export type GetTransactionsQuery = z.infer<typeof getTransactionsSchema>;
export type GetTransactionsSummaryQuery = z.infer<typeof getTransactionsSummarySchema>;
export type DeleteTransactionParams = z.infer<typeof deleteTransactionSchema>;
