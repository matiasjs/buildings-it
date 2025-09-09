import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  UseGuards,
  Request
} from '@nestjs/common';
import {
  CreateConsortiumUseCase,
  GetConsortiumUseCase,
  UpdateConsortiumUseCase,
  CreateConsortiumDto,
  UpdateConsortiumDto,
  ConsortiumResponseDto
} from '@edificios/property';
import { JwtAuthGuard, RolesGuard, Roles, UserRole } from '@edificios/authz';

@Controller('consortiums')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
export class ConsortiumController {
  constructor(
    private readonly createConsortiumUseCase: CreateConsortiumUseCase,
    private readonly getConsortiumUseCase: GetConsortiumUseCase,
    private readonly updateConsortiumUseCase: UpdateConsortiumUseCase
  ) {}

  @Post()
  async createConsortium(
    @Body() dto: CreateConsortiumDto,
    @Request() req
  ): Promise<ConsortiumResponseDto> {
    const createdBy = req.user.id;
    return this.createConsortiumUseCase.execute(dto, createdBy);
  }

  @Get(':id')
  async getConsortium(@Param('id') id: string): Promise<ConsortiumResponseDto> {
    return this.getConsortiumUseCase.execute(id);
  }

  @Patch(':id')
  async updateConsortium(
    @Param('id') id: string,
    @Body() dto: UpdateConsortiumDto,
    @Request() req
  ): Promise<ConsortiumResponseDto> {
    const updatedBy = req.user.id;
    return this.updateConsortiumUseCase.execute(id, dto, updatedBy);
  }
}
