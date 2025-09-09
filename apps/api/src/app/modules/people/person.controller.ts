import { JwtAuthGuard, Roles, RolesGuard, UserRole } from '@edificios/authz';
import {
  CreatePersonDto,
  CreatePersonUseCase,
  DeletePersonUseCase,
  GetPersonUseCase,
  ListPersonsUseCase,
  PaginatedPersonsDto,
  PersonResponseDto,
  PersonType,
  UpdatePersonDto,
  UpdatePersonUseCase,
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

@Controller('people/persons')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
export class PersonController {
  constructor(
    private readonly createPersonUseCase: CreatePersonUseCase,
    private readonly getPersonUseCase: GetPersonUseCase,
    private readonly listPersonsUseCase: ListPersonsUseCase,
    private readonly updatePersonUseCase: UpdatePersonUseCase,
    private readonly deletePersonUseCase: DeletePersonUseCase
  ) { }

  @Post()
  async createPerson(
    @Body() dto: CreatePersonDto,
    @Request() req: any
  ): Promise<PersonResponseDto> {
    return this.createPersonUseCase.execute(dto, req.user.sub);
  }

  @Get()
  async getPersons(
    @Query('page') page?: string,
    @Query('pageSize') pageSize?: string,
    @Query('type') type?: PersonType,
    @Query('email') email?: string,
    @Query('q') q?: string
  ): Promise<PaginatedPersonsDto> {
    const pageNum = page ? parseInt(page, 10) : 1;
    const pageSizeNum = pageSize ? parseInt(pageSize, 10) : 20;

    const filters = {
      ...(type && { type }),
      ...(email && { email }),
      ...(q && { q }),
    };

    return this.listPersonsUseCase.execute(pageNum, pageSizeNum, filters);
  }

  @Get(':id')
  async getPerson(@Param('id') id: string): Promise<PersonResponseDto> {
    return this.getPersonUseCase.execute(id);
  }

  @Patch(':id')
  async updatePerson(
    @Param('id') id: string,
    @Body() dto: UpdatePersonDto,
    @Request() req: any
  ): Promise<PersonResponseDto> {
    return this.updatePersonUseCase.execute(id, dto, req.user.sub);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deletePerson(
    @Param('id') id: string,
    @Request() req: any
  ): Promise<void> {
    return this.deletePersonUseCase.execute(id, req.user.sub);
  }
}
