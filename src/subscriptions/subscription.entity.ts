import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../users/user.entity';
import { Plan } from '../plans/plan.entity';
@Entity('subscriptions')
export class Subscription {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => User, {nullable: false})
    user: User;

    @ManyToOne(() => Plan, {nullable: false})
    plan: Plan;

    @Column({type: 'date'})
    startDate: Date;

    @Column({default: true})
    isActive: boolean;
}