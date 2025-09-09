import { IsDateString, IsEnum, IsNotEmpty, IsOptional, IsUUID } from 'class-validator';
import { OccupancyRole } from '../entities/unit-occupancy.entity';

export class CreateUnitOccupancyDto {
  @IsUUID()
  @IsNotEmpty()
  unitId!: string;

  @IsUUID()
  @IsNotEmpty()
  personId!: string;

  @IsEnum(OccupancyRole)
  role!: OccupancyRole;

  @IsDateString()
  startDate!: string;

  @IsDateString()
  @IsOptional()
  endDate?: string;
}

export class UpdateUnitOccupancyDto {
  @IsEnum(OccupancyRole)
  @IsOptional()
  role?: OccupancyRole;

  @IsDateString()
  @IsOptional()
  startDate?: string;

  @IsDateString()
  @IsOptional()
  endDate?: string;
}

export class UnitOccupancyResponseDto {
  id: string;
  unitId: string;
  personId: string;
  role: OccupancyRole;
  startDate: Date;
  endDate: Date | null;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  updatedBy: string;
  deletedAt: Date | null;

  constructor(
    id: string,
    unitId: string,
    personId: string,
    role: OccupancyRole,
    startDate: Date,
    endDate: Date | null,
    createdAt: Date,
    updatedAt: Date,
    createdBy: string,
    updatedBy: string,
    deletedAt: Date | null = null
  ) {
    this.id = id;
    this.unitId = unitId;
    this.personId = personId;
    this.role = role;
    this.startDate = startDate;
    this.endDate = endDate;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
    this.createdBy = createdBy;
    this.updatedBy = updatedBy;
    this.deletedAt = deletedAt;
  }

  static fromDomain(occupancy: any): UnitOccupancyResponseDto {
    return new UnitOccupancyResponseDto(
      occupancy.id,
      occupancy.unitId,
      occupancy.personId,
      occupancy.role,
      occupancy.startDate,
      occupancy.endDate,
      occupancy.createdAt,
      occupancy.updatedAt,
      occupancy.createdBy,
      occupancy.updatedBy,
      occupancy.deletedAt
    );
  }
}

export class PaginatedUnitOccupanciesDto {
  data: UnitOccupancyResponseDto[];
  meta: {
    page: number;
    pageSize: number;
    total: number;
  };

  constructor(data: UnitOccupancyResponseDto[], page: number, pageSize: number, total: number) {
    this.data = data;
    this.meta = { page, pageSize, total };
  }
}
