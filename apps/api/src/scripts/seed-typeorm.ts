import * as bcrypt from 'bcrypt';
import { DataSource } from 'typeorm';
import { UserEntity, UserRole } from '../../../../libs/authz/src/entities/user.typeorm.entity';
import { BuildingEntity } from '../../../../libs/property/src/entities/building.typeorm.entity';
import { ConsortiumEntity, Currency } from '../../../../libs/property/src/entities/consortium.typeorm.entity';
import { UnitEntity } from '../../../../libs/property/src/entities/unit.typeorm.entity';

const dataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'edificios',
  entities: [UserEntity, ConsortiumEntity, BuildingEntity, UnitEntity],
  synchronize: true,
  logging: true,
});

async function seed() {
  try {
    await dataSource.initialize();
    console.log('Database connected successfully');

    // Clear existing data
    await dataSource.getRepository(UnitEntity).delete({});
    await dataSource.getRepository(BuildingEntity).delete({});
    await dataSource.getRepository(ConsortiumEntity).delete({});
    await dataSource.getRepository(UserEntity).delete({});

    console.log('Existing data cleared');

    // Create users
    const userRepository = dataSource.getRepository(UserEntity);

    const adminUser = userRepository.create({
      email: 'admin@edificios.com',
      passwordHash: await bcrypt.hash('admin123', 10),
      role: UserRole.ADMIN,
      isActive: true,
      createdBy: 'system',
      updatedBy: 'system',
    });

    const ownerUser = userRepository.create({
      email: 'owner@edificios.com',
      passwordHash: await bcrypt.hash('owner123', 10),
      role: UserRole.OWNER,
      isActive: true,
      createdBy: 'system',
      updatedBy: 'system',
    });

    const tenantUser = userRepository.create({
      email: 'tenant@edificios.com',
      passwordHash: await bcrypt.hash('tenant123', 10),
      role: UserRole.TENANT,
      isActive: true,
      createdBy: 'system',
      updatedBy: 'system',
    });

    await userRepository.save([adminUser, ownerUser, tenantUser]);
    console.log('Users created successfully');

    // Create consortiums
    const consortiumRepository = dataSource.getRepository(ConsortiumEntity);

    const consortium1 = consortiumRepository.create({
      name: 'Consorcio Las Torres',
      cuit: '30-12345678-9',
      currency: Currency.ARS,
      address: 'Av. Corrientes 1234, CABA',
      createdBy: adminUser.id,
      updatedBy: adminUser.id,
    });

    const consortium2 = consortiumRepository.create({
      name: 'Consorcio Palermo Plaza',
      cuit: '30-87654321-0',
      currency: Currency.USD,
      address: 'Av. Santa Fe 5678, CABA',
      createdBy: adminUser.id,
      updatedBy: adminUser.id,
    });

    await consortiumRepository.save([consortium1, consortium2]);
    console.log('Consortiums created successfully');

    // Create buildings
    const buildingRepository = dataSource.getRepository(BuildingEntity);

    const building1 = buildingRepository.create({
      consortiumId: consortium1.id,
      name: 'Torre A',
      address: 'Av. Corrientes 1234, CABA',
      createdBy: adminUser.id,
      updatedBy: adminUser.id,
    });

    const building2 = buildingRepository.create({
      consortiumId: consortium1.id,
      name: 'Torre B',
      address: 'Av. Corrientes 1236, CABA',
      createdBy: adminUser.id,
      updatedBy: adminUser.id,
    });

    const building3 = buildingRepository.create({
      consortiumId: consortium2.id,
      name: 'Edificio Principal',
      address: 'Av. Santa Fe 5678, CABA',
      createdBy: adminUser.id,
      updatedBy: adminUser.id,
    });

    await buildingRepository.save([building1, building2, building3]);
    console.log('Buildings created successfully');

    // Create units
    const unitRepository = dataSource.getRepository(UnitEntity);
    const units = [];

    // Units for building1 (Torre A)
    for (let floor = 1; floor <= 15; floor++) {
      for (let unit = 1; unit <= 4; unit++) {
        const unitLabel = `${floor}${unit.toString().padStart(2, '0')}`;
        units.push(unitRepository.create({
          buildingId: building1.id,
          label: unitLabel,
          floor: floor,
          m2: 85.5,
          coefficient: 0.025,
          createdBy: adminUser.id,
          updatedBy: adminUser.id,
        }));
      }
    }

    // Units for building2 (Torre B)
    for (let floor = 1; floor <= 12; floor++) {
      for (let unit = 1; unit <= 2; unit++) {
        const unitLabel = `${floor}${unit.toString().padStart(2, '0')}`;
        units.push(unitRepository.create({
          buildingId: building2.id,
          label: unitLabel,
          floor: floor,
          m2: 120.0,
          coefficient: 0.035,
          createdBy: adminUser.id,
          updatedBy: adminUser.id,
        }));
      }
    }

    // Units for building3 (Edificio Principal)
    for (let floor = 1; floor <= 20; floor++) {
      for (let unit = 1; unit <= 6; unit++) {
        const unitLabel = `${floor}${unit.toString().padStart(2, '0')}`;
        units.push(unitRepository.create({
          buildingId: building3.id,
          label: unitLabel,
          floor: floor,
          m2: 95.0,
          coefficient: 0.030,
          createdBy: adminUser.id,
          updatedBy: adminUser.id,
        }));
      }
    }

    await unitRepository.save(units);
    console.log(`${units.length} units created successfully`);

    console.log('Database seeding completed successfully!');
    console.log('Sample users created:');
    console.log('- admin@edificios.com / admin123 (ADMIN)');
    console.log('- owner@edificios.com / owner123 (OWNER)');
    console.log('- tenant@edificios.com / tenant123 (TENANT)');

  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await dataSource.destroy();
  }
}

seed();
