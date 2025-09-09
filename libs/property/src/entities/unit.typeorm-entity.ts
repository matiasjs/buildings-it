import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryColumn, UpdateDateColumn } from 'typeorm';
import { BuildingTypeOrmEntity } from './building.typeorm-entity';
import { Unit } from './unit.entity';

@Entity('units')
export class UnitTypeOrmEntity {
  @PrimaryColumn('uuid')
  id!: string;

  @Column({ name: 'building_id', type: 'uuid' })
  buildingId!: string;

  @Column({ type: 'varchar', length: 50 })
  label!: string;

  @Column({ type: 'integer', nullable: true })
  floor!: number | null;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  m2!: number | null;

  @Column({ type: 'decimal', precision: 10, scale: 4, nullable: true })
  coefficient!: number | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;

  @Column({ name: 'created_by', type: 'varchar', length: 255 })
  createdBy!: string;

  @Column({ name: 'updated_by', type: 'varchar', length: 255 })
  updatedBy!: string;

  @ManyToOne(() => BuildingTypeOrmEntity, building => building.units)
  @JoinColumn({ name: 'building_id' })
  building!: BuildingTypeOrmEntity;

  static fromDomain(unit: Unit): UnitTypeOrmEntity {
    const entity = new UnitTypeOrmEntity();
    entity.id = unit.id;
    entity.buildingId = unit.buildingId;
    entity.label = unit.label;
    entity.floor = unit.floor;
    entity.m2 = unit.m2;
    entity.coefficient = unit.coefficient;
    entity.createdAt = unit.createdAt;
    entity.updatedAt = unit.updatedAt;
    entity.createdBy = unit.createdBy;
    entity.updatedBy = unit.updatedBy;
    return entity;
  }

  toDomain(): Unit {
    return new Unit(
      this.id,
      this.buildingId,
      this.label,
      this.floor,
      this.m2,
      this.coefficient,
      this.createdAt,
      this.updatedAt,
      this.createdBy,
      this.updatedBy
    );
  }
}
