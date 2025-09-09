import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';

// Entities
import { UserEntity } from './entities/user.typeorm.entity';

// Repositories
import { USER_REPOSITORY_TOKEN } from './repositories/user.repository';
import { UserTypeOrmRepository } from './repositories/user.typeorm.repository';

// Use Cases
import {
  DeleteUserUseCase,
  GetUserUseCase,
  ListUsersUseCase,
  LoginUseCase,
  RegisterUseCase,
  UpdateUserUseCase
} from './use-cases/auth.use-cases';

// Guards and Strategies
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { RolesGuard } from './guards/roles.guard';
import { JwtStrategy } from './strategies/jwt.strategy';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserEntity]),
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET', 'devsecret'),
        signOptions: { expiresIn: '24h' },
      }),
      inject: [ConfigService],
    }),
  ],
  providers: [
    // Use TypeORM repository
    {
      provide: USER_REPOSITORY_TOKEN,
      useClass: UserTypeOrmRepository,
    },

    // Use Cases
    LoginUseCase,
    RegisterUseCase,
    GetUserUseCase,
    ListUsersUseCase,
    UpdateUserUseCase,
    DeleteUserUseCase,

    // Auth
    JwtStrategy,
    JwtAuthGuard,
    RolesGuard,
  ],
  exports: [
    // Use Cases
    LoginUseCase,
    RegisterUseCase,
    GetUserUseCase,
    ListUsersUseCase,
    UpdateUserUseCase,
    DeleteUserUseCase,

    // Auth
    JwtAuthGuard,
    RolesGuard,
    USER_REPOSITORY_TOKEN,
  ],
})
export class AuthzModule { }
