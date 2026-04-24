import { Body, Injectable } from '@nestjs/common';
import { CreateLogDTO } from './dtos/logs.dto';
import { KnexService } from '../database/database.service';
import { create_id } from '../libs/utils';
import { GetLogOutput, ListLogsOutput } from './types/logs.types';

@Injectable()
export class LogsService {
    constructor(private Knex: KnexService) { }

    async listLogs(): Promise<GetLogOutput[]> {
        const logs: GetLogOutput[] = await this.Knex.conn('logs_audit as l').select('l.*');
        return logs;
    }

    async createLog({
        pathname,
        method,
        status_code,
        duration,
        started_at,
    }: CreateLogDTO): Promise<ListLogsOutput[]> {
        const data = {
            id: create_id(),
            pathname,
            method,
            status_code,
            duration,
            started_at,
        };

        const log: ListLogsOutput[] = await this.Knex.conn('logs_audit as l')
            .insert(data)
            .returning('l.id');
        return log;
    }

    async createLogsBatch(body: CreateLogDTO[]) {
        const logs_batch = body.map((log) => ({
            id: create_id(),
            ...log,
        }));
        const CHUNK_SIZE = 3;

        const logs = await this.Knex.conn
            .batchInsert('logs_audit', logs_batch, CHUNK_SIZE)
            .returning('*');
        return logs;
    }
}
