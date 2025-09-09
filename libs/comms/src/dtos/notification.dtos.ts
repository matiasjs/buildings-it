import { IsEnum, IsNotEmpty, IsOptional, IsString, IsUUID } from 'class-validator';
import { NotificationStatus, NotificationAudience } from '../entities/notification.entity';

export class CreateNotificationDto {
  @IsString()
  @IsNotEmpty()
  title!: string;

  @IsString()
  @IsNotEmpty()
  message!: string;

  @IsEnum(NotificationAudience)
  audience!: NotificationAudience;

  @IsUUID()
  @IsOptional()
  consortiumId?: string;

  @IsUUID()
  @IsOptional()
  buildingId?: string;

  @IsUUID()
  @IsOptional()
  unitId?: string;

  @IsUUID()
  @IsOptional()
  personId?: string;
}

export class UpdateNotificationDto {
  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsOptional()
  message?: string;

  @IsEnum(NotificationAudience)
  @IsOptional()
  audience?: NotificationAudience;

  @IsUUID()
  @IsOptional()
  consortiumId?: string;

  @IsUUID()
  @IsOptional()
  buildingId?: string;

  @IsUUID()
  @IsOptional()
  unitId?: string;

  @IsUUID()
  @IsOptional()
  personId?: string;
}

export class NotificationResponseDto {
  id: string;
  title: string;
  message: string;
  status: NotificationStatus;
  audience: NotificationAudience;
  consortiumId: string | null;
  buildingId: string | null;
  unitId: string | null;
  personId: string | null;
  sentAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  updatedBy: string;
  deletedAt: Date | null;

  constructor(data: any) {
    Object.assign(this, data);
  }

  static fromDomain(notification: any): NotificationResponseDto {
    return new NotificationResponseDto(notification);
  }
}

export class PaginatedNotificationsDto {
  data: NotificationResponseDto[];
  meta: { page: number; pageSize: number; total: number };

  constructor(data: NotificationResponseDto[], page: number, pageSize: number, total: number) {
    this.data = data;
    this.meta = { page, pageSize, total };
  }
}
