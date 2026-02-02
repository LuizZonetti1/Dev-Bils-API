import { FastifyReply, FastifyRequest } from "fastify";
import prisma from "../config/prisma";


export const getCategores = async (request: FastifyRequest, reply: FastifyReply): Promise<void> => {

    try {

        const categories = await prisma.category.findMany({
            orderBy: {
                name: "asc",
            },
        });

        reply.send(categories);

    } catch (error) {
        request.log.error("Error fetching categories:");
        reply.status(500).send({ error: "An error occurred while fetching categories." });
    }

}