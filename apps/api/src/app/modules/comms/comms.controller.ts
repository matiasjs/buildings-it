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
  CreateNotificationDto,
  UpdateNotificationDto,
  NotificationResponseDto,
  PaginatedNotificationsDto,
  CreateNotificationUseCase,
  GetNotificationUseCase,
  ListNotificationsUseCase,
  UpdateNotificationUseCase,
  SendNotificationUseCase,
  DeleteNotificationUseCase,
  NotificationStatus,
  NotificationAudience,
} from '@edificios/comms';

@Controller('comms/notifications')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
export class NotificationsController {
  constructor(
    private readonly createNotificationUseCase: CreateNotificationUseCase,
    private readonly getNotificationUseCase: GetNotificationUseCase,
    private readonly listNotificationsUseCase: ListNotificationsUseCase,
    private readonly updateNotificationUseCase: UpdateNotificationUseCase,
    private readonly sendNotificationUseCase: SendNotificationUseCase,
    private readonly deleteNotificationUseCase: DeleteNotificationUseCase
  ) {}

  @Post()
  async createNotification(@Body() dto: CreateNotificationDto, @Request() req: any): Promise<NotificationResponseDto> {
    return this.createNotificationUseCase.execute(dto, req.user.sub);
  }

  @Get()
  async getNotifications(
    @Query('page') page?: string,
    @Query('pageSize') pageSize?: string,
    @Query('status') status?: NotificationStatus,
    @Query('audience') audience?: NotificationAudience,
    @Query('consortiumId') consortiumId?: string,
    @Query('buildingId') buildingId?: string,
    @Query('unitId') unitId?: string,
    @Query('personId') personId?: string
  ): Promise<PaginatedNotificationsDto> {
    const pageNum = page ? parseInt(page, 10) : 1;
    const pageSizeNum = pageSize ? parseInt(pageSize, 10) : 20;
    
    const filters = {
      ...(status && { status }),
      ...(audience && { audience }),
      ...(consortiumId && { consortiumId }),
      ...(buildingId && { buildingId }),
      ...(unitId && { unitId }),
      ...(personId && { personId }),
    };

    return this.listNotificationsUseCase.execute(pageNum, pageSizeNum, filters);
  }

  @Get(':id')
  async getNotification(@Param('id') id: string): Promise<NotificationResponseDto> {
    return this.getNotificationUseCase.execute(id);
  }

  @Patch(':id')
  async updateNotification(@Param('id') id: string, @Body() dto: UpdateNotificationDto, @Request() req: any): Promise<NotificationResponseDto> {
    return this.updateNotificationUseCase.execute(id, dto, req.user.sub);
  }

  @Post(':id/send')
  async sendNotification(@Param('id') id: string, @Request() req: any): Promise<NotificationResponseDto> {
    return this.sendNotificationUseCase.execute(id, req.user.sub);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteNotification(@Param('id') id: string, @Request() req: any): Promise<void> {
    return this.deleteNotificationUseCase.execute(id, req.user.sub);
  }
}
