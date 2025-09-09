export enum WorkOrderStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  DONE = 'DONE',
  CANCELLED = 'CANCELLED',
}

export enum WorkOrderPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  URGENT = 'URGENT',
}

export class WorkOrder {
  constructor(
    public readonly id: string,
    public readonly consortiumId: string,
    public readonly title: string,
    public readonly description: string,
    public readonly status: WorkOrderStatus,
    public readonly priority: WorkOrderPriority,
    public readonly providerId: string | null,
    public readonly estimatedCost: number | null,
    public readonly actualCost: number | null,
    public readonly scheduledDate: Date | null,
    public readonly completedAt: Date | null,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly createdBy: string,
    public readonly updatedBy: string,
    public readonly deletedAt: Date | null = null
  ) {}

  static create(
    consortiumId: string,
    title: string,
    description: string,
    priority: WorkOrderPriority,
    createdBy: string,
    providerId?: string,
    estimatedCost?: number,
    scheduledDate?: Date
  ): WorkOrder {
    const now = new Date();
    return new WorkOrder(
      `work-order-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      consortiumId,
      title,
      description,
      WorkOrderStatus.PENDING,
      priority,
      providerId || null,
      estimatedCost || null,
      null,
      scheduledDate || null,
      null,
      now,
      now,
      createdBy,
      createdBy
    );
  }

  update(
    title: string,
    description: string,
    priority: WorkOrderPriority,
    updatedBy: string,
    providerId?: string,
    estimatedCost?: number,
    scheduledDate?: Date
  ): WorkOrder {
    return new WorkOrder(
      this.id,
      this.consortiumId,
      title,
      description,
      this.status,
      priority,
      providerId !== undefined ? providerId : this.providerId,
      estimatedCost !== undefined ? estimatedCost : this.estimatedCost,
      this.actualCost,
      scheduledDate !== undefined ? scheduledDate : this.scheduledDate,
      this.completedAt,
      this.createdAt,
      new Date(),
      this.createdBy,
      updatedBy,
      this.deletedAt
    );
  }

  updateStatus(status: WorkOrderStatus, updatedBy: string): WorkOrder {
    return new WorkOrder(
      this.id,
      this.consortiumId,
      this.title,
      this.description,
      status,
      this.priority,
      this.providerId,
      this.estimatedCost,
      this.actualCost,
      this.scheduledDate,
      this.completedAt,
      this.createdAt,
      new Date(),
      this.createdBy,
      updatedBy,
      this.deletedAt
    );
  }

  assignProvider(providerId: string, updatedBy: string): WorkOrder {
    return new WorkOrder(
      this.id,
      this.consortiumId,
      this.title,
      this.description,
      this.status,
      this.priority,
      providerId,
      this.estimatedCost,
      this.actualCost,
      this.scheduledDate,
      this.completedAt,
      this.createdAt,
      new Date(),
      this.createdBy,
      updatedBy,
      this.deletedAt
    );
  }

  markDone(actualCost: number, updatedBy: string): WorkOrder {
    if (this.status === WorkOrderStatus.DONE) {
      throw new Error('Work order is already completed');
    }
    return new WorkOrder(
      this.id,
      this.consortiumId,
      this.title,
      this.description,
      WorkOrderStatus.DONE,
      this.priority,
      this.providerId,
      this.estimatedCost,
      actualCost,
      this.scheduledDate,
      new Date(),
      this.createdAt,
      new Date(),
      this.createdBy,
      updatedBy,
      this.deletedAt
    );
  }

  softDelete(deletedBy: string): WorkOrder {
    return new WorkOrder(
      this.id,
      this.consortiumId,
      this.title,
      this.description,
      this.status,
      this.priority,
      this.providerId,
      this.estimatedCost,
      this.actualCost,
      this.scheduledDate,
      this.completedAt,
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

  isCompleted(): boolean {
    return this.status === WorkOrderStatus.DONE;
  }

  isOverdue(): boolean {
    return this.scheduledDate !== null && 
           this.status !== WorkOrderStatus.DONE && 
           new Date() > this.scheduledDate;
  }
}
