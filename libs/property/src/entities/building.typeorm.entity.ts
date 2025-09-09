import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { ConsortiumEntity } from './consortium.typeorm.entity';
import { UnitEntity } from './unit.typeorm.entity';

@Entity('buildings')
export class BuildingEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'consortium_id' })
  consortiumId!: string;

  @Column()
  name!: string;

  @Column()
  address!: string;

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

  @ManyToOne(() => ConsortiumEntity, consortium => consortium.buildings)
  @JoinColumn({ name: 'consortium_id' })
  consortium?: ConsortiumEntity;

  @OneToMany(() => UnitEntity, unit => unit.building)
  units?: UnitEntity[];
}
