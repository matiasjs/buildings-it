import { Injectable } from '@nestjs/common';
import { WorkOrder, WorkOrderStatus, WorkOrderPriority } from '../entities/work-order.entity';

export const WORK_ORDERS_REPOSITORY_TOKEN = 'WORK_ORDERS_REPOSITORY';

export interface IWorkOrdersRepository {
  findWorkOrderById(id: string): Promise<WorkOrder | null>;
  findAllWorkOrders(page: number, pageSize: number, filters?: any): Promise<{ workOrders: WorkOrder[]; total: number }>;
  findWorkOrdersByProviderId(providerId: string): Promise<WorkOrder[]>;
  createWorkOrder(workOrder: WorkOrder): Promise<WorkOrder>;
  updateWorkOrder(workOrder: WorkOrder): Promise<WorkOrder>;
  deleteWorkOrder(id: string, deletedBy: string): Promise<void>;
}

@Injectable()
export class WorkOrdersMockRepository implements IWorkOrdersRepository {
  private workOrders: WorkOrder[] = [];

  constructor() {
    // Initialize with seed data
    const now = new Date();
    const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    
    this.workOrders = [
      WorkOrder.create('consortium-mock-1', 'Reparación ascensor', 'El ascensor del edificio no funciona correctamente', WorkOrderPriority.HIGH, 'system', 'provider-mock-1', 15000, tomorrow),
      WorkOrder.create('consortium-mock-1', 'Limpieza tanque de agua', 'Limpieza y desinfección del tanque de agua', WorkOrderPriority.MEDIUM, 'system', 'provider-mock-2', 8000, nextWeek),
      WorkOrder.create('consortium-mock-2', 'Pintura hall de entrada', 'Pintar las paredes del hall de entrada', WorkOrderPriority.LOW, 'system', undefined, 12000),
    ];

    // Update some statuses
    this.workOrders[0] = this.workOrders[0].updateStatus(WorkOrderStatus.IN_PROGRESS, 'system');
    this.workOrders[1] = this.workOrders[1].markDone(7500, 'system');
  }

  async findWorkOrderById(id: string): Promise<WorkOrder | null> {
    return this.workOrders.find(wo => wo.id === id && !wo.isDeleted()) || null;
  }

  async findAllWorkOrders(page: number, pageSize: number, filters?: any): Promise<{ workOrders: WorkOrder[]; total: number }> {
    let filteredWorkOrders = this.workOrders.filter(wo => !wo.isDeleted());

    if (filters?.consortiumId) {
      filteredWorkOrders = filteredWorkOrders.filter(wo => wo.consortiumId === filters.consortiumId);
    }
    if (filters?.status) {
      filteredWorkOrders = filteredWorkOrders.filter(wo => wo.status === filters.status);
    }
    if (filters?.priority) {
      filteredWorkOrders = filteredWorkOrders.filter(wo => wo.priority === filters.priority);
    }
    if (filters?.providerId) {
      filteredWorkOrders = filteredWorkOrders.filter(wo => wo.providerId === filters.providerId);
    }

    const total = filteredWorkOrders.length;
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedWorkOrders = filteredWorkOrders.slice(startIndex, endIndex);

    return { workOrders: paginatedWorkOrders, total };
  }

  async findWorkOrdersByProviderId(providerId: string): Promise<WorkOrder[]> {
    return this.workOrders.filter(wo => wo.providerId === providerId && !wo.isDeleted());
  }

  async createWorkOrder(workOrder: WorkOrder): Promise<WorkOrder> {
    this.workOrders.push(workOrder);
    return workOrder;
  }

  async updateWorkOrder(workOrder: WorkOrder): Promise<WorkOrder> {
    const index = this.workOrders.findIndex(wo => wo.id === workOrder.id);
    if (index >= 0) {
      this.workOrders[index] = workOrder;
    }
    return workOrder;
  }

  async deleteWorkOrder(id: string, deletedBy: string): Promise<void> {
    const index = this.workOrders.findIndex(wo => wo.id === id);
    if (index >= 0) {
      this.workOrders[index] = this.workOrders[index].softDelete(deletedBy);
    }
  }
}
