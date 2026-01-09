import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../users/user.entity';
@Entity('usage_recods')
export class UsageRecord {
    @PrimaryGeneratedColumn()
    id:number;

    @ManyToOne(() => User, {nullable: false})
    user: User;

    @Column()
    action: string;

    @Column()
    usedUnits: number;

    @CreateDateColumn()
    createdAt: Date;
}