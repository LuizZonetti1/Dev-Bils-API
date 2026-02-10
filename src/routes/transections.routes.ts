import type { FastifyInstance } from "fastify";
import createTransection from "../controller/transections/createTransactions.controller";
import { zodToJsonSchema } from "zod-to-json-schema";
import { createTransactionSchema, getTransactionsSchema, getTransactionsSummarySchema, deleteTransactionSchema } from "../schemas/transection.schema";
import { getTransactions } from '../controller/transections/getTransactions.controller';
import { getTransactionsSummary } from "../controller/transections/getTransactionsSummary.controller";
import { deleteTransaction } from "../controller/transections/deleteTransaction.controller";

const transactionRoutes = async (fastify: FastifyInstance): Promise<void> => {

    fastify.route({
        //criação
        method: 'POST',
        url: '/',
        schema: {
            body: zodToJsonSchema(createTransactionSchema),

        },
        handler: createTransection
    });

    //buscar com filtros
    fastify.route({
        method: 'GET',
        url: '/',
        schema: {
            querystring: zodToJsonSchema(getTransactionsSchema),
        },
        handler: getTransactions
    });

    //Buscar o resumo
    fastify.route({
        method: 'GET',
        url: '/summary',
        schema: {
            querystring: zodToJsonSchema(getTransactionsSummarySchema),
        },
        handler: getTransactionsSummary
    });

    //deletar 

    fastify.route({
        method: 'DELETE',
        url: '/:id',
        schema: {
            params: zodToJsonSchema(deleteTransactionSchema),
        },
        handler: deleteTransaction
    });

}

export default transactionRoutes;