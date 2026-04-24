import { Body, Controller, Get, ParseArrayPipe, Post } from '@nestjs/common';
import { LogsService } from './logs.service';
import { CreateLogDTO } from './dtos/logs.dto';

@Controller('logs')
export class LogsController {
    constructor(private logService: LogsService) { }

    @Get('list')
    listLogs() {
        return this.logService.listLogs()
    }

    @Get('create')
    createLog(@Body() body: any) {
        return this.logService.createLog(body)
    }

    // @Post('batch')
    // async createBatch(
    //     @Body(new ParseArrayPipe({ items: CreateLogDTO }))
    //     body: CreateLogDTO[],
    // ) {
    //     return this.logService.createLogsBatch(body);
    // }
}