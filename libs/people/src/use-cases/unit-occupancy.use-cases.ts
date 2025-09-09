import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { UnitOccupancy } from '../entities/unit-occupancy.entity';
import { IPeopleRepository, PEOPLE_REPOSITORY_TOKEN, OccupancyFilters } from '../repositories/people.repository';
import { CreateUnitOccupancyDto, UpdateUnitOccupancyDto, UnitOccupancyResponseDto, PaginatedUnitOccupanciesDto } from '../dtos/unit-occupancy.dtos';

@Injectable()
export class CreateUnitOccupancyUseCase {
  constructor(
    @Inject(PEOPLE_REPOSITORY_TOKEN)
    private readonly peopleRepository: IPeopleRepository
  ) {}

  async execute(dto: CreateUnitOccupancyDto, createdBy: string): Promise<UnitOccupancyResponseDto> {
    // Verify person exists
    const person = await this.peopleRepository.findPersonById(dto.personId);
    if (!person) {
      throw new NotFoundException('Person not found');
    }

    const occupancy = UnitOccupancy.create(
      dto.unitId,
      dto.personId,
      dto.role,
      new Date(dto.startDate),
      createdBy,
      dto.endDate ? new Date(dto.endDate) : undefined
    );

    const savedOccupancy = await this.peopleRepository.createOccupancy(occupancy);
    return UnitOccupancyResponseDto.fromDomain(savedOccupancy);
  }
}

@Injectable()
export class GetUnitOccupancyUseCase {
  constructor(
    @Inject(PEOPLE_REPOSITORY_TOKEN)
    private readonly peopleRepository: IPeopleRepository
  ) {}

  async execute(id: string): Promise<UnitOccupancyResponseDto> {
    const occupancy = await this.peopleRepository.findOccupancyById(id);
    if (!occupancy) {
      throw new NotFoundException('Unit occupancy not found');
    }
    return UnitOccupancyResponseDto.fromDomain(occupancy);
  }
}

@Injectable()
export class ListUnitOccupanciesUseCase {
  constructor(
    @Inject(PEOPLE_REPOSITORY_TOKEN)
    private readonly peopleRepository: IPeopleRepository
  ) {}

  async execute(
    page: number = 1,
    pageSize: number = 20,
    filters?: OccupancyFilters
  ): Promise<PaginatedUnitOccupanciesDto> {
    const { occupancies, total } = await this.peopleRepository.findAllOccupancies(page, pageSize, filters);
    const occupancyDtos = occupancies.map(occupancy => UnitOccupancyResponseDto.fromDomain(occupancy));
    return new PaginatedUnitOccupanciesDto(occupancyDtos, page, pageSize, total);
  }
}

@Injectable()
export class ListOccupanciesByPersonUseCase {
  constructor(
    @Inject(PEOPLE_REPOSITORY_TOKEN)
    private readonly peopleRepository: IPeopleRepository
  ) {}

  async execute(personId: string): Promise<UnitOccupancyResponseDto[]> {
    const occupancies = await this.peopleRepository.findOccupanciesByPersonId(personId);
    return occupancies.map(occupancy => UnitOccupancyResponseDto.fromDomain(occupancy));
  }
}

@Injectable()
export class UpdateUnitOccupancyUseCase {
  constructor(
    @Inject(PEOPLE_REPOSITORY_TOKEN)
    private readonly peopleRepository: IPeopleRepository
  ) {}

  async execute(id: string, dto: UpdateUnitOccupancyDto, updatedBy: string): Promise<UnitOccupancyResponseDto> {
    const occupancy = await this.peopleRepository.findOccupancyById(id);
    if (!occupancy) {
      throw new NotFoundException('Unit occupancy not found');
    }

    const updatedOccupancy = occupancy.update(
      dto.role || occupancy.role,
      dto.startDate ? new Date(dto.startDate) : occupancy.startDate,
      updatedBy,
      dto.endDate ? new Date(dto.endDate) : undefined
    );

    const savedOccupancy = await this.peopleRepository.updateOccupancy(updatedOccupancy);
    return UnitOccupancyResponseDto.fromDomain(savedOccupancy);
  }
}

@Injectable()
export class DeleteUnitOccupancyUseCase {
  constructor(
    @Inject(PEOPLE_REPOSITORY_TOKEN)
    private readonly peopleRepository: IPeopleRepository
  ) {}

  async execute(id: string, deletedBy: string): Promise<void> {
    const occupancy = await this.peopleRepository.findOccupancyById(id);
    if (!occupancy) {
      throw new NotFoundException('Unit occupancy not found');
    }

    await this.peopleRepository.deleteOccupancy(id, deletedBy);
  }
}
