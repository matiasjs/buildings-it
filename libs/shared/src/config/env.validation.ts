import { Transform } from 'class-transformer';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class EnvironmentVariables {
  @IsOptional()
  @Transform(({ value }) => parseInt(value))
  @IsNumber()
  PORT?: number = 3000;

  @IsOptional()
  @IsString()
  DATABASE_URL?: string;

  @IsOptional()
  @IsString()
  DB_HOST?: string = 'localhost';

  @IsOptional()
  @Transform(({ value }) => parseInt(value))
  @IsNumber()
  DB_PORT?: number = 5432;

  @IsOptional()
  @IsString()
  DB_USERNAME?: string = 'postgres';

  @IsOptional()
  @IsString()
  DB_PASSWORD?: string = 'postgres';

  @IsOptional()
  @IsString()
  DB_NAME?: string = 'edificios';

  @IsString()
  JWT_SECRET: string;

  @IsOptional()
  @IsString()
  NODE_ENV?: string = 'development';
}
