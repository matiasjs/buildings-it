export class Consortium {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly createdBy: string,
    public readonly updatedBy: string
  ) {}

  static create(name: string, createdBy: string): Consortium {
    const now = new Date();
    return new Consortium(
      crypto.randomUUID(),
      name,
      now,
      now,
      createdBy,
      createdBy
    );
  }

  update(name: string, updatedBy: string): Consortium {
    return new Consortium(
      this.id,
      name,
      this.createdAt,
      new Date(),
      this.createdBy,
      updatedBy
    );
  }
}
