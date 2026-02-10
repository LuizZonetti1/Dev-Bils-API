import type { FastifyRequest, FastifyReply } from "fastify";
import type { DeleteTransactionParams } from "../../schemas/transection.schema";
import prisma from "../../config/prisma";

export const deleteTransaction = async (request: FastifyRequest<{ Params: DeleteTransactionParams }>, reply: FastifyReply): Promise<void> => {
    const userId = "some-user-id";
    const { id } = request.params;

    if (!userId) {
        reply.status(401).send({ error: 'usuario não autenticado' });
        return;
    }

    try {
        
        const transaction = await prisma.transaction.findFirst({
            where: {
                id,
                userId,
            }
        });

        if(!transaction) {
            reply.status(404).send({ error: 'Transação não encontrada' });
            return;
        }

        await prisma.transaction.delete({
            where: {
                id,
            }
        });

        reply.status(204).send({ message: 'Transação deletada com sucesso' });

    } catch (error) {
        request.log.error({ message: "erro ao deletar a transação", error });
        reply.status(500).send({ error: 'Erro interno do servidor, falha ao deletar transação' });
    }


}