import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../../app.module';

describe('ConsortiumController (e2e)', () => {
  let app: INestApplication;
  let accessToken: string;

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
  });

  afterAll(async () => {
    await app.close();
  });

  describe('/api/v1/consortiums (POST)', () => {
    it('should create a new consortium', () => {
      return request(app.getHttpServer())
        .post('/api/v1/consortiums')
        .set('Authorization', `Bearer ${accessToken}`)
        .send({
          name: 'Test Consortium',
          cuit: '20-12345678-9',
          currency: 'ARS',
          address: 'Test Address 123',
        })
        .expect(201)
        .expect((res) => {
          expect(res.body.id).toBeDefined();
          expect(res.body.name).toBe('Test Consortium');
          expect(res.body.cuit).toBe('20-12345678-9');
          expect(res.body.currency).toBe('ARS');
          expect(res.body.address).toBe('Test Address 123');
          expect(res.body.createdAt).toBeDefined();
          expect(res.body.updatedAt).toBeDefined();
        });
    });

    it('should fail without authentication', () => {
      return request(app.getHttpServer())
        .post('/api/v1/consortiums')
        .send({
          name: 'Test Consortium',
        })
        .expect(401);
    });

    it('should fail with invalid data', () => {
      return request(app.getHttpServer())
        .post('/api/v1/consortiums')
        .set('Authorization', `Bearer ${accessToken}`)
        .send({
          // missing name
          cuit: '20-12345678-9',
        })
        .expect(400);
    });
  });

  describe('/api/v1/consortiums/:id (GET)', () => {
    let consortiumId: string;

    beforeAll(async () => {
      const response = await request(app.getHttpServer())
        .post('/api/v1/consortiums')
        .set('Authorization', `Bearer ${accessToken}`)
        .send({
          name: 'Get Test Consortium',
          currency: 'USD',
        });
      consortiumId = response.body.id;
    });

    it('should get a consortium by id', () => {
      return request(app.getHttpServer())
        .get(`/api/v1/consortiums/${consortiumId}`)
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200)
        .expect((res) => {
          expect(res.body.id).toBe(consortiumId);
          expect(res.body.name).toBe('Get Test Consortium');
          expect(res.body.currency).toBe('USD');
        });
    });

    it('should return 404 for non-existent consortium', () => {
      return request(app.getHttpServer())
        .get('/api/v1/consortiums/non-existent-id')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(404);
    });
  });

  describe('/api/v1/consortiums/:id (PATCH)', () => {
    let consortiumId: string;

    beforeAll(async () => {
      const response = await request(app.getHttpServer())
        .post('/api/v1/consortiums')
        .set('Authorization', `Bearer ${accessToken}`)
        .send({
          name: 'Update Test Consortium',
          currency: 'ARS',
        });
      consortiumId = response.body.id;
    });

    it('should update a consortium', () => {
      return request(app.getHttpServer())
        .patch(`/api/v1/consortiums/${consortiumId}`)
        .set('Authorization', `Bearer ${accessToken}`)
        .send({
          name: 'Updated Consortium Name',
          currency: 'USD',
          address: 'New Address 456',
        })
        .expect(200)
        .expect((res) => {
          expect(res.body.id).toBe(consortiumId);
          expect(res.body.name).toBe('Updated Consortium Name');
          expect(res.body.currency).toBe('USD');
          expect(res.body.address).toBe('New Address 456');
        });
    });
  });
});
