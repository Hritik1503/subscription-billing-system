import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity';
import { Repository } from 'typeorm';
import { UsageRecord } from 'src/usage/usage.entity';
import { Subscription } from 'src/subscriptions/subscription.entity';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly userRepo: Repository<User>,

        @InjectRepository(UsageRecord)
        private readonly usageRepo: Repository<UsageRecord>,

        @InjectRepository(Subscription)
        private readonly subscriptionRepo: Repository<Subscription>,
    ) { }

    async getCurrentUsage(userId: number) {
        const user = await this.userRepo.findOne({ where: { id: userId }, });
        if (!user) {
            throw new NotFoundException('User not found');
        }

        const subscription = await this.subscriptionRepo.findOne({
            where: { user: { id: userId }, isActive: true, 
        },
        relations: ['plan'],
        });

        if (!subscription) {
            throw new Error('No active subscription found for user');
        }

        const startOfMonth = new Date();
        startOfMonth.setDate(1);
        startOfMonth.setHours(0, 0, 0, 0);

        const result = await this.usageRepo.createQueryBuilder('usage').select('SUM(usage.usedUnits)', 'total').where('usage.userId = :userId', { userId }).andWhere('usage.createdAt >= :startOfMonth', { startOfMonth }).getRawOne();

        const totalUsage = Number(result.total) || 0;
        const quota = subscription.plan.monthlyQuota;
        return {
            userId,
            totalUsage,
            remaningUnits: Math.max(quota - totalUsage,0),
            plan: subscription.plan,
        };
    }

    async getBillingSummary(userId: number) {
        // 1️⃣ Check user
        const user = await this.userRepo.findOne({ where: { id: userId } });
        if (!user) {
          throw new NotFoundException('User not found');
        }
      
        // 2️⃣ Active subscription + plan
        const subscription = await this.subscriptionRepo.findOne({
          where: { user: { id: userId }, isActive: true },
          relations: ['plan'],
        });
      
        if (!subscription) {
          throw new NotFoundException('Active subscription not found');
        }
      
        // 3️⃣ Start of current month
        const startOfMonth = new Date();
        startOfMonth.setDate(1);
        startOfMonth.setHours(0, 0, 0, 0);
      
        // 4️⃣ Total usage
        const result = await this.usageRepo
          .createQueryBuilder('usage')
          .select('SUM(usage.usedUnits)', 'total')
          .where('usage.userId = :userId', { userId })
          .andWhere('usage.createdAt >= :startOfMonth', { startOfMonth })
          .getRawOne();
      
        const totalUsage = Number(result.total) || 0;
        const quota = subscription.plan.monthlyQuota;
      
        // 5️⃣ Billing calculation
        const extraUnits = totalUsage > quota ? totalUsage - quota : 0;
        const extraCharges = Number(
          (extraUnits * Number(subscription.plan.extraChargePerUnit)).toFixed(2),
        );
      
        // 6️⃣ Response
        return {
          userId,
          totalUsage,
          planQuota: quota,
          extraUnits,
          extraCharges,
          plan: subscription.plan,
        };
      }
      
}
