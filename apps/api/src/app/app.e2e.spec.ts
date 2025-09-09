import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from './app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication;
  let authToken: string;
  let userId: string;
  let consortiumId: string;
  let buildingId: string;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('Health Check', () => {
    it('/api/v1/health (GET)', () => {
      return request(app.getHttpServer())
        .get('/api/v1/health')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveProperty('status', 'ok');
          expect(res.body).toHaveProperty('timestamp');
          expect(res.body).toHaveProperty('uptime');
        });
    });
  });

  describe('Authentication Flow', () => {
    it('should register a new user', async () => {
      const registerDto = {
        email: 'test@e2e.com',
        password: 'password123',
        role: 'ADMIN',
      };

      const response = await request(app.getHttpServer())
        .post('/api/v1/auth/register')
        .send(registerDto)
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body).toHaveProperty('email', registerDto.email);
      expect(response.body).toHaveProperty('role', registerDto.role);
      expect(response.body).toHaveProperty('isActive', true);

      userId = response.body.id;
    });

    it('should login with valid credentials', async () => {
      const loginDto = {
        email: 'test@e2e.com',
        password: 'password123',
      };

      const response = await request(app.getHttpServer())
        .post('/api/v1/auth/login')
        .send(loginDto)
        .expect(200);

      expect(response.body).toHaveProperty('accessToken');
      expect(response.body).toHaveProperty('user');
      expect(response.body.user).toHaveProperty('email', loginDto.email);

      authToken = response.body.accessToken;
    });

    it('should reject login with invalid credentials', async () => {
      const loginDto = {
        email: 'test@e2e.com',
        password: 'wrongpassword',
      };

      await request(app.getHttpServer())
        .post('/api/v1/auth/login')
        .send(loginDto)
        .expect(401);
    });

    it('should get current user info', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/v1/auth/me')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body).toHaveProperty('id', userId);
      expect(response.body).toHaveProperty('email', 'test@e2e.com');
    });

    it('should reject unauthorized requests', async () => {
      await request(app.getHttpServer())
        .get('/api/v1/auth/me')
        .expect(401);
    });
  });

  describe('User Management', () => {
    it('should list users with pagination', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/v1/auth/users?page=1&pageSize=10')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body).toHaveProperty('data');
      expect(response.body).toHaveProperty('meta');
      expect(response.body.meta).toHaveProperty('page', 1);
      expect(response.body.meta).toHaveProperty('pageSize', 10);
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    it('should get user by id', async () => {
      const response = await request(app.getHttpServer())
        .get(`/api/v1/auth/users/${userId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body).toHaveProperty('id', userId);
      expect(response.body).toHaveProperty('email', 'test@e2e.com');
    });

    it('should update user', async () => {
      const updateDto = {
        email: 'updated@e2e.com',
        isActive: false,
      };

      const response = await request(app.getHttpServer())
        .patch(`/api/v1/auth/users/${userId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send(updateDto)
        .expect(200);

      expect(response.body).toHaveProperty('email', updateDto.email);
      expect(response.body).toHaveProperty('isActive', updateDto.isActive);
    });
  });

  describe('Property Management', () => {
    it('should create a consortium', async () => {
      const consortiumDto = {
        name: 'Test Consortium E2E',
        cuit: '20-12345678-9',
        currency: 'ARS',
        address: 'Test Address 123',
      };

      const response = await request(app.getHttpServer())
        .post('/api/v1/consortiums')
        .set('Authorization', `Bearer ${authToken}`)
        .send(consortiumDto)
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body).toHaveProperty('name', consortiumDto.name);
      expect(response.body).toHaveProperty('currency', consortiumDto.currency);

      consortiumId = response.body.id;
    });

    it('should get consortium by id', async () => {
      const response = await request(app.getHttpServer())
        .get(`/api/v1/consortiums/${consortiumId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body).toHaveProperty('id', consortiumId);
      expect(response.body).toHaveProperty('name', 'Test Consortium E2E');
    });

    it('should create a building', async () => {
      const buildingDto = {
        consortiumId,
        name: 'Test Building E2E',
        address: 'Building Address 456',
      };

      const response = await request(app.getHttpServer())
        .post('/api/v1/buildings')
        .set('Authorization', `Bearer ${authToken}`)
        .send(buildingDto)
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body).toHaveProperty('name', buildingDto.name);
      expect(response.body).toHaveProperty('consortiumId', consortiumId);

      buildingId = response.body.id;
    });

    it('should list buildings with pagination', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/v1/buildings?page=1&pageSize=10')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body).toHaveProperty('data');
      expect(response.body).toHaveProperty('meta');
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.data.length).toBeGreaterThan(0);
    });

    it('should create a unit', async () => {
      const unitDto = {
        buildingId,
        label: '1A',
        floor: 1,
        m2: 65.5,
        coefficient: 0.0325,
      };

      const response = await request(app.getHttpServer())
        .post('/api/v1/units')
        .set('Authorization', `Bearer ${authToken}`)
        .send(unitDto)
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body).toHaveProperty('label', unitDto.label);
      expect(response.body).toHaveProperty('buildingId', buildingId);
    });
  });

  describe('Error Handling', () => {
    it('should return 404 for non-existent resources', async () => {
      await request(app.getHttpServer())
        .get('/api/v1/auth/users/non-existent-id')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(404);
    });

    it('should return 400 for invalid data', async () => {
      const invalidDto = {
        email: 'invalid-email',
        password: '123', // too short
      };

      await request(app.getHttpServer())
        .post('/api/v1/auth/register')
        .send(invalidDto)
        .expect(400);
    });
  });
});
