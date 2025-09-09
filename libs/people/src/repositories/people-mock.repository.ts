import { Injectable } from '@nestjs/common';
import { Person, PersonType } from '../entities/person.entity';
import { UnitOccupancy } from '../entities/unit-occupancy.entity';
import { IPeopleRepository, OccupancyFilters, PersonFilters } from './people.repository';

@Injectable()
export class PeopleMockRepository implements IPeopleRepository {
  private persons: Person[] = [];
  private occupancies: UnitOccupancy[] = [];

  constructor() {
    // Initialize with seed data
    this.persons = [
      Person.create('Juan', 'Pérez', PersonType.OWNER, 'system', 'juan.perez@email.com', '+54911234567'),
      Person.create('María', 'González', PersonType.TENANT, 'system', 'maria.gonzalez@email.com', '+54911234568'),
      Person.create('Carlos', 'Rodríguez', PersonType.PROVIDER, 'system', 'carlos.rodriguez@email.com', '+54911234569'),
      Person.create('Ana', 'López', PersonType.EMPLOYEE, 'system', 'ana.lopez@email.com', '+54911234570'),
      Person.create('Luis', 'Martínez', PersonType.OWNER, 'system', 'luis.martinez@email.com', '+54911234571'),
    ];

    // Create some occupancies (will be populated after units are available)
    this.occupancies = [];
  }

  // Person methods
  async findPersonById(id: string): Promise<Person | null> {
    return this.persons.find(p => p.id === id && !p.isDeleted()) || null;
  }

  async findAllPersons(page: number, pageSize: number, filters?: PersonFilters): Promise<{ persons: Person[]; total: number }> {
    let filteredPersons = this.persons.filter(p => !p.isDeleted());

    if (filters?.type) {
      filteredPersons = filteredPersons.filter(p => p.type === filters.type);
    }

    if (filters?.email) {
      filteredPersons = filteredPersons.filter(p =>
        p.email && p.email.toLowerCase().includes(filters.email!.toLowerCase())
      );
    }

    if (filters?.q) {
      const query = filters.q.toLowerCase();
      filteredPersons = filteredPersons.filter(p =>
        p.firstName.toLowerCase().includes(query) ||
        p.lastName.toLowerCase().includes(query) ||
        (p.email && p.email.toLowerCase().includes(query))
      );
    }

    const total = filteredPersons.length;
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedPersons = filteredPersons.slice(startIndex, endIndex);

    return { persons: paginatedPersons, total };
  }

  async createPerson(person: Person): Promise<Person> {
    this.persons.push(person);
    return person;
  }

  async updatePerson(person: Person): Promise<Person> {
    const index = this.persons.findIndex(p => p.id === person.id);
    if (index >= 0) {
      this.persons[index] = person;
    }
    return person;
  }

  async deletePerson(id: string, deletedBy: string): Promise<void> {
    const index = this.persons.findIndex(p => p.id === id);
    if (index >= 0) {
      this.persons[index] = this.persons[index].softDelete(deletedBy);
    }
  }

  // UnitOccupancy methods
  async findOccupancyById(id: string): Promise<UnitOccupancy | null> {
    return this.occupancies.find(o => o.id === id && !o.isDeleted()) || null;
  }

  async findAllOccupancies(page: number, pageSize: number, filters?: OccupancyFilters): Promise<{ occupancies: UnitOccupancy[]; total: number }> {
    let filteredOccupancies = this.occupancies.filter(o => !o.isDeleted());

    if (filters?.unitId) {
      filteredOccupancies = filteredOccupancies.filter(o => o.unitId === filters.unitId);
    }

    if (filters?.personId) {
      filteredOccupancies = filteredOccupancies.filter(o => o.personId === filters.personId);
    }

    if (filters?.role) {
      filteredOccupancies = filteredOccupancies.filter(o => o.role === filters.role);
    }

    if (filters?.activeOnly) {
      filteredOccupancies = filteredOccupancies.filter(o => o.isActive());
    }

    const total = filteredOccupancies.length;
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedOccupancies = filteredOccupancies.slice(startIndex, endIndex);

    return { occupancies: paginatedOccupancies, total };
  }

  async findOccupanciesByUnitId(unitId: string): Promise<UnitOccupancy[]> {
    return this.occupancies.filter(o => o.unitId === unitId && !o.isDeleted());
  }

  async findOccupanciesByPersonId(personId: string): Promise<UnitOccupancy[]> {
    return this.occupancies.filter(o => o.personId === personId && !o.isDeleted());
  }

  async createOccupancy(occupancy: UnitOccupancy): Promise<UnitOccupancy> {
    this.occupancies.push(occupancy);
    return occupancy;
  }

  async updateOccupancy(occupancy: UnitOccupancy): Promise<UnitOccupancy> {
    const index = this.occupancies.findIndex(o => o.id === occupancy.id);
    if (index >= 0) {
      this.occupancies[index] = occupancy;
    }
    return occupancy;
  }

  async deleteOccupancy(id: string, deletedBy: string): Promise<void> {
    const index = this.occupancies.findIndex(o => o.id === id);
    if (index >= 0) {
      this.occupancies[index] = this.occupancies[index].softDelete(deletedBy);
    }
  }
}
