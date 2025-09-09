import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { Notification } from '../entities/notification.entity';
import { ICommsRepository, COMMS_REPOSITORY_TOKEN } from '../repositories/comms-mock.repository';
import {
  CreateNotificationDto,
  UpdateNotificationDto,
  NotificationResponseDto,
  PaginatedNotificationsDto,
} from '../dtos/notification.dtos';

@Injectable()
export class CreateNotificationUseCase {
  constructor(@Inject(COMMS_REPOSITORY_TOKEN) private readonly commsRepository: ICommsRepository) {}

  async execute(dto: CreateNotificationDto, createdBy: string): Promise<NotificationResponseDto> {
    const notification = Notification.create(
      dto.title,
      dto.message,
      dto.audience,
      createdBy,
      dto.consortiumId,
      dto.buildingId,
      dto.unitId,
      dto.personId
    );

    const saved = await this.commsRepository.createNotification(notification);
    return NotificationResponseDto.fromDomain(saved);
  }
}

@Injectable()
export class GetNotificationUseCase {
  constructor(@Inject(COMMS_REPOSITORY_TOKEN) private readonly commsRepository: ICommsRepository) {}

  async execute(id: string): Promise<NotificationResponseDto> {
    const notification = await this.commsRepository.findNotificationById(id);
    if (!notification) throw new NotFoundException('Notification not found');
    return NotificationResponseDto.fromDomain(notification);
  }
}

@Injectable()
export class ListNotificationsUseCase {
  constructor(@Inject(COMMS_REPOSITORY_TOKEN) private readonly commsRepository: ICommsRepository) {}

  async execute(page: number = 1, pageSize: number = 20, filters?: any): Promise<PaginatedNotificationsDto> {
    const { notifications, total } = await this.commsRepository.findAllNotifications(page, pageSize, filters);
    const dtos = notifications.map(n => NotificationResponseDto.fromDomain(n));
    return new PaginatedNotificationsDto(dtos, page, pageSize, total);
  }
}

@Injectable()
export class UpdateNotificationUseCase {
  constructor(@Inject(COMMS_REPOSITORY_TOKEN) private readonly commsRepository: ICommsRepository) {}

  async execute(id: string, dto: UpdateNotificationDto, updatedBy: string): Promise<NotificationResponseDto> {
    const notification = await this.commsRepository.findNotificationById(id);
    if (!notification) throw new NotFoundException('Notification not found');

    const updated = notification.update(
      dto.title || notification.title,
      dto.message || notification.message,
      dto.audience || notification.audience,
      updatedBy,
      dto.consortiumId,
      dto.buildingId,
      dto.unitId,
      dto.personId
    );

    const saved = await this.commsRepository.updateNotification(updated);
    return NotificationResponseDto.fromDomain(saved);
  }
}

@Injectable()
export class SendNotificationUseCase {
  constructor(@Inject(COMMS_REPOSITORY_TOKEN) private readonly commsRepository: ICommsRepository) {}

  async execute(id: string, updatedBy: string): Promise<NotificationResponseDto> {
    const notification = await this.commsRepository.findNotificationById(id);
    if (!notification) throw new NotFoundException('Notification not found');

    const sent = notification.send(updatedBy);
    const saved = await this.commsRepository.updateNotification(sent);
    return NotificationResponseDto.fromDomain(saved);
  }
}

@Injectable()
export class DeleteNotificationUseCase {
  constructor(@Inject(COMMS_REPOSITORY_TOKEN) private readonly commsRepository: ICommsRepository) {}

  async execute(id: string, deletedBy: string): Promise<void> {
    const notification = await this.commsRepository.findNotificationById(id);
    if (!notification) throw new NotFoundException('Notification not found');
    await this.commsRepository.deleteNotification(id, deletedBy);
  }
}
