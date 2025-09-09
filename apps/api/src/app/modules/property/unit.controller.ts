import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  Query,
  UseGuards,
  Request
} from '@nestjs/common';
import {
  CreateUnitUseCase,
  GetUnitUseCase,
  ListUnitsByBuildingUseCase,
  UpdateUnitUseCase,
  CreateUnitDto,
  UpdateUnitDto,
  UnitResponseDto
} from '@edificios/property';
import { JwtAuthGuard, RolesGuard, Roles, UserRole } from '@edificios/authz';

@Controller('units')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPERADMIN, UserRole.ADMIN, UserRole.OWNER, UserRole.TENANT)
export class UnitController {
  constructor(
    private readonly createUnitUseCase: CreateUnitUseCase,
    private readonly getUnitUseCase: GetUnitUseCase,
    private readonly listUnitsByBuildingUseCase: ListUnitsByBuildingUseCase,
    private readonly updateUnitUseCase: UpdateUnitUseCase
  ) {}

  @Post()
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  async createUnit(
    @Body() dto: CreateUnitDto,
    @Request() req
  ): Promise<UnitResponseDto> {
    const createdBy = req.user.id;
    return this.createUnitUseCase.execute(dto, createdBy);
  }

  @Get()
  async getUnits(@Query('buildingId') buildingId?: string): Promise<UnitResponseDto[]> {
    if (buildingId) {
      return this.listUnitsByBuildingUseCase.execute(buildingId);
    }
    return [];
  }

  @Get(':id')
  async getUnit(@Param('id') id: string): Promise<UnitResponseDto> {
    return this.getUnitUseCase.execute(id);
  }

  @Patch(':id')
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  async updateUnit(
    @Param('id') id: string,
    @Body() dto: UpdateUnitDto,
    @Request() req
  ): Promise<UnitResponseDto> {
    const updatedBy = req.user.id;
    return this.updateUnitUseCase.execute(id, dto, updatedBy);
  }
}
