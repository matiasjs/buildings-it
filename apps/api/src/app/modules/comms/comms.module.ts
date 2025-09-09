import { Module } from '@nestjs/common';
import {
  CreateNotificationUseCase,
  GetNotificationUseCase,
  ListNotificationsUseCase,
  UpdateNotificationUseCase,
  SendNotificationUseCase,
  DeleteNotificationUseCase,
  COMMS_REPOSITORY_TOKEN,
  CommsMockRepository,
} from '@edificios/comms';
import { NotificationsController } from './comms.controller';

@Module({
  imports: [],
  controllers: [NotificationsController],
  providers: [
    CreateNotificationUseCase,
    GetNotificationUseCase,
    ListNotificationsUseCase,
    UpdateNotificationUseCase,
    SendNotificationUseCase,
    DeleteNotificationUseCase,
    {
      provide: COMMS_REPOSITORY_TOKEN,
      useClass: CommsMockRepository,
    },
  ],
  exports: [COMMS_REPOSITORY_TOKEN],
})
export class CommsModule {}
