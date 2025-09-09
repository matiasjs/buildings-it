import { IsDateString, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID } from 'class-validator';
import { WorkOrderStatus, WorkOrderPriority } from '../entities/work-order.entity';

export class CreateWorkOrderDto {
  @IsUUID()
  @IsNotEmpty()
  consortiumId!: string;

  @IsString()
  @IsNotEmpty()
  title!: string;

  @IsString()
  @IsNotEmpty()
  description!: string;

  @IsEnum(WorkOrderPriority)
  priority!: WorkOrderPriority;

  @IsUUID()
  @IsOptional()
  providerId?: string;

  @IsNumber()
  @IsOptional()
  estimatedCost?: number;

  @IsDateString()
  @IsOptional()
  scheduledDate?: string;
}

export class UpdateWorkOrderDto {
  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsEnum(WorkOrderPriority)
  @IsOptional()
  priority?: WorkOrderPriority;

  @IsEnum(WorkOrderStatus)
  @IsOptional()
  status?: WorkOrderStatus;

  @IsUUID()
  @IsOptional()
  providerId?: string;

  @IsNumber()
  @IsOptional()
  estimatedCost?: number;

  @IsDateString()
  @IsOptional()
  scheduledDate?: string;
}

export class CloseWorkOrderDto {
  @IsNumber()
  actualCost!: number;
}

export class WorkOrderResponseDto {
  id: string;
  consortiumId: string;
  title: string;
  description: string;
  status: WorkOrderStatus;
  priority: WorkOrderPriority;
  providerId: string | null;
  estimatedCost: number | null;
  actualCost: number | null;
  scheduledDate: Date | null;
  completedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  updatedBy: string;
  deletedAt: Date | null;

  constructor(data: any) {
    Object.assign(this, data);
  }

  static fromDomain(workOrder: any): WorkOrderResponseDto {
    return new WorkOrderResponseDto(workOrder);
  }
}

export class PaginatedWorkOrdersDto {
  data: WorkOrderResponseDto[];
  meta: { page: number; pageSize: number; total: number };

  constructor(data: WorkOrderResponseDto[], page: number, pageSize: number, total: number) {
    this.data = data;
    this.meta = { page, pageSize, total };
  }
}
