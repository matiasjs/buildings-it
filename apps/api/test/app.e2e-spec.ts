import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app/app.module';

describe('Edificios API (e2e)', () => {
  let app: INestApplication;
  let authToken: string;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ transform: true }));
    await app.init();

    // Login to get auth token
    const loginResponse = await request(app.getHttpServer())
      .post('/api/v1/auth/login')
      .send({
        email: 'admin@edificios.com',
        password: 'admin123',
      })
      .expect(200);

    authToken = loginResponse.body.accessToken;
  });

  afterEach(async () => {
    await app.close();
  });

  describe('Health Check', () => {
    it('/api/v1/health (GET)', () => {
      return request(app.getHttpServer())
        .get('/api/v1/health')
        .expect(200)
        .expect({ status: 'ok' });
    });
  });

  describe('Authentication', () => {
    it('/api/v1/auth/login (POST)', () => {
      return request(app.getHttpServer())
        .post('/api/v1/auth/login')
        .send({
          email: 'admin@edificios.com',
          password: 'admin123',
        })
        .expect(200)
        .expect((res) => {
          expect(res.body.accessToken).toBeDefined();
          expect(res.body.user.email).toBe('admin@edificios.com');
          expect(res.body.user.role).toBe('ADMIN');
        });
    });

    it('/api/v1/auth/me (GET)', () => {
      return request(app.getHttpServer())
        .get('/api/v1/auth/me')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200)
        .expect((res) => {
          expect(res.body.email).toBe('admin@edificios.com');
          expect(res.body.role).toBe('ADMIN');
        });
    });
  });

  describe('Property Management', () => {
    it('/api/v1/buildings (GET)', () => {
      return request(app.getHttpServer())
        .get('/api/v1/buildings')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
          expect(res.body.length).toBeGreaterThan(0);
        });
    });

    it('/api/v1/consortiums (POST)', () => {
      return request(app.getHttpServer())
        .post('/api/v1/consortiums')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          name: 'Test Consortium',
          currency: 'ARS',
          cuit: '20-12345678-9',
          address: 'Test Address 123',
        })
        .expect(201)
        .expect((res) => {
          expect(res.body.name).toBe('Test Consortium');
          expect(res.body.currency).toBe('ARS');
        });
    });

    it('/api/v1/units (GET)', () => {
      return request(app.getHttpServer())
        .get('/api/v1/units')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200)
        .expect((res) => {
          expect(res.body.data).toBeDefined();
          expect(res.body.meta).toBeDefined();
          expect(Array.isArray(res.body.data)).toBe(true);
        });
    });
  });

  describe('People Management', () => {
    it('/api/v1/people/persons (GET)', () => {
      return request(app.getHttpServer())
        .get('/api/v1/people/persons')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200)
        .expect((res) => {
          expect(res.body.data).toBeDefined();
          expect(res.body.meta).toBeDefined();
          expect(Array.isArray(res.body.data)).toBe(true);
        });
    });

    it('/api/v1/people/persons (POST)', () => {
      return request(app.getHttpServer())
        .post('/api/v1/people/persons')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          firstName: 'Test',
          lastName: 'Person',
          email: 'test@example.com',
          phone: '+54911111111',
          type: 'OWNER',
        })
        .expect(201)
        .expect((res) => {
          expect(res.body.firstName).toBe('Test');
          expect(res.body.lastName).toBe('Person');
          expect(res.body.type).toBe('OWNER');
        });
    });
  });

  describe('Billing Management', () => {
    it('/api/v1/billing/monthly-fees (GET)', () => {
      return request(app.getHttpServer())
        .get('/api/v1/billing/monthly-fees')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200)
        .expect((res) => {
          expect(res.body.data).toBeDefined();
          expect(res.body.meta).toBeDefined();
          expect(Array.isArray(res.body.data)).toBe(true);
        });
    });

    it('/api/v1/billing/coupons (GET)', () => {
      return request(app.getHttpServer())
        .get('/api/v1/billing/coupons')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200)
        .expect((res) => {
          expect(res.body.data).toBeDefined();
          expect(res.body.meta).toBeDefined();
          expect(Array.isArray(res.body.data)).toBe(true);
        });
    });

    it('/api/v1/billing/reserve-fund-entries (GET)', () => {
      return request(app.getHttpServer())
        .get('/api/v1/billing/reserve-fund-entries')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200)
        .expect((res) => {
          expect(res.body.data).toBeDefined();
          expect(res.body.meta).toBeDefined();
          expect(Array.isArray(res.body.data)).toBe(true);
        });
    });
  });

  describe('Work Orders Management', () => {
    it('/api/v1/work-orders (GET)', () => {
      return request(app.getHttpServer())
        .get('/api/v1/work-orders')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200)
        .expect((res) => {
          expect(res.body.data).toBeDefined();
          expect(res.body.meta).toBeDefined();
          expect(Array.isArray(res.body.data)).toBe(true);
        });
    });

    it('/api/v1/work-orders (POST)', () => {
      return request(app.getHttpServer())
        .post('/api/v1/work-orders')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          consortiumId: 'consortium-mock-1',
          title: 'Test Work Order',
          description: 'Test description',
          priority: 'MEDIUM',
        })
        .expect(201)
        .expect((res) => {
          expect(res.body.title).toBe('Test Work Order');
          expect(res.body.priority).toBe('MEDIUM');
          expect(res.body.status).toBe('PENDING');
        });
    });
  });

  describe('Communications Management', () => {
    it('/api/v1/comms/notifications (GET)', () => {
      return request(app.getHttpServer())
        .get('/api/v1/comms/notifications')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200)
        .expect((res) => {
          expect(res.body.data).toBeDefined();
          expect(res.body.meta).toBeDefined();
          expect(Array.isArray(res.body.data)).toBe(true);
        });
    });

    it('/api/v1/comms/notifications (POST)', () => {
      return request(app.getHttpServer())
        .post('/api/v1/comms/notifications')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          title: 'Test Notification',
          message: 'Test message',
          audience: 'ALL',
        })
        .expect(201)
        .expect((res) => {
          expect(res.body.title).toBe('Test Notification');
          expect(res.body.audience).toBe('ALL');
          expect(res.body.status).toBe('DRAFT');
        });
    });
  });

  describe('User Management', () => {
    it('/api/v1/auth/users (GET)', () => {
      return request(app.getHttpServer())
        .get('/api/v1/auth/users')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200)
        .expect((res) => {
          expect(res.body.data).toBeDefined();
          expect(res.body.meta).toBeDefined();
          expect(Array.isArray(res.body.data)).toBe(true);
        });
    });
  });

  describe('Error Handling', () => {
    it('should return 401 for unauthorized requests', () => {
      return request(app.getHttpServer())
        .get('/api/v1/auth/users')
        .expect(401);
    });

    it('should return 400 for invalid login credentials', () => {
      return request(app.getHttpServer())
        .post('/api/v1/auth/login')
        .send({
          email: 'invalid@email.com',
          password: 'wrongpassword',
        })
        .expect(401);
    });
  });
});
