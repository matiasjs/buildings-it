import { Module } from '@nestjs/common';
import {
  CreateMonthlyFeeUseCase,
  GetMonthlyFeeUseCase,
  ListMonthlyFeesUseCase,
  UpdateMonthlyFeeUseCase,
  DeleteMonthlyFeeUseCase,
  IssueMonthlyFeeUseCase,
  MarkMonthlyFeePaidUseCase,
  CancelMonthlyFeeUseCase,
  CreateCouponUseCase,
  GetCouponUseCase,
  ListCouponsUseCase,
  ListCouponsByMonthlyFeeUseCase,
  UpdateCouponUseCase,
  DeleteCouponUseCase,
  CreateReserveFundEntryUseCase,
  GetReserveFundEntryUseCase,
  ListReserveFundEntriesUseCase,
  UpdateReserveFundEntryUseCase,
  DeleteReserveFundEntryUseCase,
  GetReserveFundSummaryUseCase,
  BILLING_REPOSITORY_TOKEN,
  BillingMockRepository,
} from '@edificios/billing';
import {
  MonthlyFeeController,
  CouponController,
  ReserveFundEntryController,
  MonthlyFeeCouponsController,
} from './billing.controller';

@Module({
  imports: [],
  controllers: [
    MonthlyFeeController,
    CouponController,
    ReserveFundEntryController,
    MonthlyFeeCouponsController,
  ],
  providers: [
    // Monthly Fee use cases
    CreateMonthlyFeeUseCase,
    GetMonthlyFeeUseCase,
    ListMonthlyFeesUseCase,
    UpdateMonthlyFeeUseCase,
    DeleteMonthlyFeeUseCase,
    IssueMonthlyFeeUseCase,
    MarkMonthlyFeePaidUseCase,
    CancelMonthlyFeeUseCase,
    // Coupon use cases
    CreateCouponUseCase,
    GetCouponUseCase,
    ListCouponsUseCase,
    ListCouponsByMonthlyFeeUseCase,
    UpdateCouponUseCase,
    DeleteCouponUseCase,
    // Reserve Fund Entry use cases
    CreateReserveFundEntryUseCase,
    GetReserveFundEntryUseCase,
    ListReserveFundEntriesUseCase,
    UpdateReserveFundEntryUseCase,
    DeleteReserveFundEntryUseCase,
    GetReserveFundSummaryUseCase,
    // Repository
    {
      provide: BILLING_REPOSITORY_TOKEN,
      useClass: BillingMockRepository,
    },
  ],
  exports: [
    BILLING_REPOSITORY_TOKEN,
    // Export use cases if needed by other modules
  ],
})
export class BillingModule {}
