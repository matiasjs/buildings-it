import { IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateUnitDto {
  @IsUUID()
  @IsNotEmpty()
  buildingId!: string;

  @IsString()
  @IsNotEmpty()
  label!: string; // ej. "A-1"

  @IsNumber()
  @IsOptional()
  floor?: number;

  @IsNumber()
  @IsOptional()
  m2?: number;

  @IsNumber()
  @IsOptional()
  coefficient?: number;
}

export class UpdateUnitDto {
  @IsString()
  @IsOptional()
  label?: string;

  @IsNumber()
  @IsOptional()
  floor?: number;

  @IsNumber()
  @IsOptional()
  m2?: number;

  @IsNumber()
  @IsOptional()
  coefficient?: number;
}

export class UnitResponseDto {
  id: string;
  buildingId: string;
  label: string;
  floor: number | null;
  m2: number | null;
  coefficient: number | null;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  updatedBy: string;

  constructor(
    id: string,
    buildingId: string,
    label: string,
    floor: number | null,
    m2: number | null,
    coefficient: number | null,
    createdAt: Date,
    updatedAt: Date,
    createdBy: string,
    updatedBy: string
  ) {
    this.id = id;
    this.buildingId = buildingId;
    this.label = label;
    this.floor = floor;
    this.m2 = m2;
    this.coefficient = coefficient;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
    this.createdBy = createdBy;
    this.updatedBy = updatedBy;
  }

  static fromDomain(unit: any): UnitResponseDto {
    return new UnitResponseDto(
      unit.id,
      unit.buildingId,
      unit.label,
      unit.floor,
      unit.m2,
      unit.coefficient,
      unit.createdAt,
      unit.updatedAt,
      unit.createdBy,
      unit.updatedBy
    );
  }
}

export class PaginatedUnitsDto {
  data: UnitResponseDto[];
  meta: {
    page: number;
    pageSize: number;
    total: number;
  };

  constructor(data: UnitResponseDto[], page: number, pageSize: number, total: number) {
    this.data = data;
    this.meta = { page, pageSize, total };
  }
}
