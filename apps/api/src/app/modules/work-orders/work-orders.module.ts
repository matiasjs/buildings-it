import { Module } from '@nestjs/common';
import {
  CreateWorkOrderUseCase,
  GetWorkOrderUseCase,
  ListWorkOrdersUseCase,
  ListWorkOrdersByProviderUseCase,
  UpdateWorkOrderUseCase,
  CloseWorkOrderUseCase,
  DeleteWorkOrderUseCase,
  WORK_ORDERS_REPOSITORY_TOKEN,
  WorkOrdersMockRepository,
} from '@edificios/work-orders';
import { WorkOrdersController, ProviderWorkOrdersController } from './work-orders.controller';

@Module({
  imports: [],
  controllers: [WorkOrdersController, ProviderWorkOrdersController],
  providers: [
    CreateWorkOrderUseCase,
    GetWorkOrderUseCase,
    ListWorkOrdersUseCase,
    ListWorkOrdersByProviderUseCase,
    UpdateWorkOrderUseCase,
    CloseWorkOrderUseCase,
    DeleteWorkOrderUseCase,
    {
      provide: WORK_ORDERS_REPOSITORY_TOKEN,
      useClass: WorkOrdersMockRepository,
    },
  ],
  exports: [WORK_ORDERS_REPOSITORY_TOKEN],
})
export class WorkOrdersModule {}
