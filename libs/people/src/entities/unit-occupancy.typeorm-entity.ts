import { Column, CreateDateColumn, Entity, PrimaryColumn, UpdateDateColumn } from 'typeorm';
import { OccupancyRole, UnitOccupancy } from './unit-occupancy.entity';

@Entity('unit_occupancies')
export class UnitOccupancyTypeOrmEntity {
  @PrimaryColumn('uuid')
  id!: string;

  @Column({ name: 'unit_id', type: 'uuid' })
  unitId!: string;

  @Column({ name: 'person_id', type: 'uuid' })
  personId!: string;

  @Column({
    type: 'enum',
    enum: OccupancyRole,
  })
  role!: OccupancyRole;

  @Column({ name: 'start_date', type: 'date' })
  startDate!: Date;

  @Column({ name: 'end_date', type: 'date', nullable: true })
  endDate!: Date | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;

  @Column({ name: 'created_by', type: 'varchar', length: 255 })
  createdBy!: string;

  @Column({ name: 'updated_by', type: 'varchar', length: 255 })
  updatedBy!: string;

  @Column({ name: 'deleted_at', type: 'timestamp', nullable: true })
  deletedAt!: Date | null;

  static fromDomain(occupancy: UnitOccupancy): UnitOccupancyTypeOrmEntity {
    const entity = new UnitOccupancyTypeOrmEntity();
    entity.id = occupancy.id;
    entity.unitId = occupancy.unitId;
    entity.personId = occupancy.personId;
    entity.role = occupancy.role;
    entity.startDate = occupancy.startDate;
    entity.endDate = occupancy.endDate;
    entity.createdAt = occupancy.createdAt;
    entity.updatedAt = occupancy.updatedAt;
    entity.createdBy = occupancy.createdBy;
    entity.updatedBy = occupancy.updatedBy;
    entity.deletedAt = occupancy.deletedAt;
    return entity;
  }

  toDomain(): UnitOccupancy {
    return new UnitOccupancy(
      this.id,
      this.unitId,
      this.personId,
      this.role,
      this.startDate,
      this.endDate,
      this.createdAt,
      this.updatedAt,
      this.createdBy,
      this.updatedBy,
      this.deletedAt
    );
  }
}
