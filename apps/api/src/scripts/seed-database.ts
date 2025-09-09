import { NestFactory } from '@nestjs/core';
import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { AppModule } from '../app/app.module';
import { UserEntity, UserRole } from '../../../../libs/authz/src/entities/user.typeorm.entity';
import { ConsortiumEntity, Currency } from '../../../../libs/property/src/entities/consortium.typeorm.entity';
import { BuildingEntity } from '../../../../libs/property/src/entities/building.typeorm.entity';
import { UnitEntity } from '../../../../libs/property/src/entities/unit.typeorm.entity';

async function seed() {
  console.log('🌱 Starting database seeding...');

  const app = await NestFactory.createApplicationContext(AppModule);
  const dataSource = app.get(DataSource);

  try {
    // Create admin user
    const userRepository = dataSource.getRepository(UserEntity);
    const existingAdmin = await userRepository.findOne({
      where: { email: 'admin@edificios.com' }
    });

    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      const adminUser = userRepository.create({
        email: 'admin@edificios.com',
        passwordHash: hashedPassword,
        role: UserRole.ADMIN,
        isActive: true,
        createdBy: 'system',
        updatedBy: 'system',
      });
      await userRepository.save(adminUser);
      console.log('✅ Admin user created: admin@edificios.com / admin123');
    } else {
      console.log('ℹ️  Admin user already exists');
    }

    // Create sample consortium
    const consortiumRepository = dataSource.getRepository(ConsortiumEntity);
    const existingConsortium = await consortiumRepository.findOne({
      where: { name: 'Consorcio Demo' }
    });

    let consortium: ConsortiumEntity;
    if (!existingConsortium) {
      consortium = consortiumRepository.create({
        name: 'Consorcio Demo',
        cuit: '20-12345678-9',
        currency: Currency.ARS,
        address: 'Av. Corrientes 1234, CABA',
        createdBy: 'system',
        updatedBy: 'system',
      });
      consortium = await consortiumRepository.save(consortium);
      console.log('✅ Sample consortium created');
    } else {
      consortium = existingConsortium;
      console.log('ℹ️  Sample consortium already exists');
    }

    // Create sample building
    const buildingRepository = dataSource.getRepository(BuildingEntity);
    const existingBuilding = await buildingRepository.findOne({
      where: { name: 'Edificio Central' }
    });

    let building: BuildingEntity;
    if (!existingBuilding) {
      building = buildingRepository.create({
        consortiumId: consortium.id,
        name: 'Edificio Central',
        address: 'Av. Corrientes 1234, CABA',
        createdBy: 'system',
        updatedBy: 'system',
      });
      building = await buildingRepository.save(building);
      console.log('✅ Sample building created');
    } else {
      building = existingBuilding;
      console.log('ℹ️  Sample building already exists');
    }

    // Create sample units
    const unitRepository = dataSource.getRepository(UnitEntity);
    const existingUnits = await unitRepository.find({
      where: { buildingId: building.id }
    });

    if (existingUnits.length === 0) {
      const units = [
        { label: '1A', floor: 1, m2: 65.5, coefficient: 0.0325 },
        { label: '1B', floor: 1, m2: 58.0, coefficient: 0.0288 },
        { label: '2A', floor: 2, m2: 65.5, coefficient: 0.0325 },
        { label: '2B', floor: 2, m2: 58.0, coefficient: 0.0288 },
        { label: '3A', floor: 3, m2: 65.5, coefficient: 0.0325 },
        { label: '3B', floor: 3, m2: 58.0, coefficient: 0.0288 },
      ];

      for (const unitData of units) {
        const unit = unitRepository.create({
          buildingId: building.id,
          label: unitData.label,
          floor: unitData.floor,
          m2: unitData.m2,
          coefficient: unitData.coefficient,
          createdBy: 'system',
          updatedBy: 'system',
        });
        await unitRepository.save(unit);
      }
      console.log('✅ Sample units created');
    } else {
      console.log('ℹ️  Sample units already exist');
    }

    console.log('🎉 Database seeding completed successfully!');
    console.log('');
    console.log('📋 Summary:');
    console.log('   - Admin user: admin@edificios.com / admin123');
    console.log('   - Sample consortium: Consorcio Demo');
    console.log('   - Sample building: Edificio Central');
    console.log('   - Sample units: 1A, 1B, 2A, 2B, 3A, 3B');
    console.log('');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  } finally {
    await app.close();
  }
}

if (require.main === module) {
  seed().catch((error) => {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  });
}

export { seed };
