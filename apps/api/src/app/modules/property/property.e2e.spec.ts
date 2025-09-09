import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../../app.module';

describe('PropertyController (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();

    // Apply the same configuration as in main.ts
    app.enableCors({
      origin: ['http://localhost:4200', 'http://localhost:5173'],
      credentials: true,
    });

    const globalPrefix = 'api/v1';
    app.setGlobalPrefix(globalPrefix);

    app.useGlobalPipes(new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }));

    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  describe('/api/v1/health (GET)', () => {
    it('should return health status', () => {
      return request(app.getHttpServer())
        .get('/api/v1/health')
        .expect(200)
        .expect({ status: 'ok' });
    });
  });

  describe('/api/v1/buildings (GET)', () => {
    it('should return list of buildings', () => {
      return request(app.getHttpServer())
        .get('/api/v1/buildings')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
          expect(res.body.length).toBeGreaterThan(0);

          // Verify structure of first building
          const building = res.body[0];
          expect(building).toHaveProperty('id');
          expect(building).toHaveProperty('consortiumId');
          expect(building).toHaveProperty('name');
          expect(building).toHaveProperty('address');
          expect(building).toHaveProperty('createdAt');
          expect(building).toHaveProperty('updatedAt');
          expect(building).toHaveProperty('createdBy');
          expect(building).toHaveProperty('updatedBy');
        });
    });
  });

  describe('/api/v1/buildings (POST)', () => {
    it('should create a new building', () => {
      const createBuildingDto = {
        consortiumId: '550e8400-e29b-41d4-a716-446655440000',
        name: 'Test Building',
        address: 'Test Address 123'
      };

      return request(app.getHttpServer())
        .post('/api/v1/buildings')
        .send(createBuildingDto)
        .expect(201)
        .expect((res) => {
          expect(res.body).toHaveProperty('id');
          expect(res.body.consortiumId).toBe(createBuildingDto.consortiumId);
          expect(res.body.name).toBe(createBuildingDto.name);
          expect(res.body.address).toBe(createBuildingDto.address);
          expect(res.body).toHaveProperty('createdAt');
          expect(res.body).toHaveProperty('updatedAt');
          expect(res.body.createdBy).toBe('system');
          expect(res.body.updatedBy).toBe('system');
        });
    });

    it('should validate required fields', () => {
      return request(app.getHttpServer())
        .post('/api/v1/buildings')
        .send({})
        .expect(400)
        .expect((res) => {
          expect(res.body.message).toContain('consortiumId must be a UUID');
          expect(res.body.message).toContain('name should not be empty');
          expect(res.body.message).toContain('address should not be empty');
        });
    });

    it('should validate UUID format for consortiumId', () => {
      const invalidDto = {
        consortiumId: 'invalid-uuid',
        name: 'Test Building',
        address: 'Test Address 123'
      };

      return request(app.getHttpServer())
        .post('/api/v1/buildings')
        .send(invalidDto)
        .expect(400)
        .expect((res) => {
          expect(res.body.message).toContain('consortiumId must be a UUID');
        });
    });

    it('should return error for non-existent consortium', () => {
      const invalidDto = {
        consortiumId: '123e4567-e89b-12d3-a456-426614174000', // Non-existent UUID
        name: 'Test Building',
        address: 'Test Address 123'
      };

      return request(app.getHttpServer())
        .post('/api/v1/buildings')
        .send(invalidDto)
        .expect(500); // Internal server error due to consortium not found
    });
  });
});
