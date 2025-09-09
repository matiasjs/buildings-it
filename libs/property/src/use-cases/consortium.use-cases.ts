import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { Consortium } from '../entities/consortium.entity';
import { IPropertyRepository, PROPERTY_REPOSITORY_TOKEN } from '../repositories/property.repository';
import { CreateConsortiumDto, UpdateConsortiumDto, ConsortiumResponseDto, PaginatedConsortiumsDto } from '../dtos/consortium.dtos';

@Injectable()
export class CreateConsortiumUseCase {
  constructor(
    @Inject(PROPERTY_REPOSITORY_TOKEN)
    private readonly propertyRepository: IPropertyRepository
  ) {}

  async execute(dto: CreateConsortiumDto, createdBy: string): Promise<ConsortiumResponseDto> {
    const consortium = Consortium.create(
      dto.name,
      createdBy,
      dto.currency,
      dto.cuit,
      dto.address
    );

    const savedConsortium = await this.propertyRepository.saveConsortium(consortium);
    return ConsortiumResponseDto.fromDomain(savedConsortium);
  }
}

@Injectable()
export class GetConsortiumUseCase {
  constructor(
    @Inject(PROPERTY_REPOSITORY_TOKEN)
    private readonly propertyRepository: IPropertyRepository
  ) {}

  async execute(id: string): Promise<ConsortiumResponseDto> {
    const consortium = await this.propertyRepository.findConsortiumById(id);
    if (!consortium) {
      throw new NotFoundException('Consortium not found');
    }
    return ConsortiumResponseDto.fromDomain(consortium);
  }
}

@Injectable()
export class UpdateConsortiumUseCase {
  constructor(
    @Inject(PROPERTY_REPOSITORY_TOKEN)
    private readonly propertyRepository: IPropertyRepository
  ) {}

  async execute(id: string, dto: UpdateConsortiumDto, updatedBy: string): Promise<ConsortiumResponseDto> {
    const consortium = await this.propertyRepository.findConsortiumById(id);
    if (!consortium) {
      throw new NotFoundException('Consortium not found');
    }

    const updatedConsortium = consortium.update(
      dto.name || consortium.name,
      updatedBy,
      dto.currency,
      dto.cuit,
      dto.address
    );

    const savedConsortium = await this.propertyRepository.saveConsortium(updatedConsortium);
    return ConsortiumResponseDto.fromDomain(savedConsortium);
  }
}
