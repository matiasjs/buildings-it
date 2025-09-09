import { Injectable } from '@nestjs/common';
import { MonthlyFee, MonthlyFeeStatus, Currency } from '../entities/monthly-fee.entity';
import { Coupon } from '../entities/coupon.entity';
import { ReserveFundEntry, ReserveFundEntryType } from '../entities/reserve-fund-entry.entity';

export const BILLING_REPOSITORY_TOKEN = 'BILLING_REPOSITORY';

export interface IBillingRepository {
  // Monthly Fee methods
  findMonthlyFeeById(id: string): Promise<MonthlyFee | null>;
  findAllMonthlyFees(page: number, pageSize: number, filters?: any): Promise<{ monthlyFees: MonthlyFee[]; total: number }>;
  createMonthlyFee(monthlyFee: MonthlyFee): Promise<MonthlyFee>;
  updateMonthlyFee(monthlyFee: MonthlyFee): Promise<MonthlyFee>;
  deleteMonthlyFee(id: string, deletedBy: string): Promise<void>;

  // Coupon methods
  findCouponById(id: string): Promise<Coupon | null>;
  findAllCoupons(page: number, pageSize: number, filters?: any): Promise<{ coupons: Coupon[]; total: number }>;
  findCouponsByMonthlyFeeId(monthlyFeeId: string): Promise<Coupon[]>;
  createCoupon(coupon: Coupon): Promise<Coupon>;
  updateCoupon(coupon: Coupon): Promise<Coupon>;
  deleteCoupon(id: string, deletedBy: string): Promise<void>;

  // Reserve Fund Entry methods
  findReserveFundEntryById(id: string): Promise<ReserveFundEntry | null>;
  findAllReserveFundEntries(page: number, pageSize: number, filters?: any): Promise<{ entries: ReserveFundEntry[]; total: number }>;
  createReserveFundEntry(entry: ReserveFundEntry): Promise<ReserveFundEntry>;
  updateReserveFundEntry(entry: ReserveFundEntry): Promise<ReserveFundEntry>;
  deleteReserveFundEntry(id: string, deletedBy: string): Promise<void>;
  getReserveFundSummary(consortiumId: string, dateFrom?: Date, dateTo?: Date): Promise<{ totalIncome: number; totalExpenses: number }>;
}

@Injectable()
export class BillingMockRepository implements IBillingRepository {
  private monthlyFees: MonthlyFee[] = [];
  private coupons: Coupon[] = [];
  private reserveFundEntries: ReserveFundEntry[] = [];

  constructor() {
    // Initialize with seed data
    const now = new Date();
    const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const currentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    
    // Create some monthly fees
    this.monthlyFees = [
      MonthlyFee.create('unit-mock-1', '2025-08', 50000, Currency.ARS, new Date('2025-09-10'), 'system'),
      MonthlyFee.create('unit-mock-2', '2025-08', 45000, Currency.ARS, new Date('2025-09-10'), 'system'),
      MonthlyFee.create('unit-mock-1', '2025-09', 52000, Currency.ARS, new Date('2025-10-10'), 'system'),
    ];

    // Issue some fees
    this.monthlyFees[0] = this.monthlyFees[0].issue('system').markPaid('system');
    this.monthlyFees[1] = this.monthlyFees[1].issue('system');

    // Create some coupons
    this.coupons = [
      Coupon.create(this.monthlyFees[0].id, 'C-001-2025-08', 50000, new Date('2025-09-10'), 'system', '123456789', 'Expensas Agosto 2025'),
      Coupon.create(this.monthlyFees[1].id, 'C-002-2025-08', 45000, new Date('2025-09-10'), 'system', '123456790', 'Expensas Agosto 2025'),
    ];

    // Create some reserve fund entries
    this.reserveFundEntries = [
      ReserveFundEntry.create('consortium-mock-1', ReserveFundEntryType.INCOME, 100000, 'Ingreso inicial', lastMonth, 'system'),
      ReserveFundEntry.create('consortium-mock-1', ReserveFundEntryType.EXPENSE, 25000, 'Reparación ascensor', currentMonth, 'system'),
      ReserveFundEntry.create('consortium-mock-1', ReserveFundEntryType.INCOME, 50000, 'Multa por ruidos molestos', currentMonth, 'system'),
    ];
  }

  // Monthly Fee methods
  async findMonthlyFeeById(id: string): Promise<MonthlyFee | null> {
    return this.monthlyFees.find(mf => mf.id === id && !mf.isDeleted()) || null;
  }

  async findAllMonthlyFees(page: number, pageSize: number, filters?: any): Promise<{ monthlyFees: MonthlyFee[]; total: number }> {
    let filteredFees = this.monthlyFees.filter(mf => !mf.isDeleted());

    if (filters?.period) {
      filteredFees = filteredFees.filter(mf => mf.period === filters.period);
    }
    if (filters?.unitId) {
      filteredFees = filteredFees.filter(mf => mf.unitId === filters.unitId);
    }
    if (filters?.status) {
      filteredFees = filteredFees.filter(mf => mf.status === filters.status);
    }
    if (filters?.currency) {
      filteredFees = filteredFees.filter(mf => mf.currency === filters.currency);
    }

    const total = filteredFees.length;
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedFees = filteredFees.slice(startIndex, endIndex);

    return { monthlyFees: paginatedFees, total };
  }

  async createMonthlyFee(monthlyFee: MonthlyFee): Promise<MonthlyFee> {
    this.monthlyFees.push(monthlyFee);
    return monthlyFee;
  }

  async updateMonthlyFee(monthlyFee: MonthlyFee): Promise<MonthlyFee> {
    const index = this.monthlyFees.findIndex(mf => mf.id === monthlyFee.id);
    if (index >= 0) {
      this.monthlyFees[index] = monthlyFee;
    }
    return monthlyFee;
  }

  async deleteMonthlyFee(id: string, deletedBy: string): Promise<void> {
    const index = this.monthlyFees.findIndex(mf => mf.id === id);
    if (index >= 0) {
      this.monthlyFees[index] = this.monthlyFees[index].softDelete(deletedBy);
    }
  }

  // Coupon methods
  async findCouponById(id: string): Promise<Coupon | null> {
    return this.coupons.find(c => c.id === id && !c.isDeleted()) || null;
  }

  async findAllCoupons(page: number, pageSize: number, filters?: any): Promise<{ coupons: Coupon[]; total: number }> {
    let filteredCoupons = this.coupons.filter(c => !c.isDeleted());

    if (filters?.monthlyFeeId) {
      filteredCoupons = filteredCoupons.filter(c => c.monthlyFeeId === filters.monthlyFeeId);
    }
    if (filters?.dueFrom) {
      filteredCoupons = filteredCoupons.filter(c => c.dueDate >= new Date(filters.dueFrom));
    }
    if (filters?.dueTo) {
      filteredCoupons = filteredCoupons.filter(c => c.dueDate <= new Date(filters.dueTo));
    }

    const total = filteredCoupons.length;
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedCoupons = filteredCoupons.slice(startIndex, endIndex);

    return { coupons: paginatedCoupons, total };
  }

  async findCouponsByMonthlyFeeId(monthlyFeeId: string): Promise<Coupon[]> {
    return this.coupons.filter(c => c.monthlyFeeId === monthlyFeeId && !c.isDeleted());
  }

  async createCoupon(coupon: Coupon): Promise<Coupon> {
    this.coupons.push(coupon);
    return coupon;
  }

  async updateCoupon(coupon: Coupon): Promise<Coupon> {
    const index = this.coupons.findIndex(c => c.id === coupon.id);
    if (index >= 0) {
      this.coupons[index] = coupon;
    }
    return coupon;
  }

  async deleteCoupon(id: string, deletedBy: string): Promise<void> {
    const index = this.coupons.findIndex(c => c.id === id);
    if (index >= 0) {
      this.coupons[index] = this.coupons[index].softDelete(deletedBy);
    }
  }

  // Reserve Fund Entry methods
  async findReserveFundEntryById(id: string): Promise<ReserveFundEntry | null> {
    return this.reserveFundEntries.find(e => e.id === id && !e.isDeleted()) || null;
  }

  async findAllReserveFundEntries(page: number, pageSize: number, filters?: any): Promise<{ entries: ReserveFundEntry[]; total: number }> {
    let filteredEntries = this.reserveFundEntries.filter(e => !e.isDeleted());

    if (filters?.consortiumId) {
      filteredEntries = filteredEntries.filter(e => e.consortiumId === filters.consortiumId);
    }
    if (filters?.type) {
      filteredEntries = filteredEntries.filter(e => e.type === filters.type);
    }
    if (filters?.dateFrom) {
      filteredEntries = filteredEntries.filter(e => e.date >= new Date(filters.dateFrom));
    }
    if (filters?.dateTo) {
      filteredEntries = filteredEntries.filter(e => e.date <= new Date(filters.dateTo));
    }

    const total = filteredEntries.length;
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedEntries = filteredEntries.slice(startIndex, endIndex);

    return { entries: paginatedEntries, total };
  }

  async createReserveFundEntry(entry: ReserveFundEntry): Promise<ReserveFundEntry> {
    this.reserveFundEntries.push(entry);
    return entry;
  }

  async updateReserveFundEntry(entry: ReserveFundEntry): Promise<ReserveFundEntry> {
    const index = this.reserveFundEntries.findIndex(e => e.id === entry.id);
    if (index >= 0) {
      this.reserveFundEntries[index] = entry;
    }
    return entry;
  }

  async deleteReserveFundEntry(id: string, deletedBy: string): Promise<void> {
    const index = this.reserveFundEntries.findIndex(e => e.id === id);
    if (index >= 0) {
      this.reserveFundEntries[index] = this.reserveFundEntries[index].softDelete(deletedBy);
    }
  }

  async getReserveFundSummary(consortiumId: string, dateFrom?: Date, dateTo?: Date): Promise<{ totalIncome: number; totalExpenses: number }> {
    let entries = this.reserveFundEntries.filter(e => e.consortiumId === consortiumId && !e.isDeleted());

    if (dateFrom) {
      entries = entries.filter(e => e.date >= dateFrom);
    }
    if (dateTo) {
      entries = entries.filter(e => e.date <= dateTo);
    }

    const totalIncome = entries
      .filter(e => e.type === ReserveFundEntryType.INCOME)
      .reduce((sum, e) => sum + e.amount, 0);

    const totalExpenses = entries
      .filter(e => e.type === ReserveFundEntryType.EXPENSE)
      .reduce((sum, e) => sum + e.amount, 0);

    return { totalIncome, totalExpenses };
  }
}
