import { FastifyInstance } from "fastify";
import { getCategores } from '../controller/category.controller';


const categoryRoutes = async (fastify: FastifyInstance): Promise<void> => {

    fastify.get('/', getCategores);

}

export default categoryRoutes;