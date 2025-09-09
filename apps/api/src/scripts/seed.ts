import { Building, Consortium, IPropertyRepository, PROPERTY_REPOSITORY_TOKEN } from '@edificios/property';
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app/app.module';

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const propertyRepository = app.get<IPropertyRepository>(PROPERTY_REPOSITORY_TOKEN);

  console.log('🌱 Starting seed...');

  try {
    // Create a test consortium
    const consortium = Consortium.create('Consorcio Las Flores', 'system');
    const savedConsortium = await propertyRepository.saveConsortium(consortium);
    console.log('✅ Created consortium:', savedConsortium.name);

    // Create test buildings
    const building1 = Building.create(
      savedConsortium.id,
      'Edificio Torre Norte',
      'Av. Corrientes 1234, CABA',
      'system'
    );

    const building2 = Building.create(
      savedConsortium.id,
      'Edificio Torre Sur',
      'Av. Corrientes 1240, CABA',
      'system'
    );

    const savedBuilding1 = await propertyRepository.createBuilding(building1);
    const savedBuilding2 = await propertyRepository.createBuilding(building2);

    console.log('✅ Created buildings:');
    console.log('  -', savedBuilding1.name);
    console.log('  -', savedBuilding2.name);

    console.log('🎉 Seed completed successfully!');
  } catch (error) {
    console.error('❌ Seed failed:', error);
  } finally {
    await app.close();
  }
}

seed();
