import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity';
import { UsageRecord } from 'src/usage/usage.entity';
import { Subscription } from 'src/subscriptions/subscription.entity';
import { Plan } from 'src/plans/plan.entity';

@Module({
  imports: [TypeOrmModule.forFeature([
    User,
    UsageRecord,
    Subscription,
    Plan
  ]),
],
  providers: [UsersService],
  controllers: [UsersController]
})
export class UsersModule {}
