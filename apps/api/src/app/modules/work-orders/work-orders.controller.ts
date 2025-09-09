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
  CreateWorkOrderDto,
  UpdateWorkOrderDto,
  CloseWorkOrderDto,
  WorkOrderResponseDto,
  PaginatedWorkOrdersDto,
  CreateWorkOrderUseCase,
  GetWorkOrderUseCase,
  ListWorkOrdersUseCase,
  ListWorkOrdersByProviderUseCase,
  UpdateWorkOrderUseCase,
  CloseWorkOrderUseCase,
  DeleteWorkOrderUseCase,
  WorkOrderStatus,
  WorkOrderPriority,
} from '@edificios/work-orders';

@Controller('work-orders')
@UseGuards(JwtAuthGuard, RolesGuard)
export class WorkOrdersController {
  constructor(
    private readonly createWorkOrderUseCase: CreateWorkOrderUseCase,
    private readonly getWorkOrderUseCase: GetWorkOrderUseCase,
    private readonly listWorkOrdersUseCase: ListWorkOrdersUseCase,
    private readonly listWorkOrdersByProviderUseCase: ListWorkOrdersByProviderUseCase,
    private readonly updateWorkOrderUseCase: UpdateWorkOrderUseCase,
    private readonly closeWorkOrderUseCase: CloseWorkOrderUseCase,
    private readonly deleteWorkOrderUseCase: DeleteWorkOrderUseCase
  ) {}

  @Post()
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  async createWorkOrder(@Body() dto: CreateWorkOrderDto, @Request() req: any): Promise<WorkOrderResponseDto> {
    return this.createWorkOrderUseCase.execute(dto, req.user.sub);
  }

  @Get()
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN, UserRole.PROVIDER, UserRole.EMPLOYEE)
  async getWorkOrders(
    @Query('page') page?: string,
    @Query('pageSize') pageSize?: string,
    @Query('consortiumId') consortiumId?: string,
    @Query('status') status?: WorkOrderStatus,
    @Query('priority') priority?: WorkOrderPriority,
    @Query('providerId') providerId?: string
  ): Promise<PaginatedWorkOrdersDto> {
    const pageNum = page ? parseInt(page, 10) : 1;
    const pageSizeNum = pageSize ? parseInt(pageSize, 10) : 20;
    
    const filters = {
      ...(consortiumId && { consortiumId }),
      ...(status && { status }),
      ...(priority && { priority }),
      ...(providerId && { providerId }),
    };

    return this.listWorkOrdersUseCase.execute(pageNum, pageSizeNum, filters);
  }

  @Get(':id')
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN, UserRole.PROVIDER, UserRole.EMPLOYEE)
  async getWorkOrder(@Param('id') id: string): Promise<WorkOrderResponseDto> {
    return this.getWorkOrderUseCase.execute(id);
  }

  @Patch(':id')
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN, UserRole.PROVIDER, UserRole.EMPLOYEE)
  async updateWorkOrder(@Param('id') id: string, @Body() dto: UpdateWorkOrderDto, @Request() req: any): Promise<WorkOrderResponseDto> {
    return this.updateWorkOrderUseCase.execute(id, dto, req.user.sub);
  }

  @Post(':id/close')
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN, UserRole.PROVIDER, UserRole.EMPLOYEE)
  async closeWorkOrder(@Param('id') id: string, @Body() dto: CloseWorkOrderDto, @Request() req: any): Promise<WorkOrderResponseDto> {
    return this.closeWorkOrderUseCase.execute(id, dto, req.user.sub);
  }

  @Delete(':id')
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteWorkOrder(@Param('id') id: string, @Request() req: any): Promise<void> {
    return this.deleteWorkOrderUseCase.execute(id, req.user.sub);
  }
}

@Controller('work-orders/provider/:providerId')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPERADMIN, UserRole.ADMIN, UserRole.PROVIDER, UserRole.EMPLOYEE)
export class ProviderWorkOrdersController {
  constructor(private readonly listWorkOrdersByProviderUseCase: ListWorkOrdersByProviderUseCase) {}

  @Get()
  async getProviderWorkOrders(@Param('providerId') providerId: string): Promise<WorkOrderResponseDto[]> {
    return this.listWorkOrdersByProviderUseCase.execute(providerId);
  }
}
