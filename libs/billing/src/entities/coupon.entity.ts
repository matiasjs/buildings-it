export class Coupon {
  constructor(
    public readonly id: string,
    public readonly monthlyFeeId: string,
    public readonly couponNumber: string,
    public readonly amount: number,
    public readonly dueDate: Date,
    public readonly barcode: string | null,
    public readonly description: string | null,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly createdBy: string,
    public readonly updatedBy: string,
    public readonly deletedAt: Date | null = null
  ) {}

  static create(
    monthlyFeeId: string,
    couponNumber: string,
    amount: number,
    dueDate: Date,
    createdBy: string,
    barcode?: string,
    description?: string
  ): Coupon {
    const now = new Date();
    return new Coupon(
      `coupon-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      monthlyFeeId,
      couponNumber,
      amount,
      dueDate,
      barcode || null,
      description || null,
      now,
      now,
      createdBy,
      createdBy
    );
  }

  update(
    couponNumber: string,
    amount: number,
    dueDate: Date,
    updatedBy: string,
    barcode?: string,
    description?: string
  ): Coupon {
    return new Coupon(
      this.id,
      this.monthlyFeeId,
      couponNumber,
      amount,
      dueDate,
      barcode !== undefined ? barcode : this.barcode,
      description !== undefined ? description : this.description,
      this.createdAt,
      new Date(),
      this.createdBy,
      updatedBy,
      this.deletedAt
    );
  }

  softDelete(deletedBy: string): Coupon {
    return new Coupon(
      this.id,
      this.monthlyFeeId,
      this.couponNumber,
      this.amount,
      this.dueDate,
      this.barcode,
      this.description,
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
    return new Date() > this.dueDate;
  }
}
