import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { MonthlyFee } from '../entities/monthly-fee.entity';
import { Coupon } from '../entities/coupon.entity';
import { ReserveFundEntry } from '../entities/reserve-fund-entry.entity';
import { IBillingRepository, BILLING_REPOSITORY_TOKEN } from '../repositories/billing-mock.repository';
import {
  CreateMonthlyFeeDto,
  UpdateMonthlyFeeDto,
  MonthlyFeeResponseDto,
  PaginatedMonthlyFeesDto,
  CreateCouponDto,
  UpdateCouponDto,
  CouponResponseDto,
  PaginatedCouponsDto,
  CreateReserveFundEntryDto,
  UpdateReserveFundEntryDto,
  ReserveFundEntryResponseDto,
  PaginatedReserveFundEntriesDto,
  ReserveFundSummaryDto,
} from '../dtos/billing.dtos';

// Monthly Fee Use Cases
@Injectable()
export class CreateMonthlyFeeUseCase {
  constructor(@Inject(BILLING_REPOSITORY_TOKEN) private readonly billingRepository: IBillingRepository) {}

  async execute(dto: CreateMonthlyFeeDto, createdBy: string): Promise<MonthlyFeeResponseDto> {
    const monthlyFee = MonthlyFee.create(dto.unitId, dto.period, dto.amount, dto.currency, new Date(dto.dueDate), createdBy);
    const saved = await this.billingRepository.createMonthlyFee(monthlyFee);
    return MonthlyFeeResponseDto.fromDomain(saved);
  }
}

@Injectable()
export class GetMonthlyFeeUseCase {
  constructor(@Inject(BILLING_REPOSITORY_TOKEN) private readonly billingRepository: IBillingRepository) {}

  async execute(id: string): Promise<MonthlyFeeResponseDto> {
    const monthlyFee = await this.billingRepository.findMonthlyFeeById(id);
    if (!monthlyFee) throw new NotFoundException('Monthly fee not found');
    return MonthlyFeeResponseDto.fromDomain(monthlyFee);
  }
}

@Injectable()
export class ListMonthlyFeesUseCase {
  constructor(@Inject(BILLING_REPOSITORY_TOKEN) private readonly billingRepository: IBillingRepository) {}

  async execute(page: number = 1, pageSize: number = 20, filters?: any): Promise<PaginatedMonthlyFeesDto> {
    const { monthlyFees, total } = await this.billingRepository.findAllMonthlyFees(page, pageSize, filters);
    const dtos = monthlyFees.map(mf => MonthlyFeeResponseDto.fromDomain(mf));
    return new PaginatedMonthlyFeesDto(dtos, page, pageSize, total);
  }
}

@Injectable()
export class UpdateMonthlyFeeUseCase {
  constructor(@Inject(BILLING_REPOSITORY_TOKEN) private readonly billingRepository: IBillingRepository) {}

  async execute(id: string, dto: UpdateMonthlyFeeDto, updatedBy: string): Promise<MonthlyFeeResponseDto> {
    const monthlyFee = await this.billingRepository.findMonthlyFeeById(id);
    if (!monthlyFee) throw new NotFoundException('Monthly fee not found');

    const updated = monthlyFee.update(
      dto.amount || monthlyFee.amount,
      dto.currency || monthlyFee.currency,
      dto.dueDate ? new Date(dto.dueDate) : monthlyFee.dueDate,
      updatedBy
    );

    const saved = await this.billingRepository.updateMonthlyFee(updated);
    return MonthlyFeeResponseDto.fromDomain(saved);
  }
}

@Injectable()
export class DeleteMonthlyFeeUseCase {
  constructor(@Inject(BILLING_REPOSITORY_TOKEN) private readonly billingRepository: IBillingRepository) {}

  async execute(id: string, deletedBy: string): Promise<void> {
    const monthlyFee = await this.billingRepository.findMonthlyFeeById(id);
    if (!monthlyFee) throw new NotFoundException('Monthly fee not found');
    await this.billingRepository.deleteMonthlyFee(id, deletedBy);
  }
}

@Injectable()
export class IssueMonthlyFeeUseCase {
  constructor(@Inject(BILLING_REPOSITORY_TOKEN) private readonly billingRepository: IBillingRepository) {}

  async execute(id: string, updatedBy: string): Promise<MonthlyFeeResponseDto> {
    const monthlyFee = await this.billingRepository.findMonthlyFeeById(id);
    if (!monthlyFee) throw new NotFoundException('Monthly fee not found');

    const issued = monthlyFee.issue(updatedBy);
    const saved = await this.billingRepository.updateMonthlyFee(issued);
    return MonthlyFeeResponseDto.fromDomain(saved);
  }
}

@Injectable()
export class MarkMonthlyFeePaidUseCase {
  constructor(@Inject(BILLING_REPOSITORY_TOKEN) private readonly billingRepository: IBillingRepository) {}

  async execute(id: string, updatedBy: string): Promise<MonthlyFeeResponseDto> {
    const monthlyFee = await this.billingRepository.findMonthlyFeeById(id);
    if (!monthlyFee) throw new NotFoundException('Monthly fee not found');

    const paid = monthlyFee.markPaid(updatedBy);
    const saved = await this.billingRepository.updateMonthlyFee(paid);
    return MonthlyFeeResponseDto.fromDomain(saved);
  }
}

@Injectable()
export class CancelMonthlyFeeUseCase {
  constructor(@Inject(BILLING_REPOSITORY_TOKEN) private readonly billingRepository: IBillingRepository) {}

  async execute(id: string, updatedBy: string): Promise<MonthlyFeeResponseDto> {
    const monthlyFee = await this.billingRepository.findMonthlyFeeById(id);
    if (!monthlyFee) throw new NotFoundException('Monthly fee not found');

    const cancelled = monthlyFee.cancel(updatedBy);
    const saved = await this.billingRepository.updateMonthlyFee(cancelled);
    return MonthlyFeeResponseDto.fromDomain(saved);
  }
}

// Coupon Use Cases
@Injectable()
export class CreateCouponUseCase {
  constructor(@Inject(BILLING_REPOSITORY_TOKEN) private readonly billingRepository: IBillingRepository) {}

  async execute(dto: CreateCouponDto, createdBy: string): Promise<CouponResponseDto> {
    const coupon = Coupon.create(dto.monthlyFeeId, dto.couponNumber, dto.amount, new Date(dto.dueDate), createdBy, dto.barcode, dto.description);
    const saved = await this.billingRepository.createCoupon(coupon);
    return CouponResponseDto.fromDomain(saved);
  }
}

@Injectable()
export class GetCouponUseCase {
  constructor(@Inject(BILLING_REPOSITORY_TOKEN) private readonly billingRepository: IBillingRepository) {}

  async execute(id: string): Promise<CouponResponseDto> {
    const coupon = await this.billingRepository.findCouponById(id);
    if (!coupon) throw new NotFoundException('Coupon not found');
    return CouponResponseDto.fromDomain(coupon);
  }
}

@Injectable()
export class ListCouponsUseCase {
  constructor(@Inject(BILLING_REPOSITORY_TOKEN) private readonly billingRepository: IBillingRepository) {}

  async execute(page: number = 1, pageSize: number = 20, filters?: any): Promise<PaginatedCouponsDto> {
    const { coupons, total } = await this.billingRepository.findAllCoupons(page, pageSize, filters);
    const dtos = coupons.map(c => CouponResponseDto.fromDomain(c));
    return new PaginatedCouponsDto(dtos, page, pageSize, total);
  }
}

@Injectable()
export class ListCouponsByMonthlyFeeUseCase {
  constructor(@Inject(BILLING_REPOSITORY_TOKEN) private readonly billingRepository: IBillingRepository) {}

  async execute(monthlyFeeId: string): Promise<CouponResponseDto[]> {
    const coupons = await this.billingRepository.findCouponsByMonthlyFeeId(monthlyFeeId);
    return coupons.map(c => CouponResponseDto.fromDomain(c));
  }
}

@Injectable()
export class UpdateCouponUseCase {
  constructor(@Inject(BILLING_REPOSITORY_TOKEN) private readonly billingRepository: IBillingRepository) {}

  async execute(id: string, dto: UpdateCouponDto, updatedBy: string): Promise<CouponResponseDto> {
    const coupon = await this.billingRepository.findCouponById(id);
    if (!coupon) throw new NotFoundException('Coupon not found');

    const updated = coupon.update(
      dto.couponNumber || coupon.couponNumber,
      dto.amount || coupon.amount,
      dto.dueDate ? new Date(dto.dueDate) : coupon.dueDate,
      updatedBy,
      dto.barcode,
      dto.description
    );

    const saved = await this.billingRepository.updateCoupon(updated);
    return CouponResponseDto.fromDomain(saved);
  }
}

@Injectable()
export class DeleteCouponUseCase {
  constructor(@Inject(BILLING_REPOSITORY_TOKEN) private readonly billingRepository: IBillingRepository) {}

  async execute(id: string, deletedBy: string): Promise<void> {
    const coupon = await this.billingRepository.findCouponById(id);
    if (!coupon) throw new NotFoundException('Coupon not found');
    await this.billingRepository.deleteCoupon(id, deletedBy);
  }
}

// Reserve Fund Entry Use Cases
@Injectable()
export class CreateReserveFundEntryUseCase {
  constructor(@Inject(BILLING_REPOSITORY_TOKEN) private readonly billingRepository: IBillingRepository) {}

  async execute(dto: CreateReserveFundEntryDto, createdBy: string): Promise<ReserveFundEntryResponseDto> {
    const entry = ReserveFundEntry.create(dto.consortiumId, dto.type, dto.amount, dto.description, new Date(dto.date), createdBy);
    const saved = await this.billingRepository.createReserveFundEntry(entry);
    return ReserveFundEntryResponseDto.fromDomain(saved);
  }
}

@Injectable()
export class GetReserveFundEntryUseCase {
  constructor(@Inject(BILLING_REPOSITORY_TOKEN) private readonly billingRepository: IBillingRepository) {}

  async execute(id: string): Promise<ReserveFundEntryResponseDto> {
    const entry = await this.billingRepository.findReserveFundEntryById(id);
    if (!entry) throw new NotFoundException('Reserve fund entry not found');
    return ReserveFundEntryResponseDto.fromDomain(entry);
  }
}

@Injectable()
export class ListReserveFundEntriesUseCase {
  constructor(@Inject(BILLING_REPOSITORY_TOKEN) private readonly billingRepository: IBillingRepository) {}

  async execute(page: number = 1, pageSize: number = 20, filters?: any): Promise<PaginatedReserveFundEntriesDto> {
    const { entries, total } = await this.billingRepository.findAllReserveFundEntries(page, pageSize, filters);
    const dtos = entries.map(e => ReserveFundEntryResponseDto.fromDomain(e));
    return new PaginatedReserveFundEntriesDto(dtos, page, pageSize, total);
  }
}

@Injectable()
export class UpdateReserveFundEntryUseCase {
  constructor(@Inject(BILLING_REPOSITORY_TOKEN) private readonly billingRepository: IBillingRepository) {}

  async execute(id: string, dto: UpdateReserveFundEntryDto, updatedBy: string): Promise<ReserveFundEntryResponseDto> {
    const entry = await this.billingRepository.findReserveFundEntryById(id);
    if (!entry) throw new NotFoundException('Reserve fund entry not found');

    const updated = entry.update(
      dto.type || entry.type,
      dto.amount || entry.amount,
      dto.description || entry.description,
      dto.date ? new Date(dto.date) : entry.date,
      updatedBy
    );

    const saved = await this.billingRepository.updateReserveFundEntry(updated);
    return ReserveFundEntryResponseDto.fromDomain(saved);
  }
}

@Injectable()
export class DeleteReserveFundEntryUseCase {
  constructor(@Inject(BILLING_REPOSITORY_TOKEN) private readonly billingRepository: IBillingRepository) {}

  async execute(id: string, deletedBy: string): Promise<void> {
    const entry = await this.billingRepository.findReserveFundEntryById(id);
    if (!entry) throw new NotFoundException('Reserve fund entry not found');
    await this.billingRepository.deleteReserveFundEntry(id, deletedBy);
  }
}

@Injectable()
export class GetReserveFundSummaryUseCase {
  constructor(@Inject(BILLING_REPOSITORY_TOKEN) private readonly billingRepository: IBillingRepository) {}

  async execute(consortiumId: string, dateFrom?: string, dateTo?: string): Promise<ReserveFundSummaryDto> {
    const { totalIncome, totalExpenses } = await this.billingRepository.getReserveFundSummary(
      consortiumId,
      dateFrom ? new Date(dateFrom) : undefined,
      dateTo ? new Date(dateTo) : undefined
    );

    const period = dateFrom && dateTo ? `${dateFrom} to ${dateTo}` : 'All time';
    return new ReserveFundSummaryDto(consortiumId, totalIncome, totalExpenses, period);
  }
}
