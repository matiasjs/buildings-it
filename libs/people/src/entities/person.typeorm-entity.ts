import { Column, CreateDateColumn, Entity, PrimaryColumn, UpdateDateColumn } from 'typeorm';
import { Person, PersonType } from './person.entity';

@Entity('persons')
export class PersonTypeOrmEntity {
  @PrimaryColumn('uuid')
  id!: string;

  @Column({ name: 'first_name', type: 'varchar', length: 100 })
  firstName!: string;

  @Column({ name: 'last_name', type: 'varchar', length: 100 })
  lastName!: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  email!: string | null;

  @Column({ type: 'varchar', length: 20, nullable: true })
  phone!: string | null;

  @Column({
    type: 'enum',
    enum: PersonType,
  })
  type!: PersonType;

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

  static fromDomain(person: Person): PersonTypeOrmEntity {
    const entity = new PersonTypeOrmEntity();
    entity.id = person.id;
    entity.firstName = person.firstName;
    entity.lastName = person.lastName;
    entity.email = person.email;
    entity.phone = person.phone;
    entity.type = person.type;
    entity.createdAt = person.createdAt;
    entity.updatedAt = person.updatedAt;
    entity.createdBy = person.createdBy;
    entity.updatedBy = person.updatedBy;
    entity.deletedAt = person.deletedAt;
    return entity;
  }

  toDomain(): Person {
    return new Person(
      this.id,
      this.firstName,
      this.lastName,
      this.email,
      this.phone,
      this.type,
      this.createdAt,
      this.updatedAt,
      this.createdBy,
      this.updatedBy,
      this.deletedAt
    );
  }
}
