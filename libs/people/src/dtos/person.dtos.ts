import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { PersonType } from '../entities/person.entity';

export class CreatePersonDto {
  @IsString()
  @IsNotEmpty()
  firstName!: string;

  @IsString()
  @IsNotEmpty()
  lastName!: string;

  @IsEmail()
  @IsOptional()
  email?: string;

  @IsString()
  @IsOptional()
  phone?: string;

  @IsEnum(PersonType)
  type!: PersonType;
}

export class UpdatePersonDto {
  @IsString()
  @IsOptional()
  firstName?: string;

  @IsString()
  @IsOptional()
  lastName?: string;

  @IsEmail()
  @IsOptional()
  email?: string;

  @IsString()
  @IsOptional()
  phone?: string;

  @IsEnum(PersonType)
  @IsOptional()
  type?: PersonType;
}

export class PersonResponseDto {
  id: string;
  firstName: string;
  lastName: string;
  email: string | null;
  phone: string | null;
  type: PersonType;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  updatedBy: string;
  deletedAt: Date | null;

  constructor(
    id: string,
    firstName: string,
    lastName: string,
    email: string | null,
    phone: string | null,
    type: PersonType,
    createdAt: Date,
    updatedAt: Date,
    createdBy: string,
    updatedBy: string,
    deletedAt: Date | null = null
  ) {
    this.id = id;
    this.firstName = firstName;
    this.lastName = lastName;
    this.email = email;
    this.phone = phone;
    this.type = type;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
    this.createdBy = createdBy;
    this.updatedBy = updatedBy;
    this.deletedAt = deletedAt;
  }

  static fromDomain(person: any): PersonResponseDto {
    return new PersonResponseDto(
      person.id,
      person.firstName,
      person.lastName,
      person.email,
      person.phone,
      person.type,
      person.createdAt,
      person.updatedAt,
      person.createdBy,
      person.updatedBy,
      person.deletedAt
    );
  }
}

export class PaginatedPersonsDto {
  data: PersonResponseDto[];
  meta: {
    page: number;
    pageSize: number;
    total: number;
  };

  constructor(data: PersonResponseDto[], page: number, pageSize: number, total: number) {
    this.data = data;
    this.meta = { page, pageSize, total };
  }
}
