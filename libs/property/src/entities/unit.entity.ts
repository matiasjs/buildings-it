
export class Unit {
  constructor(
    public readonly id: string,
    public readonly buildingId: string,
    public readonly label: string, // ej. "A-1"
    public readonly floor: number | null,
    public readonly m2: number | null,
    public readonly coefficient: number | null,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly createdBy: string,
    public readonly updatedBy: string
  ) { }

  static create(
    buildingId: string,
    label: string,
    createdBy: string,
    floor?: number,
    m2?: number,
    coefficient?: number
  ): Unit {
    const now = new Date();
    return new Unit(
      `unit-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      buildingId,
      label,
      floor || null,
      m2 || null,
      coefficient || null,
      now,
      now,
      createdBy,
      createdBy
    );
  }

  update(
    label: string,
    updatedBy: string,
    floor?: number,
    m2?: number,
    coefficient?: number
  ): Unit {
    return new Unit(
      this.id,
      this.buildingId,
      label,
      floor !== undefined ? floor : this.floor,
      m2 !== undefined ? m2 : this.m2,
      coefficient !== undefined ? coefficient : this.coefficient,
      this.createdAt,
      new Date(),
      this.createdBy,
      updatedBy
    );
  }
}
