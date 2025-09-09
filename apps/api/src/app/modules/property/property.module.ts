import {
  CreateBuildingUseCase,
  CreateConsortiumUseCase,
  CreateUnitUseCase,
  GetConsortiumUseCase,
  GetUnitUseCase,
  ListBuildingsUseCase,
  ListUnitsByBuildingUseCase,
  PROPERTY_REPOSITORY_TOKEN,
  PropertyMockRepository,
  UpdateConsortiumUseCase,
  UpdateUnitUseCase
} from '@edificios/property';
import { Module } from '@nestjs/common';
import { ConsortiumController } from './consortium.controller';
import { PropertyController } from './property.controller';
import { UnitController } from './unit.controller';

@Module({
  controllers: [PropertyController, ConsortiumController, UnitController],
  providers: [
    {
      provide: PROPERTY_REPOSITORY_TOKEN,
      useClass: PropertyMockRepository,
    },
    ListBuildingsUseCase,
    CreateBuildingUseCase,
    CreateConsortiumUseCase,
    GetConsortiumUseCase,
    UpdateConsortiumUseCase,
    CreateUnitUseCase,
    GetUnitUseCase,
    ListUnitsByBuildingUseCase,
    UpdateUnitUseCase,
  ],
  exports: [PROPERTY_REPOSITORY_TOKEN],
})
export class PropertyModule { }
