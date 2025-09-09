export enum OccupancyRole {
  OWNER = 'OWNER',
  TENANT = 'TENANT',
}

export class UnitOccupancy {
  constructor(
    public readonly id: string,
    public readonly unitId: string,
    public readonly personId: string,
    public readonly role: OccupancyRole,
    public readonly startDate: Date,
    public readonly endDate: Date | null,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly createdBy: string,
    public readonly updatedBy: string,
    public readonly deletedAt: Date | null = null
  ) {}

  static create(
    unitId: string,
    personId: string,
    role: OccupancyRole,
    startDate: Date,
    createdBy: string,
    endDate?: Date
  ): UnitOccupancy {
    const now = new Date();
    return new UnitOccupancy(
      `occupancy-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      unitId,
      personId,
      role,
      startDate,
      endDate || null,
      now,
      now,
      createdBy,
      createdBy
    );
  }

  update(
    role: OccupancyRole,
    startDate: Date,
    updatedBy: string,
    endDate?: Date
  ): UnitOccupancy {
    return new UnitOccupancy(
      this.id,
      this.unitId,
      this.personId,
      role,
      startDate,
      endDate !== undefined ? endDate : this.endDate,
      this.createdAt,
      new Date(),
      this.createdBy,
      updatedBy,
      this.deletedAt
    );
  }

  endOccupancy(endDate: Date, updatedBy: string): UnitOccupancy {
    return new UnitOccupancy(
      this.id,
      this.unitId,
      this.personId,
      this.role,
      this.startDate,
      endDate,
      this.createdAt,
      new Date(),
      this.createdBy,
      updatedBy,
      this.deletedAt
    );
  }

  softDelete(deletedBy: string): UnitOccupancy {
    return new UnitOccupancy(
      this.id,
      this.unitId,
      this.personId,
      this.role,
      this.startDate,
      this.endDate,
      this.createdAt,
      new Date(),
      this.createdBy,
      deletedBy,
      new Date()
    );
  }

  isActive(): boolean {
    const now = new Date();
    return this.startDate <= now && (this.endDate === null || this.endDate > now) && !this.isDeleted();
  }

  isDeleted(): boolean {
    return this.deletedAt !== null;
  }
}
