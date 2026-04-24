import { Module } from '@nestjs/common';
import { LogsController } from './logs.controller';
import { LogsService } from './logs.service';
import { KnexService } from '../database/database.service';

@Module({
    imports: [],
    controllers: [LogsController],
    providers: [KnexService, LogsService],
})
export class LogsModule { }
