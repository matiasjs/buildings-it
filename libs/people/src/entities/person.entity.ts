export enum PersonType {
  OWNER = 'OWNER',
  TENANT = 'TENANT',
  PROVIDER = 'PROVIDER',
  EMPLOYEE = 'EMPLOYEE',
}

export class Person {
  constructor(
    public readonly id: string,
    public readonly firstName: string,
    public readonly lastName: string,
    public readonly email: string | null,
    public readonly phone: string | null,
    public readonly type: PersonType,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly createdBy: string,
    public readonly updatedBy: string,
    public readonly deletedAt: Date | null = null
  ) {}

  static create(
    firstName: string,
    lastName: string,
    type: PersonType,
    createdBy: string,
    email?: string,
    phone?: string
  ): Person {
    const now = new Date();
    return new Person(
      `person-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      firstName,
      lastName,
      email || null,
      phone || null,
      type,
      now,
      now,
      createdBy,
      createdBy
    );
  }

  update(
    firstName: string,
    lastName: string,
    type: PersonType,
    updatedBy: string,
    email?: string,
    phone?: string
  ): Person {
    return new Person(
      this.id,
      firstName,
      lastName,
      email !== undefined ? email : this.email,
      phone !== undefined ? phone : this.phone,
      type,
      this.createdAt,
      new Date(),
      this.createdBy,
      updatedBy,
      this.deletedAt
    );
  }

  softDelete(deletedBy: string): Person {
    return new Person(
      this.id,
      this.firstName,
      this.lastName,
      this.email,
      this.phone,
      this.type,
      this.createdAt,
      new Date(),
      this.createdBy,
      deletedBy,
      new Date()
    );
  }

  isDeleted(): boolean {
    return this.deletedAt !== null;
  }

  getFullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }
}
