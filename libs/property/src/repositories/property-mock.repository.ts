import { Injectable } from '@nestjs/common';
import { Building } from '../entities/building.entity';
import { Consortium, Currency } from '../entities/consortium.entity';
import { Unit } from '../entities/unit.entity';
import { IPropertyRepository } from './property.repository';

@Injectable()
export class PropertyMockRepository implements IPropertyRepository {
  private consortiums: Consortium[] = [
    Consortium.create(
      'Consorcio Central',
      'system',
      Currency.ARS,
      '20-12345678-9',
      'Av. Corrientes 1234, CABA'
    ),
    Consortium.create(
      'Consorcio Norte',
      'system',
      Currency.USD,
      '20-87654321-0',
      'Av. Santa Fe 5678, CABA'
    ),
  ];

  private buildings: Building[] = [];
  private units: Unit[] = [];

  constructor() {
    // Initialize with consortium IDs
    const consortium1Id = this.consortiums[0].id;
    const consortium2Id = this.consortiums[1].id;

    // Create buildings
    const building1 = Building.create(
      consortium1Id,
      'Edificio Central',
      'Av. Corrientes 1234, CABA',
      'system'
    );
    const building2 = Building.create(
      consortium2Id,
      'Torre Norte',
      'Av. Santa Fe 5678, CABA',
      'system'
    );

    this.buildings = [building1, building2];

    // Create units
    this.units = [
      Unit.create(building1.id, 'A-1', 'system', 1, 45.5, 0.0234),
      Unit.create(building1.id, 'A-2', 'system', 1, 52.0, 0.0267),
      Unit.create(building1.id, 'B-1', 'system', 2, 48.0, 0.0246),
      Unit.create(building1.id, 'B-2', 'system', 2, 55.5, 0.0285),
      Unit.create(building2.id, '1A', 'system', 1, 65.0, 0.0333),
      Unit.create(building2.id, '1B', 'system', 1, 70.0, 0.0359),
      Unit.create(building2.id, '2A', 'system', 2, 65.0, 0.0333),
    ];
  }

  // Consortium methods
  async findConsortiumById(id: string): Promise<Consortium | null> {
    return this.consortiums.find(c => c.id === id) || null;
  }

  async saveConsortium(consortium: Consortium): Promise<Consortium> {
    const index = this.consortiums.findIndex(c => c.id === consortium.id);
    if (index >= 0) {
      this.consortiums[index] = consortium;
    } else {
      this.consortiums.push(consortium);
    }
    return consortium;
  }

  // Building methods
  async listBuildings(): Promise<Building[]> {
    return [...this.buildings];
  }

  async findBuildingById(id: string): Promise<Building | null> {
    return this.buildings.find(b => b.id === id) || null;
  }

  async findBuildingsByConsortiumId(consortiumId: string): Promise<Building[]> {
    return this.buildings.filter(b => b.consortiumId === consortiumId);
  }

  async createBuilding(building: Building): Promise<Building> {
    this.buildings.push(building);
    return building;
  }

  async updateBuilding(building: Building): Promise<Building> {
    const index = this.buildings.findIndex(b => b.id === building.id);
    if (index >= 0) {
      this.buildings[index] = building;
    }
    return building;
  }

  // Unit methods
  async findUnitsByBuildingId(buildingId: string): Promise<Unit[]> {
    return this.units.filter(u => u.buildingId === buildingId);
  }

  async findUnitById(id: string): Promise<Unit | null> {
    return this.units.find(u => u.id === id) || null;
  }

  async createUnit(unit: Unit): Promise<Unit> {
    this.units.push(unit);
    return unit;
  }

  async updateUnit(unit: Unit): Promise<Unit> {
    const index = this.units.findIndex(u => u.id === unit.id);
    if (index >= 0) {
      this.units[index] = unit;
    }
    return unit;
  }
}
