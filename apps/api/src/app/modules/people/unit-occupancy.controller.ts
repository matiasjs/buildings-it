import { JwtAuthGuard, Roles, RolesGuard, UserRole } from '@edificios/authz';
import {
  CreateUnitOccupancyDto,
  CreateUnitOccupancyUseCase,
  DeleteUnitOccupancyUseCase,
  GetUnitOccupancyUseCase,
  ListOccupanciesByPersonUseCase,
  ListUnitOccupanciesUseCase,
  OccupancyRole,
  PaginatedUnitOccupanciesDto,
  UnitOccupancyResponseDto,
  UpdateUnitOccupancyDto,
  UpdateUnitOccupancyUseCase,
} from '@edificios/people';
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

@Controller('people/occupancies')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
export class UnitOccupancyController {
  constructor(
    private readonly createUnitOccupancyUseCase: CreateUnitOccupancyUseCase,
    private readonly getUnitOccupancyUseCase: GetUnitOccupancyUseCase,
    private readonly listUnitOccupanciesUseCase: ListUnitOccupanciesUseCase,
    private readonly listOccupanciesByPersonUseCase: ListOccupanciesByPersonUseCase,
    private readonly updateUnitOccupancyUseCase: UpdateUnitOccupancyUseCase,
    private readonly deleteUnitOccupancyUseCase: DeleteUnitOccupancyUseCase
  ) { }

  @Post()
  async createUnitOccupancy(
    @Body() dto: CreateUnitOccupancyDto,
    @Request() req: any
  ): Promise<UnitOccupancyResponseDto> {
    return this.createUnitOccupancyUseCase.execute(dto, req.user.sub);
  }

  @Get()
  async getUnitOccupancies(
    @Query('page') page?: string,
    @Query('pageSize') pageSize?: string,
    @Query('unitId') unitId?: string,
    @Query('personId') personId?: string,
    @Query('role') role?: OccupancyRole,
    @Query('activeOnly') activeOnly?: string
  ): Promise<PaginatedUnitOccupanciesDto> {
    const pageNum = page ? parseInt(page, 10) : 1;
    const pageSizeNum = pageSize ? parseInt(pageSize, 10) : 20;

    const filters = {
      ...(unitId && { unitId }),
      ...(personId && { personId }),
      ...(role && { role }),
      ...(activeOnly && { activeOnly: activeOnly === 'true' }),
    };

    return this.listUnitOccupanciesUseCase.execute(pageNum, pageSizeNum, filters);
  }

  @Get(':id')
  async getUnitOccupancy(@Param('id') id: string): Promise<UnitOccupancyResponseDto> {
    return this.getUnitOccupancyUseCase.execute(id);
  }

  @Patch(':id')
  async updateUnitOccupancy(
    @Param('id') id: string,
    @Body() dto: UpdateUnitOccupancyDto,
    @Request() req: any
  ): Promise<UnitOccupancyResponseDto> {
    return this.updateUnitOccupancyUseCase.execute(id, dto, req.user.sub);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteUnitOccupancy(
    @Param('id') id: string,
    @Request() req: any
  ): Promise<void> {
    return this.deleteUnitOccupancyUseCase.execute(id, req.user.sub);
  }
}

// Additional endpoint for convenience
@Controller('people/persons/:personId/occupancies')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
export class PersonOccupanciesController {
  constructor(
    private readonly listOccupanciesByPersonUseCase: ListOccupanciesByPersonUseCase
  ) { }

  @Get()
  async getPersonOccupancies(
    @Param('personId') personId: string
  ): Promise<UnitOccupancyResponseDto[]> {
    return this.listOccupanciesByPersonUseCase.execute(personId);
  }
}
