import { Inject, Injectable } from '@nestjs/common';
import { BuildingResponseDto } from '../dtos/building-response.dto';
import { IPropertyRepository, PROPERTY_REPOSITORY_TOKEN } from '../repositories/property.repository';

@Injectable()
export class ListBuildingsUseCase {
  constructor(
    @Inject(PROPERTY_REPOSITORY_TOKEN)
    private readonly propertyRepository: IPropertyRepository
  ) { }

  async execute(): Promise<BuildingResponseDto[]> {
    const buildings = await this.propertyRepository.listBuildings();

    return buildings.map(building => new BuildingResponseDto(
      building.id,
      building.consortiumId,
      building.name,
      building.address,
      building.createdAt,
      building.updatedAt,
      building.createdBy,
      building.updatedBy
    ));
  }
}
