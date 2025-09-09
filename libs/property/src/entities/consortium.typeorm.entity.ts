import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, OneToMany } from 'typeorm';
import { BuildingEntity } from './building.typeorm.entity';

export enum Currency {
  ARS = 'ARS',
  USD = 'USD',
}

@Entity('consortiums')
export class ConsortiumEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @Column({ nullable: true })
  cuit?: string;

  @Column({
    type: 'enum',
    enum: Currency,
    default: Currency.ARS,
  })
  currency!: Currency;

  @Column({ nullable: true })
  address?: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt?: Date;

  @Column({ name: 'created_by' })
  createdBy!: string;

  @Column({ name: 'updated_by' })
  updatedBy!: string;

  @OneToMany(() => BuildingEntity, building => building.consortium)
  buildings?: BuildingEntity[];
}
