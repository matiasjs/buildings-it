import { apiService, ApiService } from './api.service';

// Mock fetch globally
global.fetch = jest.fn();

describe('ApiService', () => {
  let service: ApiService;

  beforeEach(() => {
    service = new ApiService();
    jest.clearAllMocks();
    // Clear localStorage
    Object.defineProperty(window, 'localStorage', {
      value: {
        getItem: jest.fn(),
        setItem: jest.fn(),
        removeItem: jest.fn(),
      },
      writable: true,
    });
  });

  describe('Authentication Headers', () => {
    it('should include Authorization header when token exists', async () => {
      const mockToken = 'test-token';
      (localStorage.getItem as jest.Mock).mockReturnValue(mockToken);
      
      (fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({ status: 'ok' }),
      });

      await service.getHealth();

      expect(fetch).toHaveBeenCalledWith(
        'http://localhost:3000/api/v1/health',
        expect.objectContaining({
          headers: expect.objectContaining({
            'Authorization': `Bearer ${mockToken}`,
          }),
        })
      );
    });

    it('should not include Authorization header when no token exists', async () => {
      (localStorage.getItem as jest.Mock).mockReturnValue(null);
      
      (fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({ status: 'ok' }),
      });

      await service.getHealth();

      expect(fetch).toHaveBeenCalledWith(
        'http://localhost:3000/api/v1/health',
        expect.objectContaining({
          headers: expect.not.objectContaining({
            'Authorization': expect.anything(),
          }),
        })
      );
    });
  });

  describe('Health Check', () => {
    it('should call health endpoint', async () => {
      const mockResponse = { status: 'ok' };
      (fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockResponse),
      });

      const result = await service.getHealth();

      expect(fetch).toHaveBeenCalledWith(
        'http://localhost:3000/api/v1/health',
        expect.any(Object)
      );
      expect(result).toEqual(mockResponse);
    });
  });

  describe('Authentication', () => {
    it('should login successfully', async () => {
      const mockCredentials = { email: 'test@test.com', password: 'password' };
      const mockResponse = {
        accessToken: 'token',
        user: { id: '1', email: 'test@test.com', role: 'ADMIN' },
      };

      (fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockResponse),
      });

      const result = await service.login(mockCredentials);

      expect(fetch).toHaveBeenCalledWith(
        'http://localhost:3000/api/v1/auth/login',
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify(mockCredentials),
        })
      );
      expect(result).toEqual(mockResponse);
    });

    it('should get current user', async () => {
      const mockUser = { id: '1', email: 'test@test.com', role: 'ADMIN' };
      (fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockUser),
      });

      const result = await service.getMe();

      expect(fetch).toHaveBeenCalledWith(
        'http://localhost:3000/api/v1/auth/me',
        expect.any(Object)
      );
      expect(result).toEqual(mockUser);
    });
  });

  describe('Users', () => {
    it('should get users with pagination', async () => {
      const mockResponse = {
        data: [{ id: '1', email: 'test@test.com', role: 'ADMIN' }],
        meta: { page: 1, pageSize: 20, total: 1 },
      };

      (fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockResponse),
      });

      const result = await service.getUsers(1, 20);

      expect(fetch).toHaveBeenCalledWith(
        'http://localhost:3000/api/v1/auth/users?page=1&pageSize=20',
        expect.any(Object)
      );
      expect(result).toEqual(mockResponse);
    });

    it('should create user', async () => {
      const mockUser = { email: 'new@test.com', password: 'password', role: 'OWNER' };
      const mockResponse = { id: '2', email: 'new@test.com', role: 'OWNER' };

      (fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockResponse),
      });

      const result = await service.createUser(mockUser);

      expect(fetch).toHaveBeenCalledWith(
        'http://localhost:3000/api/v1/auth/users',
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify(mockUser),
        })
      );
      expect(result).toEqual(mockResponse);
    });
  });

  describe('Consortiums', () => {
    it('should get consortiums with pagination', async () => {
      const mockResponse = {
        data: [{ id: '1', name: 'Test Consortium', currency: 'ARS' }],
        meta: { page: 1, pageSize: 20, total: 1 },
      };

      (fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockResponse),
      });

      const result = await service.getConsortiums();

      expect(fetch).toHaveBeenCalledWith(
        'http://localhost:3000/api/v1/consortiums?page=1&pageSize=20',
        expect.any(Object)
      );
      expect(result).toEqual(mockResponse);
    });

    it('should create consortium', async () => {
      const mockConsortium = { name: 'New Consortium', currency: 'ARS' };
      const mockResponse = { id: '2', name: 'New Consortium', currency: 'ARS' };

      (fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockResponse),
      });

      const result = await service.createConsortium(mockConsortium);

      expect(fetch).toHaveBeenCalledWith(
        'http://localhost:3000/api/v1/consortiums',
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify(mockConsortium),
        })
      );
      expect(result).toEqual(mockResponse);
    });
  });

  describe('Error Handling', () => {
    it('should throw error when response is not ok', async () => {
      (fetch as jest.Mock).mockResolvedValue({
        ok: false,
        status: 404,
      });

      await expect(service.getHealth()).rejects.toThrow('HTTP error! status: 404');
    });

    it('should throw error when fetch fails', async () => {
      (fetch as jest.Mock).mockRejectedValue(new Error('Network error'));

      await expect(service.getHealth()).rejects.toThrow('Network error');
    });
  });
});

describe('apiService singleton', () => {
  it('should export a singleton instance', () => {
    expect(apiService).toBeInstanceOf(ApiService);
  });
});
