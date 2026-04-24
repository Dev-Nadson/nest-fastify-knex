import { Body, Injectable } from '@nestjs/common';
import { CreateLogDTO } from './dtos/logs.dto';
import { KnexService } from '../database/database.service';
import { create_id } from '../libs/utils';

@Injectable()
export class LogsService {
    constructor(
        private Knex: KnexService
    ) { }

    async listLogs() {
        const logs = await this.Knex.conn("logs_audit").select("*")
        return logs
    }

    async createLog(body: any) {
        // const { pathname, method, status_code, duration, started_at } = body

        const data = {
            id: create_id(),
            pathname: "/teste",
            method: "POST",
            statusCode: 200,
            duration: 200,
            started_at: '2026-04-23T23:33:09.123Z'
        }

        const log = await this.Knex.conn("logs_audit").insert(data).returning('*')
        return log
    }

    // async createLogsBatch(body: CreateLogDTO[]) {
    //     return this.prisma.log.createMany({
    //         data: body.map(log => ({
    //             pathname: log.pathname,
    //             method: log.method,
    //             statusCode: log.status_code,
    //             duration: log.duration,
    //             startedAt: log.started_at
    //         })),
    //     });
    // }
}