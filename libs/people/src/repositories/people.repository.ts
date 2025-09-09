import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import { Person } from '../entities/person.entity';
import { PersonTypeOrmEntity } from '../entities/person.typeorm-entity';
import { UnitOccupancy } from '../entities/unit-occupancy.entity';
import { UnitOccupancyTypeOrmEntity } from '../entities/unit-occupancy.typeorm-entity';

export const PEOPLE_REPOSITORY_TOKEN = 'PEOPLE_REPOSITORY';

export interface IPeopleRepository {
  // Person methods
  findPersonById(id: string): Promise<Person | null>;
  findAllPersons(page: number, pageSize: number, filters?: PersonFilters): Promise<{ persons: Person[]; total: number }>;
  createPerson(person: Person): Promise<Person>;
  updatePerson(person: Person): Promise<Person>;
  deletePerson(id: string, deletedBy: string): Promise<void>;

  // UnitOccupancy methods
  findOccupancyById(id: string): Promise<UnitOccupancy | null>;
  findAllOccupancies(page: number, pageSize: number, filters?: OccupancyFilters): Promise<{ occupancies: UnitOccupancy[]; total: number }>;
  findOccupanciesByUnitId(unitId: string): Promise<UnitOccupancy[]>;
  findOccupanciesByPersonId(personId: string): Promise<UnitOccupancy[]>;
  createOccupancy(occupancy: UnitOccupancy): Promise<UnitOccupancy>;
  updateOccupancy(occupancy: UnitOccupancy): Promise<UnitOccupancy>;
  deleteOccupancy(id: string, deletedBy: string): Promise<void>;
}

export interface PersonFilters {
  type?: string;
  email?: string;
  q?: string;
}

export interface OccupancyFilters {
  unitId?: string;
  personId?: string;
  role?: string;
  activeOnly?: boolean;
}

@Injectable()
export class PeopleRepository implements IPeopleRepository {
  constructor(
    @InjectRepository(PersonTypeOrmEntity)
    private readonly personRepo: Repository<PersonTypeOrmEntity>,
    @InjectRepository(UnitOccupancyTypeOrmEntity)
    private readonly occupancyRepo: Repository<UnitOccupancyTypeOrmEntity>
  ) { }

  async findPersonById(id: string): Promise<Person | null> {
    const entity = await this.personRepo.findOne({ where: { id, deletedAt: IsNull() } });
    return entity ? entity.toDomain() : null;
  }

  async findAllPersons(page: number, pageSize: number, filters?: PersonFilters): Promise<{ persons: Person[]; total: number }> {
    const queryBuilder = this.personRepo.createQueryBuilder('person')
      .where('person.deletedAt IS NULL');

    if (filters?.type) {
      queryBuilder.andWhere('person.type = :type', { type: filters.type });
    }

    if (filters?.email) {
      queryBuilder.andWhere('person.email ILIKE :email', { email: `%${filters.email}%` });
    }

    if (filters?.q) {
      queryBuilder.andWhere(
        '(person.firstName ILIKE :q OR person.lastName ILIKE :q OR person.email ILIKE :q)',
        { q: `%${filters.q}%` }
      );
    }

    const [entities, total] = await queryBuilder
      .skip((page - 1) * pageSize)
      .take(pageSize)
      .getManyAndCount();

    return {
      persons: entities.map(entity => entity.toDomain()),
      total
    };
  }

  async createPerson(person: Person): Promise<Person> {
    const entity = PersonTypeOrmEntity.fromDomain(person);
    const saved = await this.personRepo.save(entity);
    return saved.toDomain();
  }

  async updatePerson(person: Person): Promise<Person> {
    const entity = PersonTypeOrmEntity.fromDomain(person);
    const saved = await this.personRepo.save(entity);
    return saved.toDomain();
  }

  async deletePerson(id: string, deletedBy: string): Promise<void> {
    await this.personRepo.update(id, {
      deletedAt: new Date(),
      updatedBy: deletedBy,
      updatedAt: new Date()
    });
  }

  async findOccupancyById(id: string): Promise<UnitOccupancy | null> {
    const entity = await this.occupancyRepo.findOne({ where: { id, deletedAt: IsNull() } });
    return entity ? entity.toDomain() : null;
  }

  async findAllOccupancies(page: number, pageSize: number, filters?: OccupancyFilters): Promise<{ occupancies: UnitOccupancy[]; total: number }> {
    const queryBuilder = this.occupancyRepo.createQueryBuilder('occupancy')
      .where('occupancy.deletedAt IS NULL');

    if (filters?.unitId) {
      queryBuilder.andWhere('occupancy.unitId = :unitId', { unitId: filters.unitId });
    }

    if (filters?.personId) {
      queryBuilder.andWhere('occupancy.personId = :personId', { personId: filters.personId });
    }

    if (filters?.role) {
      queryBuilder.andWhere('occupancy.role = :role', { role: filters.role });
    }

    if (filters?.activeOnly) {
      const now = new Date();
      queryBuilder.andWhere('occupancy.startDate <= :now', { now })
        .andWhere('(occupancy.endDate IS NULL OR occupancy.endDate > :now)', { now });
    }

    const [entities, total] = await queryBuilder
      .skip((page - 1) * pageSize)
      .take(pageSize)
      .getManyAndCount();

    return {
      occupancies: entities.map(entity => entity.toDomain()),
      total
    };
  }

  async findOccupanciesByUnitId(unitId: string): Promise<UnitOccupancy[]> {
    const entities = await this.occupancyRepo.find({
      where: { unitId, deletedAt: IsNull() }
    });
    return entities.map(entity => entity.toDomain());
  }

  async findOccupanciesByPersonId(personId: string): Promise<UnitOccupancy[]> {
    const entities = await this.occupancyRepo.find({
      where: { personId, deletedAt: IsNull() }
    });
    return entities.map(entity => entity.toDomain());
  }

  async createOccupancy(occupancy: UnitOccupancy): Promise<UnitOccupancy> {
    const entity = UnitOccupancyTypeOrmEntity.fromDomain(occupancy);
    const saved = await this.occupancyRepo.save(entity);
    return saved.toDomain();
  }

  async updateOccupancy(occupancy: UnitOccupancy): Promise<UnitOccupancy> {
    const entity = UnitOccupancyTypeOrmEntity.fromDomain(occupancy);
    const saved = await this.occupancyRepo.save(entity);
    return saved.toDomain();
  }

  async deleteOccupancy(id: string, deletedBy: string): Promise<void> {
    await this.occupancyRepo.update(id, {
      deletedAt: new Date(),
      updatedBy: deletedBy,
      updatedAt: new Date()
    });
  }
}
