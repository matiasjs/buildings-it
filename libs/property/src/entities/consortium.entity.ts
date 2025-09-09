
export enum Currency {
  ARS = 'ARS',
  USD = 'USD',
}

export class Consortium {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly cuit: string | null,
    public readonly currency: Currency,
    public readonly address: string | null,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly createdBy: string,
    public readonly updatedBy: string
  ) { }

  static create(
    name: string,
    createdBy: string,
    currency: Currency = Currency.ARS,
    cuit?: string,
    address?: string
  ): Consortium {
    const now = new Date();
    return new Consortium(
      `consortium-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name,
      cuit || null,
      currency,
      address || null,
      now,
      now,
      createdBy,
      createdBy
    );
  }

  update(
    name: string,
    updatedBy: string,
    currency?: Currency,
    cuit?: string,
    address?: string
  ): Consortium {
    return new Consortium(
      this.id,
      name,
      cuit !== undefined ? cuit : this.cuit,
      currency || this.currency,
      address !== undefined ? address : this.address,
      this.createdAt,
      new Date(),
      this.createdBy,
      updatedBy
    );
  }
}
