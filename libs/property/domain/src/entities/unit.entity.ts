export class Unit {
  constructor(
    public readonly id: string,
    public readonly buildingId: string,
    public readonly label: string,
    public readonly floor: number,
    public readonly ownerId: string | null,
    public readonly tenantId: string | null,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly createdBy: string,
    public readonly updatedBy: string
  ) {}

  static create(
    buildingId: string,
    label: string,
    floor: number,
    createdBy: string,
    ownerId?: string,
    tenantId?: string
  ): Unit {
    const now = new Date();
    return new Unit(
      crypto.randomUUID(),
      buildingId,
      label,
      floor,
      ownerId || null,
      tenantId || null,
      now,
      now,
      createdBy,
      createdBy
    );
  }

  update(
    label: string,
    floor: number,
    updatedBy: string,
    ownerId?: string,
    tenantId?: string
  ): Unit {
    return new Unit(
      this.id,
      this.buildingId,
      label,
      floor,
      ownerId || null,
      tenantId || null,
      this.createdAt,
      new Date(),
      this.createdBy,
      updatedBy
    );
  }

  assignOwner(ownerId: string, updatedBy: string): Unit {
    return new Unit(
      this.id,
      this.buildingId,
      this.label,
      this.floor,
      ownerId,
      this.tenantId,
      this.createdAt,
      new Date(),
      this.createdBy,
      updatedBy
    );
  }

  assignTenant(tenantId: string, updatedBy: string): Unit {
    return new Unit(
      this.id,
      this.buildingId,
      this.label,
      this.floor,
      this.ownerId,
      tenantId,
      this.createdAt,
      new Date(),
      this.createdBy,
      updatedBy
    );
  }
}
