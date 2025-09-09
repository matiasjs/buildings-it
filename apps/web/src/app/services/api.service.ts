const API_BASE_URL = 'http://localhost:3000/api/v1';

// Auth interfaces
export interface User {
  id: string;
  email: string;
  role: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  user: User;
}

export interface CreateUserDto {
  email: string;
  password: string;
  role: string;
}

export interface UpdateUserDto {
  email?: string;
  role?: string;
  isActive?: boolean;
}

// Property interfaces
export interface Consortium {
  id: string;
  name: string;
  cuit: string | null;
  currency: string;
  address: string | null;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
}

export interface CreateConsortiumDto {
  name: string;
  currency: string;
  cuit?: string;
  address?: string;
}

export interface UpdateConsortiumDto {
  name?: string;
  currency?: string;
  cuit?: string;
  address?: string;
}

export interface Building {
  id: string;
  consortiumId: string;
  name: string;
  address: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
}

export interface CreateBuildingDto {
  consortiumId: string;
  name: string;
  address: string;
}

export interface UpdateBuildingDto {
  name?: string;
  address?: string;
}

export interface Unit {
  id: string;
  buildingId: string;
  label: string;
  floor: number | null;
  m2: number | null;
  coefficient: number | null;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
}

export interface CreateUnitDto {
  buildingId: string;
  label: string;
  floor?: number;
  m2?: number;
  coefficient?: number;
}

export interface UpdateUnitDto {
  label?: string;
  floor?: number;
  m2?: number;
  coefficient?: number;
}

// People interfaces
export interface Person {
  id: string;
  firstName: string;
  lastName: string;
  email: string | null;
  phone: string | null;
  type: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
}

export interface CreatePersonDto {
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  type: string;
}

export interface UpdatePersonDto {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  type?: string;
}

export interface UnitOccupancy {
  id: string;
  unitId: string;
  personId: string;
  role: string;
  startDate: string;
  endDate: string | null;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
}

export interface CreateUnitOccupancyDto {
  unitId: string;
  personId: string;
  role: string;
  startDate: string;
  endDate?: string;
}

export interface UpdateUnitOccupancyDto {
  role?: string;
  startDate?: string;
  endDate?: string;
}

// Billing interfaces
export interface MonthlyFee {
  id: string;
  unitId: string;
  period: string;
  amount: number;
  currency: string;
  status: string;
  dueDate: string;
  issuedAt: string | null;
  paidAt: string | null;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
}

export interface CreateMonthlyFeeDto {
  unitId: string;
  period: string;
  amount: number;
  currency: string;
  dueDate: string;
}

export interface UpdateMonthlyFeeDto {
  amount?: number;
  currency?: string;
  dueDate?: string;
}

export interface Coupon {
  id: string;
  monthlyFeeId: string;
  couponNumber: string;
  amount: number;
  dueDate: string;
  barcode: string | null;
  description: string | null;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
}

export interface CreateCouponDto {
  monthlyFeeId: string;
  couponNumber: string;
  amount: number;
  dueDate: string;
  barcode?: string;
  description?: string;
}

export interface UpdateCouponDto {
  couponNumber?: string;
  amount?: number;
  dueDate?: string;
  barcode?: string;
  description?: string;
}

export interface ReserveFundEntry {
  id: string;
  consortiumId: string;
  type: string;
  amount: number;
  description: string;
  date: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
}

export interface CreateReserveFundEntryDto {
  consortiumId: string;
  type: string;
  amount: number;
  description: string;
  date: string;
}

export interface UpdateReserveFundEntryDto {
  type?: string;
  amount?: number;
  description?: string;
  date?: string;
}

// Work Orders interfaces
export interface WorkOrder {
  id: string;
  consortiumId: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  providerId: string | null;
  estimatedCost: number | null;
  actualCost: number | null;
  scheduledDate: string | null;
  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
}

export interface CreateWorkOrderDto {
  consortiumId: string;
  title: string;
  description: string;
  priority: string;
  providerId?: string;
  estimatedCost?: number;
  scheduledDate?: string;
}

export interface UpdateWorkOrderDto {
  title?: string;
  description?: string;
  priority?: string;
  status?: string;
  providerId?: string;
  estimatedCost?: number;
  scheduledDate?: string;
}

export interface CloseWorkOrderDto {
  actualCost: number;
}

// Comms interfaces
export interface Notification {
  id: string;
  title: string;
  message: string;
  status: string;
  audience: string;
  consortiumId: string | null;
  buildingId: string | null;
  unitId: string | null;
  personId: string | null;
  sentAt: string | null;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
}

export interface CreateNotificationDto {
  title: string;
  message: string;
  audience: string;
  consortiumId?: string;
  buildingId?: string;
  unitId?: string;
  personId?: string;
}

export interface UpdateNotificationDto {
  title?: string;
  message?: string;
  audience?: string;
  consortiumId?: string;
  buildingId?: string;
  unitId?: string;
  personId?: string;
}

// Paginated response interface
export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    page: number;
    pageSize: number;
    total: number;
  };
}

export class ApiService {
  private getAuthHeaders(): Record<string, string> {
    const token = localStorage.getItem('token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;

    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeaders(),
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
  }

  // Health check
  async getHealth(): Promise<{ status: string }> {
    return this.request('/health');
  }

  // Auth endpoints
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async getMe(): Promise<User> {
    return this.request('/auth/me');
  }

  async logout(): Promise<void> {
    return this.request('/auth/logout', {
      method: 'POST',
    });
  }

  async getUsers(page = 1, pageSize = 20, filters?: any): Promise<PaginatedResponse<User>> {
    const params = new URLSearchParams({
      page: page.toString(),
      pageSize: pageSize.toString(),
      ...filters,
    });
    return this.request(`/auth/users?${params}`);
  }

  async getUser(id: string): Promise<User> {
    return this.request(`/auth/users/${id}`);
  }

  async createUser(user: CreateUserDto): Promise<User> {
    return this.request('/auth/users', {
      method: 'POST',
      body: JSON.stringify(user),
    });
  }

  async updateUser(id: string, user: UpdateUserDto): Promise<User> {
    return this.request(`/auth/users/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(user),
    });
  }

  async deleteUser(id: string): Promise<void> {
    return this.request(`/auth/users/${id}`, {
      method: 'DELETE',
    });
  }

  // Consortium endpoints
  async getConsortiums(page = 1, pageSize = 20): Promise<PaginatedResponse<Consortium>> {
    const params = new URLSearchParams({
      page: page.toString(),
      pageSize: pageSize.toString(),
    });
    return this.request(`/consortiums?${params}`);
  }

  async getConsortium(id: string): Promise<Consortium> {
    return this.request(`/consortiums/${id}`);
  }

  async createConsortium(consortium: CreateConsortiumDto): Promise<Consortium> {
    return this.request('/consortiums', {
      method: 'POST',
      body: JSON.stringify(consortium),
    });
  }

  async updateConsortium(id: string, consortium: UpdateConsortiumDto): Promise<Consortium> {
    return this.request(`/consortiums/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(consortium),
    });
  }

  // Buildings endpoints
  async getBuildings(): Promise<Building[]> {
    return this.request('/buildings');
  }

  async getBuilding(id: string): Promise<Building> {
    return this.request(`/buildings/${id}`);
  }

  async createBuilding(building: CreateBuildingDto): Promise<Building> {
    return this.request('/buildings', {
      method: 'POST',
      body: JSON.stringify(building),
    });
  }

  async updateBuilding(id: string, building: UpdateBuildingDto): Promise<Building> {
    return this.request(`/buildings/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(building),
    });
  }

  async getBuildingsByConsortium(consortiumId: string): Promise<Building[]> {
    return this.request(`/consortiums/${consortiumId}/buildings`);
  }

  // Units endpoints
  async getUnits(page = 1, pageSize = 20, buildingId?: string): Promise<PaginatedResponse<Unit>> {
    const params = new URLSearchParams({
      page: page.toString(),
      pageSize: pageSize.toString(),
    });
    if (buildingId) params.append('buildingId', buildingId);
    return this.request(`/units?${params}`);
  }

  async getUnit(id: string): Promise<Unit> {
    return this.request(`/units/${id}`);
  }

  async createUnit(unit: CreateUnitDto): Promise<Unit> {
    return this.request('/units', {
      method: 'POST',
      body: JSON.stringify(unit),
    });
  }

  async updateUnit(id: string, unit: UpdateUnitDto): Promise<Unit> {
    return this.request(`/units/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(unit),
    });
  }

  async getUnitsByBuilding(buildingId: string): Promise<Unit[]> {
    return this.request(`/buildings/${buildingId}/units`);
  }

  // People endpoints
  async getPersons(page = 1, pageSize = 20, filters?: any): Promise<PaginatedResponse<Person>> {
    const params = new URLSearchParams({
      page: page.toString(),
      pageSize: pageSize.toString(),
      ...filters,
    });
    return this.request(`/people/persons?${params}`);
  }

  async getPerson(id: string): Promise<Person> {
    return this.request(`/people/persons/${id}`);
  }

  async createPerson(person: CreatePersonDto): Promise<Person> {
    return this.request('/people/persons', {
      method: 'POST',
      body: JSON.stringify(person),
    });
  }

  async updatePerson(id: string, person: UpdatePersonDto): Promise<Person> {
    return this.request(`/people/persons/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(person),
    });
  }

  async deletePerson(id: string): Promise<void> {
    return this.request(`/people/persons/${id}`, {
      method: 'DELETE',
    });
  }

  async getPersonOccupancies(personId: string): Promise<UnitOccupancy[]> {
    return this.request(`/people/persons/${personId}/occupancies`);
  }

  // Unit Occupancies endpoints
  async getUnitOccupancies(page = 1, pageSize = 20, filters?: any): Promise<PaginatedResponse<UnitOccupancy>> {
    const params = new URLSearchParams({
      page: page.toString(),
      pageSize: pageSize.toString(),
      ...filters,
    });
    return this.request(`/people/occupancies?${params}`);
  }

  async getUnitOccupancy(id: string): Promise<UnitOccupancy> {
    return this.request(`/people/occupancies/${id}`);
  }

  async createUnitOccupancy(occupancy: CreateUnitOccupancyDto): Promise<UnitOccupancy> {
    return this.request('/people/occupancies', {
      method: 'POST',
      body: JSON.stringify(occupancy),
    });
  }

  async updateUnitOccupancy(id: string, occupancy: UpdateUnitOccupancyDto): Promise<UnitOccupancy> {
    return this.request(`/people/occupancies/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(occupancy),
    });
  }

  async deleteUnitOccupancy(id: string): Promise<void> {
    return this.request(`/people/occupancies/${id}`, {
      method: 'DELETE',
    });
  }

  // Monthly Fees endpoints
  async getMonthlyFees(page = 1, pageSize = 20, filters?: any): Promise<PaginatedResponse<MonthlyFee>> {
    const params = new URLSearchParams({
      page: page.toString(),
      pageSize: pageSize.toString(),
      ...filters,
    });
    return this.request(`/billing/monthly-fees?${params}`);
  }

  async getMonthlyFee(id: string): Promise<MonthlyFee> {
    return this.request(`/billing/monthly-fees/${id}`);
  }

  async createMonthlyFee(monthlyFee: CreateMonthlyFeeDto): Promise<MonthlyFee> {
    return this.request('/billing/monthly-fees', {
      method: 'POST',
      body: JSON.stringify(monthlyFee),
    });
  }

  async updateMonthlyFee(id: string, monthlyFee: UpdateMonthlyFeeDto): Promise<MonthlyFee> {
    return this.request(`/billing/monthly-fees/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(monthlyFee),
    });
  }

  async deleteMonthlyFee(id: string): Promise<void> {
    return this.request(`/billing/monthly-fees/${id}`, {
      method: 'DELETE',
    });
  }

  async issueMonthlyFee(id: string): Promise<MonthlyFee> {
    return this.request(`/billing/monthly-fees/${id}/issue`, {
      method: 'POST',
    });
  }

  async markMonthlyFeePaid(id: string): Promise<MonthlyFee> {
    return this.request(`/billing/monthly-fees/${id}/mark-paid`, {
      method: 'POST',
    });
  }

  async cancelMonthlyFee(id: string): Promise<MonthlyFee> {
    return this.request(`/billing/monthly-fees/${id}/cancel`, {
      method: 'POST',
    });
  }

  async getMonthlyFeeCoupons(monthlyFeeId: string): Promise<Coupon[]> {
    return this.request(`/billing/monthly-fees/${monthlyFeeId}/coupons`);
  }

  async getUnitMonthlyFees(unitId: string): Promise<MonthlyFee[]> {
    return this.request(`/units/${unitId}/monthly-fees`);
  }

  // Coupons endpoints
  async getCoupons(page = 1, pageSize = 20, filters?: any): Promise<PaginatedResponse<Coupon>> {
    const params = new URLSearchParams({
      page: page.toString(),
      pageSize: pageSize.toString(),
      ...filters,
    });
    return this.request(`/billing/coupons?${params}`);
  }

  async getCoupon(id: string): Promise<Coupon> {
    return this.request(`/billing/coupons/${id}`);
  }

  async createCoupon(coupon: CreateCouponDto): Promise<Coupon> {
    return this.request('/billing/coupons', {
      method: 'POST',
      body: JSON.stringify(coupon),
    });
  }

  async updateCoupon(id: string, coupon: UpdateCouponDto): Promise<Coupon> {
    return this.request(`/billing/coupons/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(coupon),
    });
  }

  async deleteCoupon(id: string): Promise<void> {
    return this.request(`/billing/coupons/${id}`, {
      method: 'DELETE',
    });
  }

  // Reserve Fund entries endpoints
  async getReserveFundEntries(page = 1, pageSize = 20, filters?: any): Promise<PaginatedResponse<ReserveFundEntry>> {
    const params = new URLSearchParams({
      page: page.toString(),
      pageSize: pageSize.toString(),
      ...filters,
    });
    return this.request(`/billing/reserve-fund-entries?${params}`);
  }

  async getReserveFundEntry(id: string): Promise<ReserveFundEntry> {
    return this.request(`/billing/reserve-fund-entries/${id}`);
  }

  async createReserveFundEntry(entry: CreateReserveFundEntryDto): Promise<ReserveFundEntry> {
    return this.request('/billing/reserve-fund-entries', {
      method: 'POST',
      body: JSON.stringify(entry),
    });
  }

  async updateReserveFundEntry(id: string, entry: UpdateReserveFundEntryDto): Promise<ReserveFundEntry> {
    return this.request(`/billing/reserve-fund-entries/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(entry),
    });
  }

  async deleteReserveFundEntry(id: string): Promise<void> {
    return this.request(`/billing/reserve-fund-entries/${id}`, {
      method: 'DELETE',
    });
  }

  async getReserveFundSummary(consortiumId: string, dateFrom?: string, dateTo?: string): Promise<any> {
    const params = new URLSearchParams({ consortiumId });
    if (dateFrom) params.append('dateFrom', dateFrom);
    if (dateTo) params.append('dateTo', dateTo);
    return this.request(`/billing/reserve-fund-entries/summary?${params}`);
  }

  // Work Orders endpoints
  async getWorkOrders(page = 1, pageSize = 20, filters?: any): Promise<PaginatedResponse<WorkOrder>> {
    const params = new URLSearchParams({
      page: page.toString(),
      pageSize: pageSize.toString(),
      ...filters,
    });
    return this.request(`/work-orders?${params}`);
  }

  async getWorkOrder(id: string): Promise<WorkOrder> {
    return this.request(`/work-orders/${id}`);
  }

  async createWorkOrder(workOrder: CreateWorkOrderDto): Promise<WorkOrder> {
    return this.request('/work-orders', {
      method: 'POST',
      body: JSON.stringify(workOrder),
    });
  }

  async updateWorkOrder(id: string, workOrder: UpdateWorkOrderDto): Promise<WorkOrder> {
    return this.request(`/work-orders/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(workOrder),
    });
  }

  async closeWorkOrder(id: string, data: CloseWorkOrderDto): Promise<WorkOrder> {
    return this.request(`/work-orders/${id}/close`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async deleteWorkOrder(id: string): Promise<void> {
    return this.request(`/work-orders/${id}`, {
      method: 'DELETE',
    });
  }

  async getProviderWorkOrders(providerId: string): Promise<WorkOrder[]> {
    return this.request(`/work-orders/provider/${providerId}`);
  }

  // Notifications endpoints
  async getNotifications(page = 1, pageSize = 20, filters?: any): Promise<PaginatedResponse<Notification>> {
    const params = new URLSearchParams({
      page: page.toString(),
      pageSize: pageSize.toString(),
      ...filters,
    });
    return this.request(`/comms/notifications?${params}`);
  }

  async getNotification(id: string): Promise<Notification> {
    return this.request(`/comms/notifications/${id}`);
  }

  async createNotification(notification: CreateNotificationDto): Promise<Notification> {
    return this.request('/comms/notifications', {
      method: 'POST',
      body: JSON.stringify(notification),
    });
  }

  async updateNotification(id: string, notification: UpdateNotificationDto): Promise<Notification> {
    return this.request(`/comms/notifications/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(notification),
    });
  }

  async sendNotification(id: string): Promise<Notification> {
    return this.request(`/comms/notifications/${id}/send`, {
      method: 'POST',
    });
  }

  async deleteNotification(id: string): Promise<void> {
    return this.request(`/comms/notifications/${id}`, {
      method: 'DELETE',
    });
  }
}

export const apiService = new ApiService();
