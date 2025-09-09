import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { Person } from '../entities/person.entity';
import { IPeopleRepository, PEOPLE_REPOSITORY_TOKEN, PersonFilters } from '../repositories/people.repository';
import { CreatePersonDto, UpdatePersonDto, PersonResponseDto, PaginatedPersonsDto } from '../dtos/person.dtos';

@Injectable()
export class CreatePersonUseCase {
  constructor(
    @Inject(PEOPLE_REPOSITORY_TOKEN)
    private readonly peopleRepository: IPeopleRepository
  ) {}

  async execute(dto: CreatePersonDto, createdBy: string): Promise<PersonResponseDto> {
    const person = Person.create(
      dto.firstName,
      dto.lastName,
      dto.type,
      createdBy,
      dto.email,
      dto.phone
    );

    const savedPerson = await this.peopleRepository.createPerson(person);
    return PersonResponseDto.fromDomain(savedPerson);
  }
}

@Injectable()
export class GetPersonUseCase {
  constructor(
    @Inject(PEOPLE_REPOSITORY_TOKEN)
    private readonly peopleRepository: IPeopleRepository
  ) {}

  async execute(id: string): Promise<PersonResponseDto> {
    const person = await this.peopleRepository.findPersonById(id);
    if (!person) {
      throw new NotFoundException('Person not found');
    }
    return PersonResponseDto.fromDomain(person);
  }
}

@Injectable()
export class ListPersonsUseCase {
  constructor(
    @Inject(PEOPLE_REPOSITORY_TOKEN)
    private readonly peopleRepository: IPeopleRepository
  ) {}

  async execute(
    page: number = 1,
    pageSize: number = 20,
    filters?: PersonFilters
  ): Promise<PaginatedPersonsDto> {
    const { persons, total } = await this.peopleRepository.findAllPersons(page, pageSize, filters);
    const personDtos = persons.map(person => PersonResponseDto.fromDomain(person));
    return new PaginatedPersonsDto(personDtos, page, pageSize, total);
  }
}

@Injectable()
export class UpdatePersonUseCase {
  constructor(
    @Inject(PEOPLE_REPOSITORY_TOKEN)
    private readonly peopleRepository: IPeopleRepository
  ) {}

  async execute(id: string, dto: UpdatePersonDto, updatedBy: string): Promise<PersonResponseDto> {
    const person = await this.peopleRepository.findPersonById(id);
    if (!person) {
      throw new NotFoundException('Person not found');
    }

    const updatedPerson = person.update(
      dto.firstName || person.firstName,
      dto.lastName || person.lastName,
      dto.type || person.type,
      updatedBy,
      dto.email,
      dto.phone
    );

    const savedPerson = await this.peopleRepository.updatePerson(updatedPerson);
    return PersonResponseDto.fromDomain(savedPerson);
  }
}

@Injectable()
export class DeletePersonUseCase {
  constructor(
    @Inject(PEOPLE_REPOSITORY_TOKEN)
    private readonly peopleRepository: IPeopleRepository
  ) {}

  async execute(id: string, deletedBy: string): Promise<void> {
    const person = await this.peopleRepository.findPersonById(id);
    if (!person) {
      throw new NotFoundException('Person not found');
    }

    await this.peopleRepository.deletePerson(id, deletedBy);
  }
}
