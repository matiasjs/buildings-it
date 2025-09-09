import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../../app.module';

describe('UnitController (e2e)', () => {
  let app: INestApplication;
  let accessToken: string;
  let buildingId: string;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ transform: true }));
    await app.init();

    // Login to get access token
    const loginResponse = await request(app.getHttpServer())
      .post('/api/v1/auth/login')
      .send({
        email: 'admin@edificios.com',
        password: 'admin123',
      })
      .expect(201);

    accessToken = loginResponse.body.accessToken;

    // Get buildings to use for testing
    const buildingsResponse = await request(app.getHttpServer())
      .get('/api/v1/buildings')
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(200);

    buildingId = buildingsResponse.body[0].id;
  });

  afterAll(async () => {
    await app.close();
  });

  describe('/api/v1/units (POST)', () => {
    it('should create a new unit', () => {
      return request(app.getHttpServer())
        .post('/api/v1/units')
        .set('Authorization', `Bearer ${accessToken}`)
        .send({
          buildingId: buildingId,
          label: 'D-1',
          floor: 4,
          m2: 75.5,
          coefficient: 0.0387,
        })
        .expect(201)
        .expect((res) => {
          expect(res.body.id).toBeDefined();
          expect(res.body.buildingId).toBe(buildingId);
          expect(res.body.label).toBe('D-1');
          expect(res.body.floor).toBe(4);
          expect(res.body.m2).toBe(75.5);
          expect(res.body.coefficient).toBe(0.0387);
          expect(res.body.createdAt).toBeDefined();
          expect(res.body.updatedAt).toBeDefined();
        });
    });

    it('should fail without authentication', () => {
      return request(app.getHttpServer())
        .post('/api/v1/units')
        .send({
          buildingId: buildingId,
          label: 'E-1',
        })
        .expect(401);
    });

    it('should fail with invalid building id', () => {
      return request(app.getHttpServer())
        .post('/api/v1/units')
        .set('Authorization', `Bearer ${accessToken}`)
        .send({
          buildingId: 'non-existent-building-id',
          label: 'F-1',
        })
        .expect(404);
    });

    it('should fail with missing required fields', () => {
      return request(app.getHttpServer())
        .post('/api/v1/units')
        .set('Authorization', `Bearer ${accessToken}`)
        .send({
          // missing buildingId and label
          floor: 1,
        })
        .expect(400);
    });
  });

  describe('/api/v1/units (GET)', () => {
    it('should get units by building id', () => {
      return request(app.getHttpServer())
        .get(`/api/v1/units?buildingId=${buildingId}`)
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
          expect(res.body.length).toBeGreaterThan(0);
          res.body.forEach((unit: any) => {
            expect(unit.buildingId).toBe(buildingId);
            expect(unit.id).toBeDefined();
            expect(unit.label).toBeDefined();
          });
        });
    });

    it('should return empty array without buildingId', () => {
      return request(app.getHttpServer())
        .get('/api/v1/units')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
          expect(res.body.length).toBe(0);
        });
    });
  });

  describe('/api/v1/units/:id (GET)', () => {
    let unitId: string;

    beforeAll(async () => {
      const response = await request(app.getHttpServer())
        .post('/api/v1/units')
        .set('Authorization', `Bearer ${accessToken}`)
        .send({
          buildingId: buildingId,
          label: 'Get Test Unit',
          floor: 5,
          m2: 80.0,
          coefficient: 0.0410,
        });
      unitId = response.body.id;
    });

    it('should get a unit by id', () => {
      return request(app.getHttpServer())
        .get(`/api/v1/units/${unitId}`)
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200)
        .expect((res) => {
          expect(res.body.id).toBe(unitId);
          expect(res.body.label).toBe('Get Test Unit');
          expect(res.body.floor).toBe(5);
          expect(res.body.m2).toBe(80.0);
          expect(res.body.coefficient).toBe(0.041);
        });
    });

    it('should return 404 for non-existent unit', () => {
      return request(app.getHttpServer())
        .get('/api/v1/units/non-existent-id')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(404);
    });
  });

  describe('/api/v1/units/:id (PATCH)', () => {
    let unitId: string;

    beforeAll(async () => {
      const response = await request(app.getHttpServer())
        .post('/api/v1/units')
        .set('Authorization', `Bearer ${accessToken}`)
        .send({
          buildingId: buildingId,
          label: 'Update Test Unit',
          floor: 6,
        });
      unitId = response.body.id;
    });

    it('should update a unit', () => {
      return request(app.getHttpServer())
        .patch(`/api/v1/units/${unitId}`)
        .set('Authorization', `Bearer ${accessToken}`)
        .send({
          label: 'Updated Unit Label',
          floor: 7,
          m2: 90.0,
          coefficient: 0.0462,
        })
        .expect(200)
        .expect((res) => {
          expect(res.body.id).toBe(unitId);
          expect(res.body.label).toBe('Updated Unit Label');
          expect(res.body.floor).toBe(7);
          expect(res.body.m2).toBe(90.0);
          expect(res.body.coefficient).toBe(0.0462);
        });
    });
  });
});
