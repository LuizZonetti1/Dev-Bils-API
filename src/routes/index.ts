import type { FastifyInstance } from 'fastify';

async function routes(fastify: FastifyInstance): Promise<void> {
    
    fastify.get('/health', async () => {
        return { 
            status: 'ok',
            message: 'Dev Bills API is running smoothly!'
         };
    });

}

export default routes;