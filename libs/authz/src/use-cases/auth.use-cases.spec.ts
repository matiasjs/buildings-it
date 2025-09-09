import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { LoginUseCase, RegisterUseCase, GetUserUseCase } from './auth.use-cases';
import { USER_REPOSITORY_TOKEN } from '../repositories/user.repository';
import { User, UserRole } from '../entities/user.entity';

// Mock bcrypt
jest.mock('bcrypt');
const mockedBcrypt = bcrypt as jest.Mocked<typeof bcrypt>;

describe('Auth Use Cases', () => {
  let loginUseCase: LoginUseCase;
  let registerUseCase: RegisterUseCase;
  let getUserUseCase: GetUserUseCase;
  let mockUserRepository: any;
  let mockJwtService: jest.Mocked<JwtService>;

  const mockUser = new User(
    '1',
    'test@test.com',
    'hashedPassword',
    UserRole.ADMIN,
    true,
    '2023-01-01T00:00:00.000Z',
    '2023-01-01T00:00:00.000Z',
    'system',
    'system'
  );

  beforeEach(async () => {
    mockUserRepository = {
      findByEmail: jest.fn(),
      findById: jest.fn(),
      create: jest.fn(),
      findAll: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };

    mockJwtService = {
      sign: jest.fn(),
      verify: jest.fn(),
      decode: jest.fn(),
      signAsync: jest.fn(),
      verifyAsync: jest.fn(),
    } as any;

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        LoginUseCase,
        RegisterUseCase,
        GetUserUseCase,
        {
          provide: USER_REPOSITORY_TOKEN,
          useValue: mockUserRepository,
        },
        {
          provide: JwtService,
          useValue: mockJwtService,
        },
      ],
    }).compile();

    loginUseCase = module.get<LoginUseCase>(LoginUseCase);
    registerUseCase = module.get<RegisterUseCase>(RegisterUseCase);
    getUserUseCase = module.get<GetUserUseCase>(GetUserUseCase);
  });

  describe('LoginUseCase', () => {
    it('should login successfully with valid credentials', async () => {
      const email = 'test@test.com';
      const password = 'password';
      const token = 'jwt-token';

      mockUserRepository.findByEmail.mockResolvedValue(mockUser);
      mockedBcrypt.compare.mockResolvedValue(true as never);
      mockJwtService.sign.mockReturnValue(token);

      const result = await loginUseCase.execute(email, password);

      expect(mockUserRepository.findByEmail).toHaveBeenCalledWith(email);
      expect(mockedBcrypt.compare).toHaveBeenCalledWith(password, mockUser.passwordHash);
      expect(mockJwtService.sign).toHaveBeenCalledWith({
        sub: mockUser.id,
        email: mockUser.email,
        role: mockUser.role,
      });
      expect(result).toEqual({
        accessToken: token,
        user: mockUser,
      });
    });

    it('should throw error for non-existent user', async () => {
      const email = 'nonexistent@test.com';
      const password = 'password';

      mockUserRepository.findByEmail.mockResolvedValue(null);

      await expect(loginUseCase.execute(email, password)).rejects.toThrow('Invalid credentials');
    });

    it('should throw error for inactive user', async () => {
      const email = 'test@test.com';
      const password = 'password';
      const inactiveUser = new User(
        '1',
        'test@test.com',
        'hashedPassword',
        UserRole.ADMIN,
        false, // inactive
        '2023-01-01T00:00:00.000Z',
        '2023-01-01T00:00:00.000Z',
        'system',
        'system'
      );

      mockUserRepository.findByEmail.mockResolvedValue(inactiveUser);

      await expect(loginUseCase.execute(email, password)).rejects.toThrow('User account is inactive');
    });

    it('should throw error for wrong password', async () => {
      const email = 'test@test.com';
      const password = 'wrongpassword';

      mockUserRepository.findByEmail.mockResolvedValue(mockUser);
      mockedBcrypt.compare.mockResolvedValue(false as never);

      await expect(loginUseCase.execute(email, password)).rejects.toThrow('Invalid credentials');
    });
  });

  describe('RegisterUseCase', () => {
    it('should register user successfully', async () => {
      const email = 'new@test.com';
      const password = 'password';
      const role = UserRole.OWNER;
      const createdBy = 'admin-id';
      const hashedPassword = 'hashedPassword';

      const newUser = new User(
        expect.any(String),
        email,
        hashedPassword,
        role,
        true,
        expect.any(String),
        expect.any(String),
        createdBy,
        createdBy
      );

      mockUserRepository.findByEmail.mockResolvedValue(null);
      mockedBcrypt.hash.mockResolvedValue(hashedPassword as never);
      mockUserRepository.create.mockResolvedValue(newUser);

      const result = await registerUseCase.execute(email, password, role, createdBy);

      expect(mockUserRepository.findByEmail).toHaveBeenCalledWith(email);
      expect(mockedBcrypt.hash).toHaveBeenCalledWith(password, 10);
      expect(mockUserRepository.create).toHaveBeenCalledWith(
        expect.objectContaining({
          email,
          passwordHash: hashedPassword,
          role,
          isActive: true,
          createdBy,
          updatedBy: createdBy,
        })
      );
      expect(result).toEqual(newUser);
    });

    it('should throw error if user already exists', async () => {
      const email = 'existing@test.com';
      const password = 'password';
      const role = UserRole.OWNER;
      const createdBy = 'admin-id';

      mockUserRepository.findByEmail.mockResolvedValue(mockUser);

      await expect(registerUseCase.execute(email, password, role, createdBy)).rejects.toThrow(
        'User with this email already exists'
      );
    });
  });

  describe('GetUserUseCase', () => {
    it('should get user by id successfully', async () => {
      const userId = '1';

      mockUserRepository.findById.mockResolvedValue(mockUser);

      const result = await getUserUseCase.execute(userId);

      expect(mockUserRepository.findById).toHaveBeenCalledWith(userId);
      expect(result).toEqual(mockUser);
    });

    it('should throw error if user not found', async () => {
      const userId = 'nonexistent';

      mockUserRepository.findById.mockResolvedValue(null);

      await expect(getUserUseCase.execute(userId)).rejects.toThrow('User not found');
    });
  });
});
