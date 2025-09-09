import {
  BuildingResponseDto,
  CreateBuildingDto,
  CreateBuildingUseCase,
  ListBuildingsUseCase
} from '@edificios/property';
import { Body, Controller, Get, Post } from '@nestjs/common';

// TODO: Implement RBAC guard
// @UseGuards(RbacGuard)
@Controller('buildings')
export class PropertyController {
  constructor(
    private readonly listBuildingsUseCase: ListBuildingsUseCase,
    private readonly createBuildingUseCase: CreateBuildingUseCase
  ) { }

  @Get()
  async listBuildings(): Promise<BuildingResponseDto[]> {
    return this.listBuildingsUseCase.execute();
  }

  @Post()
  async createBuilding(@Body() dto: CreateBuildingDto): Promise<BuildingResponseDto> {
    // TODO: Get user from JWT token
    const createdBy = 'system'; // Placeholder
    return this.createBuildingUseCase.execute(dto, createdBy);
  }
}
