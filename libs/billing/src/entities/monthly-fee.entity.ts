export enum MonthlyFeeStatus {
  DRAFT = 'DRAFT',
  ISSUED = 'ISSUED',
  PAID = 'PAID',
  CANCELLED = 'CANCELLED',
}

export enum Currency {
  ARS = 'ARS',
  USD = 'USD',
}

export class MonthlyFee {
  constructor(
    public readonly id: string,
    public readonly unitId: string,
    public readonly period: string, // YYYY-MM format
    public readonly amount: number,
    public readonly currency: Currency,
    public readonly status: MonthlyFeeStatus,
    public readonly dueDate: Date,
    public readonly issuedAt: Date | null,
    public readonly paidAt: Date | null,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly createdBy: string,
    public readonly updatedBy: string,
    public readonly deletedAt: Date | null = null
  ) {}

  static create(
    unitId: string,
    period: string,
    amount: number,
    currency: Currency,
    dueDate: Date,
    createdBy: string
  ): MonthlyFee {
    const now = new Date();
    return new MonthlyFee(
      `monthly-fee-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      unitId,
      period,
      amount,
      currency,
      MonthlyFeeStatus.DRAFT,
      dueDate,
      null,
      null,
      now,
      now,
      createdBy,
      createdBy
    );
  }

  update(
    amount: number,
    currency: Currency,
    dueDate: Date,
    updatedBy: string
  ): MonthlyFee {
    return new MonthlyFee(
      this.id,
      this.unitId,
      this.period,
      amount,
      currency,
      this.status,
      dueDate,
      this.issuedAt,
      this.paidAt,
      this.createdAt,
      new Date(),
      this.createdBy,
      updatedBy,
      this.deletedAt
    );
  }

  issue(updatedBy: string): MonthlyFee {
    if (this.status !== MonthlyFeeStatus.DRAFT) {
      throw new Error('Only draft monthly fees can be issued');
    }
    return new MonthlyFee(
      this.id,
      this.unitId,
      this.period,
      this.amount,
      this.currency,
      MonthlyFeeStatus.ISSUED,
      this.dueDate,
      new Date(),
      this.paidAt,
      this.createdAt,
      new Date(),
      this.createdBy,
      updatedBy,
      this.deletedAt
    );
  }

  markPaid(updatedBy: string): MonthlyFee {
    if (this.status !== MonthlyFeeStatus.ISSUED) {
      throw new Error('Only issued monthly fees can be marked as paid');
    }
    return new MonthlyFee(
      this.id,
      this.unitId,
      this.period,
      this.amount,
      this.currency,
      MonthlyFeeStatus.PAID,
      this.dueDate,
      this.issuedAt,
      new Date(),
      this.createdAt,
      new Date(),
      this.createdBy,
      updatedBy,
      this.deletedAt
    );
  }

  cancel(updatedBy: string): MonthlyFee {
    if (this.status === MonthlyFeeStatus.PAID) {
      throw new Error('Paid monthly fees cannot be cancelled');
    }
    return new MonthlyFee(
      this.id,
      this.unitId,
      this.period,
      this.amount,
      this.currency,
      MonthlyFeeStatus.CANCELLED,
      this.dueDate,
      this.issuedAt,
      this.paidAt,
      this.createdAt,
      new Date(),
      this.createdBy,
      updatedBy,
      this.deletedAt
    );
  }

  softDelete(deletedBy: string): MonthlyFee {
    return new MonthlyFee(
      this.id,
      this.unitId,
      this.period,
      this.amount,
      this.currency,
      this.status,
      this.dueDate,
      this.issuedAt,
      this.paidAt,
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

  isOverdue(): boolean {
    return this.status === MonthlyFeeStatus.ISSUED && new Date() > this.dueDate;
  }
}
