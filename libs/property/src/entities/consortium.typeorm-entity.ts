import { Column, CreateDateColumn, Entity, OneToMany, PrimaryColumn, UpdateDateColumn } from 'typeorm';
import { BuildingTypeOrmEntity } from './building.typeorm-entity';
import { Consortium, Currency } from './consortium.entity';

@Entity('consortiums')
export class ConsortiumTypeOrmEntity {
  @PrimaryColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 255 })
  name!: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  cuit!: string | null;

  @Column({
    type: 'enum',
    enum: Currency,
    default: Currency.ARS
  })
  currency!: Currency;

  @Column({ type: 'text', nullable: true })
  address!: string | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;

  @Column({ name: 'created_by', type: 'varchar', length: 255 })
  createdBy!: string;

  @Column({ name: 'updated_by', type: 'varchar', length: 255 })
  updatedBy!: string;

  @OneToMany(() => BuildingTypeOrmEntity, building => building.consortium)
  buildings!: BuildingTypeOrmEntity[];

  static fromDomain(consortium: Consortium): ConsortiumTypeOrmEntity {
    const entity = new ConsortiumTypeOrmEntity();
    entity.id = consortium.id;
    entity.name = consortium.name;
    entity.cuit = consortium.cuit;
    entity.currency = consortium.currency;
    entity.address = consortium.address;
    entity.createdAt = consortium.createdAt;
    entity.updatedAt = consortium.updatedAt;
    entity.createdBy = consortium.createdBy;
    entity.updatedBy = consortium.updatedBy;
    return entity;
  }

  toDomain(): Consortium {
    return new Consortium(
      this.id,
      this.name,
      this.cuit,
      this.currency,
      this.address,
      this.createdAt,
      this.updatedAt,
      this.createdBy,
      this.updatedBy
    );
  }
}
