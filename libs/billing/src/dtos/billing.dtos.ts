import { IsDateString, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID } from 'class-validator';
import { MonthlyFeeStatus, Currency } from '../entities/monthly-fee.entity';
import { ReserveFundEntryType } from '../entities/reserve-fund-entry.entity';

// Monthly Fee DTOs
export class CreateMonthlyFeeDto {
  @IsUUID()
  @IsNotEmpty()
  unitId!: string;

  @IsString()
  @IsNotEmpty()
  period!: string; // YYYY-MM

  @IsNumber()
  amount!: number;

  @IsEnum(Currency)
  currency!: Currency;

  @IsDateString()
  dueDate!: string;
}

export class UpdateMonthlyFeeDto {
  @IsNumber()
  @IsOptional()
  amount?: number;

  @IsEnum(Currency)
  @IsOptional()
  currency?: Currency;

  @IsDateString()
  @IsOptional()
  dueDate?: string;
}

export class MonthlyFeeResponseDto {
  id: string;
  unitId: string;
  period: string;
  amount: number;
  currency: Currency;
  status: MonthlyFeeStatus;
  dueDate: Date;
  issuedAt: Date | null;
  paidAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  updatedBy: string;
  deletedAt: Date | null;

  constructor(data: any) {
    Object.assign(this, data);
  }

  static fromDomain(monthlyFee: any): MonthlyFeeResponseDto {
    return new MonthlyFeeResponseDto(monthlyFee);
  }
}

// Coupon DTOs
export class CreateCouponDto {
  @IsUUID()
  @IsNotEmpty()
  monthlyFeeId!: string;

  @IsString()
  @IsNotEmpty()
  couponNumber!: string;

  @IsNumber()
  amount!: number;

  @IsDateString()
  dueDate!: string;

  @IsString()
  @IsOptional()
  barcode?: string;

  @IsString()
  @IsOptional()
  description?: string;
}

export class UpdateCouponDto {
  @IsString()
  @IsOptional()
  couponNumber?: string;

  @IsNumber()
  @IsOptional()
  amount?: number;

  @IsDateString()
  @IsOptional()
  dueDate?: string;

  @IsString()
  @IsOptional()
  barcode?: string;

  @IsString()
  @IsOptional()
  description?: string;
}

export class CouponResponseDto {
  id: string;
  monthlyFeeId: string;
  couponNumber: string;
  amount: number;
  dueDate: Date;
  barcode: string | null;
  description: string | null;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  updatedBy: string;
  deletedAt: Date | null;

  constructor(data: any) {
    Object.assign(this, data);
  }

  static fromDomain(coupon: any): CouponResponseDto {
    return new CouponResponseDto(coupon);
  }
}

// Reserve Fund Entry DTOs
export class CreateReserveFundEntryDto {
  @IsUUID()
  @IsNotEmpty()
  consortiumId!: string;

  @IsEnum(ReserveFundEntryType)
  type!: ReserveFundEntryType;

  @IsNumber()
  amount!: number;

  @IsString()
  @IsNotEmpty()
  description!: string;

  @IsDateString()
  date!: string;
}

export class UpdateReserveFundEntryDto {
  @IsEnum(ReserveFundEntryType)
  @IsOptional()
  type?: ReserveFundEntryType;

  @IsNumber()
  @IsOptional()
  amount?: number;

  @IsString()
  @IsOptional()
  description?: string;

  @IsDateString()
  @IsOptional()
  date?: string;
}

export class ReserveFundEntryResponseDto {
  id: string;
  consortiumId: string;
  type: ReserveFundEntryType;
  amount: number;
  description: string;
  date: Date;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  updatedBy: string;
  deletedAt: Date | null;

  constructor(data: any) {
    Object.assign(this, data);
  }

  static fromDomain(entry: any): ReserveFundEntryResponseDto {
    return new ReserveFundEntryResponseDto(entry);
  }
}

// Paginated responses
export class PaginatedMonthlyFeesDto {
  data: MonthlyFeeResponseDto[];
  meta: { page: number; pageSize: number; total: number };

  constructor(data: MonthlyFeeResponseDto[], page: number, pageSize: number, total: number) {
    this.data = data;
    this.meta = { page, pageSize, total };
  }
}

export class PaginatedCouponsDto {
  data: CouponResponseDto[];
  meta: { page: number; pageSize: number; total: number };

  constructor(data: CouponResponseDto[], page: number, pageSize: number, total: number) {
    this.data = data;
    this.meta = { page, pageSize, total };
  }
}

export class PaginatedReserveFundEntriesDto {
  data: ReserveFundEntryResponseDto[];
  meta: { page: number; pageSize: number; total: number };

  constructor(data: ReserveFundEntryResponseDto[], page: number, pageSize: number, total: number) {
    this.data = data;
    this.meta = { page, pageSize, total };
  }
}

export class ReserveFundSummaryDto {
  consortiumId: string;
  totalIncome: number;
  totalExpenses: number;
  balance: number;
  period: string;

  constructor(consortiumId: string, totalIncome: number, totalExpenses: number, period: string) {
    this.consortiumId = consortiumId;
    this.totalIncome = totalIncome;
    this.totalExpenses = totalExpenses;
    this.balance = totalIncome - totalExpenses;
    this.period = period;
  }
}
