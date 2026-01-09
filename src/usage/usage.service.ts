import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UsageRecord } from './usage.entity';
import { User } from '../users/user.entity';

@Injectable()
export class UsageService {
    constructor(
        @InjectRepository(UsageRecord)
        private readonly usageRepo: Repository<UsageRecord>,

        @InjectRepository(User)
        private readonly userRepo: Repository<User>,
    ) {}

    async record(data: {
        userId: number;
        action: string;
        usedUnits: number;
    }) {
        const user = await this.userRepo.findOne({
            where: { id: data.userId },
        });

        if (!user) {
            throw new NotFoundException('User not found');
        }

        const usage = this.usageRepo.create({
            user,
            action: data.action,
            usedUnits: data.usedUnits,
        });
        return this.usageRepo.save(usage);
    }
}
