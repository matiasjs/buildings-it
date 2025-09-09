import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Building } from '../entities/building.entity';
import { BuildingTypeOrmEntity } from '../entities/building.typeorm-entity';
import { Consortium } from '../entities/consortium.entity';
import { ConsortiumTypeOrmEntity } from '../entities/consortium.typeorm-entity';
import { Unit } from '../entities/unit.entity';
import { UnitTypeOrmEntity } from '../entities/unit.typeorm-entity';

export const PROPERTY_REPOSITORY_TOKEN = 'PROPERTY_REPOSITORY';

export interface IPropertyRepository {
  // Consortium methods
  findConsortiumById(id: string): Promise<Consortium | null>;
  saveConsortium(consortium: Consortium): Promise<Consortium>;

  // Building methods
  listBuildings(): Promise<Building[]>;
  findBuildingById(id: string): Promise<Building | null>;
  findBuildingsByConsortiumId(consortiumId: string): Promise<Building[]>;
  createBuilding(building: Building): Promise<Building>;
  updateBuilding(building: Building): Promise<Building>;

  // Unit methods
  findUnitsByBuildingId(buildingId: string): Promise<Unit[]>;
  findUnitById(id: string): Promise<Unit | null>;
  createUnit(unit: Unit): Promise<Unit>;
  updateUnit(unit: Unit): Promise<Unit>;
}

@Injectable()
export class PropertyRepository implements IPropertyRepository {
  constructor(
    @InjectRepository(ConsortiumTypeOrmEntity)
    private readonly consortiumRepo: Repository<ConsortiumTypeOrmEntity>,
    @InjectRepository(BuildingTypeOrmEntity)
    private readonly buildingRepo: Repository<BuildingTypeOrmEntity>,
    @InjectRepository(UnitTypeOrmEntity)
    private readonly unitRepo: Repository<UnitTypeOrmEntity>
  ) { }

  async findConsortiumById(id: string): Promise<Consortium | null> {
    const entity = await this.consortiumRepo.findOne({ where: { id } });
    return entity ? this.toDomainConsortium(entity) : null;
  }

  async saveConsortium(consortium: Consortium): Promise<Consortium> {
    const entity = this.toTypeOrmConsortium(consortium);
    const saved = await this.consortiumRepo.save(entity);
    return this.toDomainConsortium(saved);
  }

  async listBuildings(): Promise<Building[]> {
    const entities = await this.buildingRepo.find();
    return entities.map(entity => this.toDomainBuilding(entity));
  }

  async findBuildingById(id: string): Promise<Building | null> {
    const entity = await this.buildingRepo.findOne({ where: { id } });
    return entity ? this.toDomainBuilding(entity) : null;
  }

  async findBuildingsByConsortiumId(consortiumId: string): Promise<Building[]> {
    const entities = await this.buildingRepo.find({ where: { consortiumId } });
    return entities.map(entity => this.toDomainBuilding(entity));
  }

  async createBuilding(building: Building): Promise<Building> {
    const entity = this.toTypeOrmBuilding(building);
    const saved = await this.buildingRepo.save(entity);
    return this.toDomainBuilding(saved);
  }

  async updateBuilding(building: Building): Promise<Building> {
    const entity = this.toTypeOrmBuilding(building);
    const saved = await this.buildingRepo.save(entity);
    return this.toDomainBuilding(saved);
  }

  async findUnitsByBuildingId(buildingId: string): Promise<Unit[]> {
    const entities = await this.unitRepo.find({ where: { buildingId } });
    return entities.map(entity => this.toDomainUnit(entity));
  }

  async findUnitById(id: string): Promise<Unit | null> {
    const entity = await this.unitRepo.findOne({ where: { id } });
    return entity ? this.toDomainUnit(entity) : null;
  }

  async createUnit(unit: Unit): Promise<Unit> {
    const entity = this.toTypeOrmUnit(unit);
    const saved = await this.unitRepo.save(entity);
    return this.toDomainUnit(saved);
  }

  async updateUnit(unit: Unit): Promise<Unit> {
    const entity = this.toTypeOrmUnit(unit);
    const saved = await this.unitRepo.save(entity);
    return this.toDomainUnit(saved);
  }

  private toDomainConsortium(entity: ConsortiumTypeOrmEntity): Consortium {
    return entity.toDomain();
  }

  private toTypeOrmConsortium(domain: Consortium): ConsortiumTypeOrmEntity {
    return ConsortiumTypeOrmEntity.fromDomain(domain);
  }

  private toDomainBuilding(entity: BuildingTypeOrmEntity): Building {
    return new Building(
      entity.id,
      entity.consortiumId,
      entity.name,
      entity.address,
      entity.createdAt,
      entity.updatedAt,
      entity.createdBy,
      entity.updatedBy
    );
  }

  private toTypeOrmBuilding(domain: Building): BuildingTypeOrmEntity {
    const entity = new BuildingTypeOrmEntity();
    entity.id = domain.id;
    entity.consortiumId = domain.consortiumId;
    entity.name = domain.name;
    entity.address = domain.address;
    entity.createdAt = domain.createdAt;
    entity.updatedAt = domain.updatedAt;
    entity.createdBy = domain.createdBy;
    entity.updatedBy = domain.updatedBy;
    return entity;
  }

  private toDomainUnit(entity: UnitTypeOrmEntity): Unit {
    return entity.toDomain();
  }

  private toTypeOrmUnit(domain: Unit): UnitTypeOrmEntity {
    return UnitTypeOrmEntity.fromDomain(domain);
  }
}
