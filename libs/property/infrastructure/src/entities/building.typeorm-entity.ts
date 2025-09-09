import { Entity, PrimaryColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { ConsortiumTypeOrmEntity } from './consortium.typeorm-entity';
import { UnitTypeOrmEntity } from './unit.typeorm-entity';

@Entity('buildings')
export class BuildingTypeOrmEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ name: 'consortium_id', type: 'uuid' })
  consortiumId: string;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'text' })
  address: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @Column({ name: 'created_by', type: 'varchar', length: 255 })
  createdBy: string;

  @Column({ name: 'updated_by', type: 'varchar', length: 255 })
  updatedBy: string;

  @ManyToOne(() => ConsortiumTypeOrmEntity, consortium => consortium.buildings)
  @JoinColumn({ name: 'consortium_id' })
  consortium: ConsortiumTypeOrmEntity;

  @OneToMany(() => UnitTypeOrmEntity, unit => unit.building)
  units: UnitTypeOrmEntity[];
}
