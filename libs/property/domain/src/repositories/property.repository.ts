import { Building } from '../entities/building.entity';
import { Consortium } from '../entities/consortium.entity';
import { Unit } from '../entities/unit.entity';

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
