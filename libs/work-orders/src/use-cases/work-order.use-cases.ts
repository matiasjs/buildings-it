import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { WorkOrder } from '../entities/work-order.entity';
import { IWorkOrdersRepository, WORK_ORDERS_REPOSITORY_TOKEN } from '../repositories/work-orders-mock.repository';
import {
  CreateWorkOrderDto,
  UpdateWorkOrderDto,
  CloseWorkOrderDto,
  WorkOrderResponseDto,
  PaginatedWorkOrdersDto,
} from '../dtos/work-order.dtos';

@Injectable()
export class CreateWorkOrderUseCase {
  constructor(@Inject(WORK_ORDERS_REPOSITORY_TOKEN) private readonly workOrdersRepository: IWorkOrdersRepository) {}

  async execute(dto: CreateWorkOrderDto, createdBy: string): Promise<WorkOrderResponseDto> {
    const workOrder = WorkOrder.create(
      dto.consortiumId,
      dto.title,
      dto.description,
      dto.priority,
      createdBy,
      dto.providerId,
      dto.estimatedCost,
      dto.scheduledDate ? new Date(dto.scheduledDate) : undefined
    );

    const saved = await this.workOrdersRepository.createWorkOrder(workOrder);
    return WorkOrderResponseDto.fromDomain(saved);
  }
}

@Injectable()
export class GetWorkOrderUseCase {
  constructor(@Inject(WORK_ORDERS_REPOSITORY_TOKEN) private readonly workOrdersRepository: IWorkOrdersRepository) {}

  async execute(id: string): Promise<WorkOrderResponseDto> {
    const workOrder = await this.workOrdersRepository.findWorkOrderById(id);
    if (!workOrder) throw new NotFoundException('Work order not found');
    return WorkOrderResponseDto.fromDomain(workOrder);
  }
}

@Injectable()
export class ListWorkOrdersUseCase {
  constructor(@Inject(WORK_ORDERS_REPOSITORY_TOKEN) private readonly workOrdersRepository: IWorkOrdersRepository) {}

  async execute(page: number = 1, pageSize: number = 20, filters?: any): Promise<PaginatedWorkOrdersDto> {
    const { workOrders, total } = await this.workOrdersRepository.findAllWorkOrders(page, pageSize, filters);
    const dtos = workOrders.map(wo => WorkOrderResponseDto.fromDomain(wo));
    return new PaginatedWorkOrdersDto(dtos, page, pageSize, total);
  }
}

@Injectable()
export class ListWorkOrdersByProviderUseCase {
  constructor(@Inject(WORK_ORDERS_REPOSITORY_TOKEN) private readonly workOrdersRepository: IWorkOrdersRepository) {}

  async execute(providerId: string): Promise<WorkOrderResponseDto[]> {
    const workOrders = await this.workOrdersRepository.findWorkOrdersByProviderId(providerId);
    return workOrders.map(wo => WorkOrderResponseDto.fromDomain(wo));
  }
}

@Injectable()
export class UpdateWorkOrderUseCase {
  constructor(@Inject(WORK_ORDERS_REPOSITORY_TOKEN) private readonly workOrdersRepository: IWorkOrdersRepository) {}

  async execute(id: string, dto: UpdateWorkOrderDto, updatedBy: string): Promise<WorkOrderResponseDto> {
    const workOrder = await this.workOrdersRepository.findWorkOrderById(id);
    if (!workOrder) throw new NotFoundException('Work order not found');

    let updated = workOrder;

    // Update basic fields
    if (dto.title || dto.description || dto.priority || dto.providerId !== undefined || dto.estimatedCost !== undefined || dto.scheduledDate !== undefined) {
      updated = workOrder.update(
        dto.title || workOrder.title,
        dto.description || workOrder.description,
        dto.priority || workOrder.priority,
        updatedBy,
        dto.providerId,
        dto.estimatedCost,
        dto.scheduledDate ? new Date(dto.scheduledDate) : undefined
      );
    }

    // Update status if provided
    if (dto.status && dto.status !== workOrder.status) {
      updated = updated.updateStatus(dto.status, updatedBy);
    }

    const saved = await this.workOrdersRepository.updateWorkOrder(updated);
    return WorkOrderResponseDto.fromDomain(saved);
  }
}

@Injectable()
export class CloseWorkOrderUseCase {
  constructor(@Inject(WORK_ORDERS_REPOSITORY_TOKEN) private readonly workOrdersRepository: IWorkOrdersRepository) {}

  async execute(id: string, dto: CloseWorkOrderDto, updatedBy: string): Promise<WorkOrderResponseDto> {
    const workOrder = await this.workOrdersRepository.findWorkOrderById(id);
    if (!workOrder) throw new NotFoundException('Work order not found');

    const closed = workOrder.markDone(dto.actualCost, updatedBy);
    const saved = await this.workOrdersRepository.updateWorkOrder(closed);
    return WorkOrderResponseDto.fromDomain(saved);
  }
}

@Injectable()
export class DeleteWorkOrderUseCase {
  constructor(@Inject(WORK_ORDERS_REPOSITORY_TOKEN) private readonly workOrdersRepository: IWorkOrdersRepository) {}

  async execute(id: string, deletedBy: string): Promise<void> {
    const workOrder = await this.workOrdersRepository.findWorkOrderById(id);
    if (!workOrder) throw new NotFoundException('Work order not found');
    await this.workOrdersRepository.deleteWorkOrder(id, deletedBy);
  }
}
