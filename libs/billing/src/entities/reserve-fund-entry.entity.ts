export enum ReserveFundEntryType {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE',
}

export class ReserveFundEntry {
  constructor(
    public readonly id: string,
    public readonly consortiumId: string,
    public readonly type: ReserveFundEntryType,
    public readonly amount: number,
    public readonly description: string,
    public readonly date: Date,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly createdBy: string,
    public readonly updatedBy: string,
    public readonly deletedAt: Date | null = null
  ) {}

  static create(
    consortiumId: string,
    type: ReserveFundEntryType,
    amount: number,
    description: string,
    date: Date,
    createdBy: string
  ): ReserveFundEntry {
    const now = new Date();
    return new ReserveFundEntry(
      `reserve-fund-entry-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      consortiumId,
      type,
      amount,
      description,
      date,
      now,
      now,
      createdBy,
      createdBy
    );
  }

  update(
    type: ReserveFundEntryType,
    amount: number,
    description: string,
    date: Date,
    updatedBy: string
  ): ReserveFundEntry {
    return new ReserveFundEntry(
      this.id,
      this.consortiumId,
      type,
      amount,
      description,
      date,
      this.createdAt,
      new Date(),
      this.createdBy,
      updatedBy,
      this.deletedAt
    );
  }

  softDelete(deletedBy: string): ReserveFundEntry {
    return new ReserveFundEntry(
      this.id,
      this.consortiumId,
      this.type,
      this.amount,
      this.description,
      this.date,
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

  getSignedAmount(): number {
    return this.type === ReserveFundEntryType.INCOME ? this.amount : -this.amount;
  }
}
