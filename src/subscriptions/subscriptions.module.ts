import { Module } from '@nestjs/common';
import { SubscriptionsService } from './subscriptions.service';
import { SubscriptionsController } from './subscriptions.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Subscription } from './subscription.entity';
import { User } from 'src/users/user.entity';
import { Plan } from 'src/plans/plan.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Subscription, User, Plan])
  ],
  providers: [SubscriptionsService],
  controllers: [SubscriptionsController],
})
export class SubscriptionsModule {}
