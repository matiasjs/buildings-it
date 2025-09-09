import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Building, Consortium, Unit, IPropertyRepository } from '@edificios/property/domain';
import { BuildingTypeOrmEntity } from '../entities/building.typeorm-entity';
import { ConsortiumTypeOrmEntity } from '../entities/consortium.typeorm-entity';
import { UnitTypeOrmEntity } from '../entities/unit.typeorm-entity';

@Injectable()
export class PropertyRepository implements IPropertyRepository {
  constructor(
    @InjectRepository(ConsortiumTypeOrmEntity)
    private readonly consortiumRepo: Repository<ConsortiumTypeOrmEntity>,
    @InjectRepository(BuildingTypeOrmEntity)
    private readonly buildingRepo: Repository<BuildingTypeOrmEntity>,
    @InjectRepository(UnitTypeOrmEntity)
    private readonly unitRepo: Repository<UnitTypeOrmEntity>
  ) {}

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
    return new Consortium(
      entity.id,
      entity.name,
      entity.createdAt,
      entity.updatedAt,
      entity.createdBy,
      entity.updatedBy
    );
  }

  private toTypeOrmConsortium(domain: Consortium): ConsortiumTypeOrmEntity {
    const entity = new ConsortiumTypeOrmEntity();
    entity.id = domain.id;
    entity.name = domain.name;
    entity.createdAt = domain.createdAt;
    entity.updatedAt = domain.updatedAt;
    entity.createdBy = domain.createdBy;
    entity.updatedBy = domain.updatedBy;
    return entity;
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
    return new Unit(
      entity.id,
      entity.buildingId,
      entity.label,
      entity.floor,
      entity.ownerId,
      entity.tenantId,
      entity.createdAt,
      entity.updatedAt,
      entity.createdBy,
      entity.updatedBy
    );
  }

  private toTypeOrmUnit(domain: Unit): UnitTypeOrmEntity {
    const entity = new UnitTypeOrmEntity();
    entity.id = domain.id;
    entity.buildingId = domain.buildingId;
    entity.label = domain.label;
    entity.floor = domain.floor;
    entity.ownerId = domain.ownerId;
    entity.tenantId = domain.tenantId;
    entity.createdAt = domain.createdAt;
    entity.updatedAt = domain.updatedAt;
    entity.createdBy = domain.createdBy;
    entity.updatedBy = domain.updatedBy;
    return entity;
  }
}
