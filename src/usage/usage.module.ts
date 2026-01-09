import { Module } from '@nestjs/common';
import { UsageService } from './usage.service';
import { UsageController } from './usage.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsageRecord } from './usage.entity';
import { User } from 'src/users/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([UsageRecord, User])],
  providers: [UsageService],
  controllers: [UsageController],
})
export class UsageModule {}
