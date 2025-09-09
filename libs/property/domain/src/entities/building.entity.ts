export class Building {
  constructor(
    public readonly id: string,
    public readonly consortiumId: string,
    public readonly name: string,
    public readonly address: string,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly createdBy: string,
    public readonly updatedBy: string
  ) {}

  static create(
    consortiumId: string,
    name: string,
    address: string,
    createdBy: string
  ): Building {
    const now = new Date();
    return new Building(
      crypto.randomUUID(),
      consortiumId,
      name,
      address,
      now,
      now,
      createdBy,
      createdBy
    );
  }

  update(
    name: string,
    address: string,
    updatedBy: string
  ): Building {
    return new Building(
      this.id,
      this.consortiumId,
      name,
      address,
      this.createdAt,
      new Date(),
      this.createdBy,
      updatedBy
    );
  }
}
