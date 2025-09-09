import { Inject, Injectable } from '@nestjs/common';
import { BuildingResponseDto } from '../dtos/building-response.dto';
import { CreateBuildingDto } from '../dtos/create-building.dto';
import { Building } from '../entities/building.entity';
import { IPropertyRepository, PROPERTY_REPOSITORY_TOKEN } from '../repositories/property.repository';

@Injectable()
export class CreateBuildingUseCase {
  constructor(
    @Inject(PROPERTY_REPOSITORY_TOKEN)
    private readonly propertyRepository: IPropertyRepository
  ) { }

  async execute(dto: CreateBuildingDto, createdBy: string): Promise<BuildingResponseDto> {
    // TODO: Validate that consortium exists
    const consortium = await this.propertyRepository.findConsortiumById(dto.consortiumId);
    if (!consortium) {
      throw new Error('Consortium not found');
    }

    const building = Building.create(
      dto.consortiumId,
      dto.name,
      dto.address,
      createdBy
    );

    const savedBuilding = await this.propertyRepository.createBuilding(building);

    return new BuildingResponseDto(
      savedBuilding.id,
      savedBuilding.consortiumId,
      savedBuilding.name,
      savedBuilding.address,
      savedBuilding.createdAt,
      savedBuilding.updatedAt,
      savedBuilding.createdBy,
      savedBuilding.updatedBy
    );
  }
}
