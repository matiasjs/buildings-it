import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { Unit } from '../entities/unit.entity';
import { IPropertyRepository, PROPERTY_REPOSITORY_TOKEN } from '../repositories/property.repository';
import { CreateUnitDto, UpdateUnitDto, UnitResponseDto, PaginatedUnitsDto } from '../dtos/unit.dtos';

@Injectable()
export class CreateUnitUseCase {
  constructor(
    @Inject(PROPERTY_REPOSITORY_TOKEN)
    private readonly propertyRepository: IPropertyRepository
  ) {}

  async execute(dto: CreateUnitDto, createdBy: string): Promise<UnitResponseDto> {
    // Verify building exists
    const building = await this.propertyRepository.findBuildingById(dto.buildingId);
    if (!building) {
      throw new NotFoundException('Building not found');
    }

    const unit = Unit.create(
      dto.buildingId,
      dto.label,
      createdBy,
      dto.floor,
      dto.m2,
      dto.coefficient
    );

    const savedUnit = await this.propertyRepository.createUnit(unit);
    return UnitResponseDto.fromDomain(savedUnit);
  }
}

@Injectable()
export class GetUnitUseCase {
  constructor(
    @Inject(PROPERTY_REPOSITORY_TOKEN)
    private readonly propertyRepository: IPropertyRepository
  ) {}

  async execute(id: string): Promise<UnitResponseDto> {
    const unit = await this.propertyRepository.findUnitById(id);
    if (!unit) {
      throw new NotFoundException('Unit not found');
    }
    return UnitResponseDto.fromDomain(unit);
  }
}

@Injectable()
export class ListUnitsByBuildingUseCase {
  constructor(
    @Inject(PROPERTY_REPOSITORY_TOKEN)
    private readonly propertyRepository: IPropertyRepository
  ) {}

  async execute(buildingId: string): Promise<UnitResponseDto[]> {
    const units = await this.propertyRepository.findUnitsByBuildingId(buildingId);
    return units.map(unit => UnitResponseDto.fromDomain(unit));
  }
}

@Injectable()
export class UpdateUnitUseCase {
  constructor(
    @Inject(PROPERTY_REPOSITORY_TOKEN)
    private readonly propertyRepository: IPropertyRepository
  ) {}

  async execute(id: string, dto: UpdateUnitDto, updatedBy: string): Promise<UnitResponseDto> {
    const unit = await this.propertyRepository.findUnitById(id);
    if (!unit) {
      throw new NotFoundException('Unit not found');
    }

    const updatedUnit = unit.update(
      dto.label || unit.label,
      updatedBy,
      dto.floor,
      dto.m2,
      dto.coefficient
    );

    const savedUnit = await this.propertyRepository.updateUnit(updatedUnit);
    return UnitResponseDto.fromDomain(savedUnit);
  }
}
