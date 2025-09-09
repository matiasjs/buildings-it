import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  Request,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard, RolesGuard, Roles, UserRole } from '@edificios/authz';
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
  MonthlyFeeStatus,
  Currency,
  ReserveFundEntryType,
} from '@edificios/billing';

// Monthly Fees Controller
@Controller('billing/monthly-fees')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
export class MonthlyFeeController {
  constructor(
    private readonly createMonthlyFeeUseCase: CreateMonthlyFeeUseCase,
    private readonly getMonthlyFeeUseCase: GetMonthlyFeeUseCase,
    private readonly listMonthlyFeesUseCase: ListMonthlyFeesUseCase,
    private readonly updateMonthlyFeeUseCase: UpdateMonthlyFeeUseCase,
    private readonly deleteMonthlyFeeUseCase: DeleteMonthlyFeeUseCase,
    private readonly issueMonthlyFeeUseCase: IssueMonthlyFeeUseCase,
    private readonly markMonthlyFeePaidUseCase: MarkMonthlyFeePaidUseCase,
    private readonly cancelMonthlyFeeUseCase: CancelMonthlyFeeUseCase
  ) {}

  @Post()
  async createMonthlyFee(@Body() dto: CreateMonthlyFeeDto, @Request() req: any): Promise<MonthlyFeeResponseDto> {
    return this.createMonthlyFeeUseCase.execute(dto, req.user.sub);
  }

  @Get()
  async getMonthlyFees(
    @Query('page') page?: string,
    @Query('pageSize') pageSize?: string,
    @Query('period') period?: string,
    @Query('unitId') unitId?: string,
    @Query('status') status?: MonthlyFeeStatus,
    @Query('currency') currency?: Currency
  ): Promise<PaginatedMonthlyFeesDto> {
    const pageNum = page ? parseInt(page, 10) : 1;
    const pageSizeNum = pageSize ? parseInt(pageSize, 10) : 20;
    
    const filters = {
      ...(period && { period }),
      ...(unitId && { unitId }),
      ...(status && { status }),
      ...(currency && { currency }),
    };

    return this.listMonthlyFeesUseCase.execute(pageNum, pageSizeNum, filters);
  }

  @Get(':id')
  async getMonthlyFee(@Param('id') id: string): Promise<MonthlyFeeResponseDto> {
    return this.getMonthlyFeeUseCase.execute(id);
  }

  @Patch(':id')
  async updateMonthlyFee(@Param('id') id: string, @Body() dto: UpdateMonthlyFeeDto, @Request() req: any): Promise<MonthlyFeeResponseDto> {
    return this.updateMonthlyFeeUseCase.execute(id, dto, req.user.sub);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteMonthlyFee(@Param('id') id: string, @Request() req: any): Promise<void> {
    return this.deleteMonthlyFeeUseCase.execute(id, req.user.sub);
  }

  @Post(':id/issue')
  async issueMonthlyFee(@Param('id') id: string, @Request() req: any): Promise<MonthlyFeeResponseDto> {
    return this.issueMonthlyFeeUseCase.execute(id, req.user.sub);
  }

  @Post(':id/mark-paid')
  async markMonthlyFeePaid(@Param('id') id: string, @Request() req: any): Promise<MonthlyFeeResponseDto> {
    return this.markMonthlyFeePaidUseCase.execute(id, req.user.sub);
  }

  @Post(':id/cancel')
  async cancelMonthlyFee(@Param('id') id: string, @Request() req: any): Promise<MonthlyFeeResponseDto> {
    return this.cancelMonthlyFeeUseCase.execute(id, req.user.sub);
  }
}

// Coupons Controller
@Controller('billing/coupons')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
export class CouponController {
  constructor(
    private readonly createCouponUseCase: CreateCouponUseCase,
    private readonly getCouponUseCase: GetCouponUseCase,
    private readonly listCouponsUseCase: ListCouponsUseCase,
    private readonly updateCouponUseCase: UpdateCouponUseCase,
    private readonly deleteCouponUseCase: DeleteCouponUseCase
  ) {}

  @Post()
  async createCoupon(@Body() dto: CreateCouponDto, @Request() req: any): Promise<CouponResponseDto> {
    return this.createCouponUseCase.execute(dto, req.user.sub);
  }

  @Get()
  async getCoupons(
    @Query('page') page?: string,
    @Query('pageSize') pageSize?: string,
    @Query('monthlyFeeId') monthlyFeeId?: string,
    @Query('dueFrom') dueFrom?: string,
    @Query('dueTo') dueTo?: string
  ): Promise<PaginatedCouponsDto> {
    const pageNum = page ? parseInt(page, 10) : 1;
    const pageSizeNum = pageSize ? parseInt(pageSize, 10) : 20;
    
    const filters = {
      ...(monthlyFeeId && { monthlyFeeId }),
      ...(dueFrom && { dueFrom }),
      ...(dueTo && { dueTo }),
    };

    return this.listCouponsUseCase.execute(pageNum, pageSizeNum, filters);
  }

  @Get(':id')
  async getCoupon(@Param('id') id: string): Promise<CouponResponseDto> {
    return this.getCouponUseCase.execute(id);
  }

  @Patch(':id')
  async updateCoupon(@Param('id') id: string, @Body() dto: UpdateCouponDto, @Request() req: any): Promise<CouponResponseDto> {
    return this.updateCouponUseCase.execute(id, dto, req.user.sub);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteCoupon(@Param('id') id: string, @Request() req: any): Promise<void> {
    return this.deleteCouponUseCase.execute(id, req.user.sub);
  }
}

// Reserve Fund Entries Controller
@Controller('billing/reserve-fund-entries')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
export class ReserveFundEntryController {
  constructor(
    private readonly createReserveFundEntryUseCase: CreateReserveFundEntryUseCase,
    private readonly getReserveFundEntryUseCase: GetReserveFundEntryUseCase,
    private readonly listReserveFundEntriesUseCase: ListReserveFundEntriesUseCase,
    private readonly updateReserveFundEntryUseCase: UpdateReserveFundEntryUseCase,
    private readonly deleteReserveFundEntryUseCase: DeleteReserveFundEntryUseCase,
    private readonly getReserveFundSummaryUseCase: GetReserveFundSummaryUseCase
  ) {}

  @Post()
  async createReserveFundEntry(@Body() dto: CreateReserveFundEntryDto, @Request() req: any): Promise<ReserveFundEntryResponseDto> {
    return this.createReserveFundEntryUseCase.execute(dto, req.user.sub);
  }

  @Get()
  async getReserveFundEntries(
    @Query('page') page?: string,
    @Query('pageSize') pageSize?: string,
    @Query('consortiumId') consortiumId?: string,
    @Query('type') type?: ReserveFundEntryType,
    @Query('dateFrom') dateFrom?: string,
    @Query('dateTo') dateTo?: string
  ): Promise<PaginatedReserveFundEntriesDto> {
    const pageNum = page ? parseInt(page, 10) : 1;
    const pageSizeNum = pageSize ? parseInt(pageSize, 10) : 20;
    
    const filters = {
      ...(consortiumId && { consortiumId }),
      ...(type && { type }),
      ...(dateFrom && { dateFrom }),
      ...(dateTo && { dateTo }),
    };

    return this.listReserveFundEntriesUseCase.execute(pageNum, pageSizeNum, filters);
  }

  @Get('summary')
  async getReserveFundSummary(
    @Query('consortiumId') consortiumId: string,
    @Query('dateFrom') dateFrom?: string,
    @Query('dateTo') dateTo?: string
  ): Promise<ReserveFundSummaryDto> {
    return this.getReserveFundSummaryUseCase.execute(consortiumId, dateFrom, dateTo);
  }

  @Get(':id')
  async getReserveFundEntry(@Param('id') id: string): Promise<ReserveFundEntryResponseDto> {
    return this.getReserveFundEntryUseCase.execute(id);
  }

  @Patch(':id')
  async updateReserveFundEntry(@Param('id') id: string, @Body() dto: UpdateReserveFundEntryDto, @Request() req: any): Promise<ReserveFundEntryResponseDto> {
    return this.updateReserveFundEntryUseCase.execute(id, dto, req.user.sub);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteReserveFundEntry(@Param('id') id: string, @Request() req: any): Promise<void> {
    return this.deleteReserveFundEntryUseCase.execute(id, req.user.sub);
  }
}

// Convenience controllers for relationships
@Controller('billing/monthly-fees/:monthlyFeeId/coupons')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
export class MonthlyFeeCouponsController {
  constructor(private readonly listCouponsByMonthlyFeeUseCase: ListCouponsByMonthlyFeeUseCase) {}

  @Get()
  async getMonthlyFeeCoupons(@Param('monthlyFeeId') monthlyFeeId: string): Promise<CouponResponseDto[]> {
    return this.listCouponsByMonthlyFeeUseCase.execute(monthlyFeeId);
  }
}
