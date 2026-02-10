import type { FastifyRequest, FastifyReply } from "fastify";
import type { GetTransactionsSummaryQuery } from "../../schemas/transection.schema";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import prisma from "../../config/prisma";


dayjs.extend(utc);

export const getTransactionsSummary = async (request: FastifyRequest<{ Querystring: GetTransactionsSummaryQuery }>, reply: FastifyReply): Promise<void> => {

    const userId = "some-user-id";

    if (!userId) {
        reply.status(401).send({ error: 'usuario nao autenticado' });
        return;
    }

    const { month, year } = request.query;

    if (!month || !year) {
        reply.status(400).send({ error: 'Mês e ano são obrigatórios' });
        return;
    }

    const startData = dayjs.utc(`${year}-${month}-01`).startOf('month').toDate();
    const endData = dayjs.utc(startData).endOf('month').toDate();

    try {
        const transactions = await prisma.transaction.findMany({
            where: {
                userId,
                date: {
                    gte: startData,
                    lte: endData,
                }
            },
            include: {
                category: true,
            }
        });

        reply.send(transactions);
    } catch (err) {
        request.log.error("Erro ao trazer transações:");
        reply.status(500).send({ error: "Ocorreu um erro ao buscar as transações." });
    }

}