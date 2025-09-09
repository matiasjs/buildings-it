import { IsString, IsNotEmpty, IsUUID } from 'class-validator';

export class CreateBuildingDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  address: string;

  @IsUUID()
  consortiumId: string;
}
