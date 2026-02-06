import type { FastifyInstance } from "fastify";
import createTransection from "../controller/transections/createTransactions.controller";
import { zodToJsonSchema } from "zod-to-json-schema";
import { createTransactionSchema } from "../schemas/transection.schema";


const transactionRoutes = async (fastify: FastifyInstance): Promise<void> => {

    fastify.route({
        method: 'POST',
        url: '/',
        schema: {
            body: zodToJsonSchema(createTransactionSchema),
        
        },
        handler: createTransection
    })

}

export default transactionRoutes;