import { Module } from '@nestjs/common';
import { LogsModule } from './logs/logs.module';
import { DatabaseModule } from './database/database.module';

@Module({
  imports: [
    LogsModule
  ]
})
export class AppModule { }
