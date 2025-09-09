import { Column, CreateDateColumn, Entity, PrimaryColumn, UpdateDateColumn } from 'typeorm';
import { User, UserRole } from './user.entity';

@Entity('users')
export class UserTypeOrmEntity {
  @PrimaryColumn('uuid')
  id!: string;

  @Column({ unique: true })
  email!: string;

  @Column({ name: 'password_hash' })
  passwordHash!: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.TENANT
  })
  role!: UserRole;

  @Column({ name: 'is_active', default: true })
  isActive!: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;

  @Column({ name: 'created_by' })
  createdBy!: string;

  @Column({ name: 'updated_by' })
  updatedBy!: string;

  static fromDomain(user: User): UserTypeOrmEntity {
    const entity = new UserTypeOrmEntity();
    entity.id = user.id;
    entity.email = user.email;
    entity.passwordHash = user.passwordHash;
    entity.role = user.role;
    entity.isActive = user.isActive;
    entity.createdAt = user.createdAt;
    entity.updatedAt = user.updatedAt;
    entity.createdBy = user.createdBy;
    entity.updatedBy = user.updatedBy;
    return entity;
  }

  toDomain(): User {
    return new User(
      this.id,
      this.email,
      this.passwordHash,
      this.role,
      this.isActive,
      this.createdAt,
      this.updatedAt,
      this.createdBy,
      this.updatedBy
    );
  }
}
