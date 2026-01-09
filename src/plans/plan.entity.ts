import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('plans')
export class Plan {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({type: 'int'})
    monthlyQuota: number;

    @Column('decimal', { precision: 10, scale: 2 })
    extraChargePerUnit: number;
}