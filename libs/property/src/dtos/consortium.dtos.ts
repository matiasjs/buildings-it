import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { Currency } from '../entities/consortium.entity';

export class CreateConsortiumDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsString()
  @IsOptional()
  cuit?: string;

  @IsEnum(Currency)
  @IsOptional()
  currency?: Currency;

  @IsString()
  @IsOptional()
  address?: string;
}

export class UpdateConsortiumDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  cuit?: string;

  @IsEnum(Currency)
  @IsOptional()
  currency?: Currency;

  @IsString()
  @IsOptional()
  address?: string;
}

export class ConsortiumResponseDto {
  id: string;
  name: string;
  cuit: string | null;
  currency: Currency;
  address: string | null;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  updatedBy: string;

  constructor(
    id: string,
    name: string,
    cuit: string | null,
    currency: Currency,
    address: string | null,
    createdAt: Date,
    updatedAt: Date,
    createdBy: string,
    updatedBy: string
  ) {
    this.id = id;
    this.name = name;
    this.cuit = cuit;
    this.currency = currency;
    this.address = address;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
    this.createdBy = createdBy;
    this.updatedBy = updatedBy;
  }

  static fromDomain(consortium: any): ConsortiumResponseDto {
    return new ConsortiumResponseDto(
      consortium.id,
      consortium.name,
      consortium.cuit,
      consortium.currency,
      consortium.address,
      consortium.createdAt,
      consortium.updatedAt,
      consortium.createdBy,
      consortium.updatedBy
    );
  }
}

export class PaginatedConsortiumsDto {
  data: ConsortiumResponseDto[];
  meta: {
    page: number;
    pageSize: number;
    total: number;
  };

  constructor(data: ConsortiumResponseDto[], page: number, pageSize: number, total: number) {
    this.data = data;
    this.meta = { page, pageSize, total };
  }
}
