import { Injectable } from '@nestjs/common';
import { Notification, NotificationStatus, NotificationAudience } from '../entities/notification.entity';

export const COMMS_REPOSITORY_TOKEN = 'COMMS_REPOSITORY';

export interface ICommsRepository {
  findNotificationById(id: string): Promise<Notification | null>;
  findAllNotifications(page: number, pageSize: number, filters?: any): Promise<{ notifications: Notification[]; total: number }>;
  createNotification(notification: Notification): Promise<Notification>;
  updateNotification(notification: Notification): Promise<Notification>;
  deleteNotification(id: string, deletedBy: string): Promise<void>;
}

@Injectable()
export class CommsMockRepository implements ICommsRepository {
  private notifications: Notification[] = [];

  constructor() {
    // Initialize with seed data
    this.notifications = [
      Notification.create('Mantenimiento programado', 'Se realizará mantenimiento del ascensor el próximo lunes', NotificationAudience.CONSORTIUM, 'system', 'consortium-mock-1'),
      Notification.create('Reunión de consorcio', 'Reunión mensual de consorcio el 15 de septiembre', NotificationAudience.BUILDING, 'system', 'consortium-mock-1', 'building-mock-1'),
      Notification.create('Aviso personal', 'Recordatorio de pago de expensas', NotificationAudience.PERSON, 'system', undefined, undefined, undefined, 'person-mock-1'),
    ];

    // Send some notifications
    this.notifications[0] = this.notifications[0].send('system');
    this.notifications[1] = this.notifications[1].send('system');
  }

  async findNotificationById(id: string): Promise<Notification | null> {
    return this.notifications.find(n => n.id === id && !n.isDeleted()) || null;
  }

  async findAllNotifications(page: number, pageSize: number, filters?: any): Promise<{ notifications: Notification[]; total: number }> {
    let filteredNotifications = this.notifications.filter(n => !n.isDeleted());

    if (filters?.status) {
      filteredNotifications = filteredNotifications.filter(n => n.status === filters.status);
    }
    if (filters?.audience) {
      filteredNotifications = filteredNotifications.filter(n => n.audience === filters.audience);
    }
    if (filters?.consortiumId) {
      filteredNotifications = filteredNotifications.filter(n => n.consortiumId === filters.consortiumId);
    }
    if (filters?.buildingId) {
      filteredNotifications = filteredNotifications.filter(n => n.buildingId === filters.buildingId);
    }
    if (filters?.unitId) {
      filteredNotifications = filteredNotifications.filter(n => n.unitId === filters.unitId);
    }
    if (filters?.personId) {
      filteredNotifications = filteredNotifications.filter(n => n.personId === filters.personId);
    }

    const total = filteredNotifications.length;
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedNotifications = filteredNotifications.slice(startIndex, endIndex);

    return { notifications: paginatedNotifications, total };
  }

  async createNotification(notification: Notification): Promise<Notification> {
    this.notifications.push(notification);
    return notification;
  }

  async updateNotification(notification: Notification): Promise<Notification> {
    const index = this.notifications.findIndex(n => n.id === notification.id);
    if (index >= 0) {
      this.notifications[index] = notification;
    }
    return notification;
  }

  async deleteNotification(id: string, deletedBy: string): Promise<void> {
    const index = this.notifications.findIndex(n => n.id === id);
    if (index >= 0) {
      this.notifications[index] = this.notifications[index].softDelete(deletedBy);
    }
  }
}
