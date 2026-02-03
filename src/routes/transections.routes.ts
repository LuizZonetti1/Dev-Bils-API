import type { FastifyInstance } from "fastify";
import createTransection from "../controller/transections/createTransactions.controller";



const transactionRoutes = async (fastify: FastifyInstance): Promise<void> => {

    fastify.route({
        method: 'POST',
        url: '/',
        schema: {
            body: {
                
            }
        },
        handler: createTransection
    })

}

export default transactionRoutes;