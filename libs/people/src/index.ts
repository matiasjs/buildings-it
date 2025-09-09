// Domain entities
export * from './entities/person.entity';
export * from './entities/unit-occupancy.entity';

// Application DTOs and Use Cases
export * from './dtos/person.dtos';
export * from './dtos/unit-occupancy.dtos';
export * from './use-cases/person.use-cases';
export * from './use-cases/unit-occupancy.use-cases';

// Infrastructure TypeORM entities and repository
export * from './entities/person.typeorm-entity';
export * from './entities/unit-occupancy.typeorm-entity';
export * from './repositories/people-mock.repository';
export * from './repositories/people.repository';
