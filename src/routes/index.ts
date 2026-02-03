import type { FastifyInstance } from 'fastify';
import categoryRoutes from './category.routes';
import transactionRoutes from './transections.routes';

async function routes(fastify: FastifyInstance): Promise<void> {

    fastify.get('/health', async () => {
        return {
            status: 'ok',
            message: 'Dev Bills API is running smoothly!'
        };
    });

    fastify.register(categoryRoutes, { prefix: '/categories' });
    fastify.register(transactionRoutes, { prefix: '/transactions' });

}

export default routes;