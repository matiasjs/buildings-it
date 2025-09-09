import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { BuildingEntity } from './building.typeorm.entity';

@Entity('units')
export class UnitEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'building_id' })
  buildingId!: string;

  @Column()
  label!: string;

  @Column({ nullable: true })
  floor?: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  m2?: number;

  @Column({ type: 'decimal', precision: 10, scale: 4, nullable: true })
  coefficient?: number;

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

  @ManyToOne(() => BuildingEntity, building => building.units)
  @JoinColumn({ name: 'building_id' })
  building?: BuildingEntity;
}
