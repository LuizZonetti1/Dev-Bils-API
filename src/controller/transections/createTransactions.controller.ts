import type { FastifyReply, FastifyRequest } from "fastify";
import { createTransactionSchema } from '../../schemas/transection.schema';
import { Transaction } from '../../../generated/prisma/index';
import prisma from "../../config/prisma";



const createTransection = async (request: FastifyRequest, reply: FastifyReply): Promise<void> => {
    const userId = "some-user-id"; // This should come from authentication middleware

    if(!userId) {
        reply.status(401).send({ error: 'usuario não autenticado' });
        return;
    }

    const result = createTransactionSchema.safeParse(request.body);

    if(!result.success) {
        const errorMensageJSON = result.error.message || "validação invalida";

        const errorMenssage = JSON.parse(errorMensageJSON);
       return reply.status(400).send( { error: errorMenssage });
    }

    const Transaction = result.data;

    try {
        const category = await prisma.category.findFirst({
            where: {
                id: Transaction.categoryId,
                type: Transaction.type,
            }
        })

        if(!category) {
            return reply.status(400).send({ error: 'Categoria inválida' });
        }

        const parsedData = new Date(Transaction.date);

        const newTransaction = await prisma.transaction.create({
            data: {
                ...Transaction,
                userId,
                date: parsedData,
            },
            include: {
                category: true,
            }
        });

        reply.status(201).send(newTransaction);

    } catch (error) {
        request.log.error("Error creating transaction:", error);
        reply.status(500).send({ error: "An error occurred while creating the transaction." });
    }
}

export default createTransection;
    