import * as crypto from 'crypto';

export enum UserRole {
  SUPERADMIN = 'SUPERADMIN',
  ADMIN = 'ADMIN',
  OWNER = 'OWNER',
  TENANT = 'TENANT',
  PROVIDER = 'PROVIDER',
  EMPLOYEE = 'EMPLOYEE',
}

export class User {
  constructor(
    public readonly id: string,
    public readonly email: string,
    public readonly passwordHash: string,
    public readonly role: UserRole,
    public readonly isActive: boolean,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly createdBy: string,
    public readonly updatedBy: string
  ) {}

  static create(
    email: string,
    passwordHash: string,
    role: UserRole,
    createdBy: string
  ): User {
    const now = new Date();
    return new User(
      crypto.randomUUID(),
      email,
      passwordHash,
      role,
      true, // isActive default true
      now,
      now,
      createdBy,
      createdBy
    );
  }

  updatePassword(newPasswordHash: string, updatedBy: string): User {
    return new User(
      this.id,
      this.email,
      newPasswordHash,
      this.role,
      this.isActive,
      this.createdAt,
      new Date(),
      this.createdBy,
      updatedBy
    );
  }

  updateRole(newRole: UserRole, updatedBy: string): User {
    return new User(
      this.id,
      this.email,
      this.passwordHash,
      newRole,
      this.isActive,
      this.createdAt,
      new Date(),
      this.createdBy,
      updatedBy
    );
  }

  activate(updatedBy: string): User {
    return new User(
      this.id,
      this.email,
      this.passwordHash,
      this.role,
      true,
      this.createdAt,
      new Date(),
      this.createdBy,
      updatedBy
    );
  }

  deactivate(updatedBy: string): User {
    return new User(
      this.id,
      this.email,
      this.passwordHash,
      this.role,
      false,
      this.createdAt,
      new Date(),
      this.createdBy,
      updatedBy
    );
  }

  // Business rules
  canManageUsers(): boolean {
    return this.role === UserRole.SUPERADMIN || this.role === UserRole.ADMIN;
  }

  canAccessProperty(): boolean {
    return this.isActive && [
      UserRole.SUPERADMIN,
      UserRole.ADMIN,
      UserRole.OWNER,
      UserRole.TENANT
    ].includes(this.role);
  }

  canManageWorkOrders(): boolean {
    return this.isActive && [
      UserRole.SUPERADMIN,
      UserRole.ADMIN,
      UserRole.PROVIDER,
      UserRole.EMPLOYEE
    ].includes(this.role);
  }
}
