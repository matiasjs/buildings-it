import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';

import { AuthzModule, UserEntity } from '@edificios/authz';
import { BuildingEntity, ConsortiumEntity, UnitEntity } from '@edificios/property';
import { EnvironmentVariables } from '@edificios/shared';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HealthController } from './health.controller';
import { AuthController } from './modules/auth/auth.controller';
import { BillingModule } from './modules/billing/billing.module';
import { CommsModule } from './modules/comms/comms.module';
import { PeopleModule } from './modules/people/people.module';
import { PropertyModule } from './modules/property/property.module';
import { WorkOrdersModule } from './modules/work-orders/work-orders.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
      validate: async (config) => {
        const validatedConfig = plainToInstance(EnvironmentVariables, config);
        const errors = await validate(validatedConfig, { skipMissingProperties: false });
        if (errors.length > 0) {
          throw new Error(errors.toString());
        }
        return validatedConfig;
      },
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DB_HOST', 'localhost'),
        port: configService.get('DB_PORT', 5432),
        username: configService.get('DB_USERNAME', 'postgres'),
        password: configService.get('DB_PASSWORD', 'postgres'),
        database: configService.get('DB_NAME', 'edificios'),
        entities: [
          UserEntity,
          ConsortiumEntity,
          BuildingEntity,
          UnitEntity,
        ], // TypeORM entities
        synchronize: configService.get('NODE_ENV') !== 'production',
        logging: configService.get('NODE_ENV') === 'development',
      }),
      inject: [ConfigService],
    }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get('JWT_SECRET', 'devsecret'),
        signOptions: { expiresIn: '24h' },
      }),
      inject: [ConfigService],
      global: true,
    }),
    PropertyModule,
    PeopleModule,
    BillingModule,
    WorkOrdersModule,
    CommsModule,
    AuthzModule,
  ],
  controllers: [AppController, HealthController, AuthController],
  providers: [AppService],
})
export class AppModule { }
