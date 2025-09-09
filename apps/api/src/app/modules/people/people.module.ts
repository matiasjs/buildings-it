import {
  CreatePersonUseCase,
  CreateUnitOccupancyUseCase,
  DeletePersonUseCase,
  DeleteUnitOccupancyUseCase,
  GetPersonUseCase,
  GetUnitOccupancyUseCase,
  ListOccupanciesByPersonUseCase,
  ListPersonsUseCase,
  ListUnitOccupanciesUseCase,
  PEOPLE_REPOSITORY_TOKEN,
  PeopleMockRepository,
  UpdatePersonUseCase,
  UpdateUnitOccupancyUseCase,
} from '@edificios/people';
import { Module } from '@nestjs/common';
import { PersonController } from './person.controller';
import { PersonOccupanciesController, UnitOccupancyController } from './unit-occupancy.controller';

@Module({
  imports: [],
  controllers: [
    PersonController,
    UnitOccupancyController,
    PersonOccupanciesController,
  ],
  providers: [
    // Use cases
    CreatePersonUseCase,
    GetPersonUseCase,
    ListPersonsUseCase,
    UpdatePersonUseCase,
    DeletePersonUseCase,
    CreateUnitOccupancyUseCase,
    GetUnitOccupancyUseCase,
    ListUnitOccupanciesUseCase,
    ListOccupanciesByPersonUseCase,
    UpdateUnitOccupancyUseCase,
    DeleteUnitOccupancyUseCase,
    // Repository
    {
      provide: PEOPLE_REPOSITORY_TOKEN,
      useClass: PeopleMockRepository,
    },
  ],
  exports: [
    PEOPLE_REPOSITORY_TOKEN,
    CreatePersonUseCase,
    GetPersonUseCase,
    ListPersonsUseCase,
    UpdatePersonUseCase,
    DeletePersonUseCase,
    CreateUnitOccupancyUseCase,
    GetUnitOccupancyUseCase,
    ListUnitOccupanciesUseCase,
    ListOccupanciesByPersonUseCase,
    UpdateUnitOccupancyUseCase,
    DeleteUnitOccupancyUseCase,
  ],
})
export class PeopleModule { }
