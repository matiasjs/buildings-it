import { Test, TestingModule } from '@nestjs/testing';
import { UserRole } from '../../../../../libs/authz/src/entities/user.entity';
import { JwtAuthGuard } from '../../../../../libs/authz/src/guards/jwt-auth.guard';
import { RolesGuard } from '../../../../../libs/authz/src/guards/roles.guard';
import {
  DeleteUserUseCase,
  GetUserUseCase,
  ListUsersUseCase,
  LoginUseCase,
  RegisterUseCase,
  UpdateUserUseCase,
} from '../../../../../libs/authz/src/use-cases/auth.use-cases';
import { AuthController } from '../modules/auth/auth.controller';

describe('AuthController', () => {
  let controller: AuthController;
  let loginUseCase: jest.Mocked<LoginUseCase>;
  let registerUseCase: jest.Mocked<RegisterUseCase>;
  let getUserUseCase: jest.Mocked<GetUserUseCase>;
  let listUsersUseCase: jest.Mocked<ListUsersUseCase>;
  let updateUserUseCase: jest.Mocked<UpdateUserUseCase>;
  let deleteUserUseCase: jest.Mocked<DeleteUserUseCase>;

  const mockUser = {
    id: '1',
    email: 'test@test.com',
    role: UserRole.ADMIN,
    isActive: true,
    createdAt: new Date('2023-01-01T00:00:00.000Z'),
    updatedAt: new Date('2023-01-01T00:00:00.000Z'),
    createdBy: 'system',
    updatedBy: 'system',
  };

  beforeEach(async () => {
    const mockLoginUseCase = {
      execute: jest.fn(),
    };

    const mockRegisterUseCase = {
      execute: jest.fn(),
    };

    const mockGetUserUseCase = {
      execute: jest.fn(),
    };

    const mockListUsersUseCase = {
      execute: jest.fn(),
    };

    const mockUpdateUserUseCase = {
      execute: jest.fn(),
    };

    const mockDeleteUserUseCase = {
      execute: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: LoginUseCase,
          useValue: mockLoginUseCase,
        },
        {
          provide: RegisterUseCase,
          useValue: mockRegisterUseCase,
        },
        {
          provide: GetUserUseCase,
          useValue: mockGetUserUseCase,
        },
        {
          provide: ListUsersUseCase,
          useValue: mockListUsersUseCase,
        },
        {
          provide: UpdateUserUseCase,
          useValue: mockUpdateUserUseCase,
        },
        {
          provide: DeleteUserUseCase,
          useValue: mockDeleteUserUseCase,
        },
      ],
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(RolesGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<AuthController>(AuthController);
    loginUseCase = module.get(LoginUseCase);
    registerUseCase = module.get(RegisterUseCase);
    getUserUseCase = module.get(GetUserUseCase);
    listUsersUseCase = module.get(ListUsersUseCase);
    updateUserUseCase = module.get(UpdateUserUseCase);
    deleteUserUseCase = module.get(DeleteUserUseCase);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('login', () => {
    it('should login successfully', async () => {
      const loginDto = { email: 'test@test.com', password: 'password' };
      const expectedResult = {
        accessToken: 'jwt-token',
        user: mockUser,
      };

      loginUseCase.execute.mockResolvedValue(expectedResult);

      const result = await controller.login(loginDto);

      expect(loginUseCase.execute).toHaveBeenCalledWith(loginDto.email, loginDto.password);
      expect(result).toEqual(expectedResult);
    });

    it('should throw error for invalid credentials', async () => {
      const loginDto = { email: 'test@test.com', password: 'wrong-password' };

      loginUseCase.execute.mockRejectedValue(new Error('Invalid credentials'));

      await expect(controller.login(loginDto)).rejects.toThrow('Invalid credentials');
    });
  });

  describe('register', () => {
    it('should register user successfully', async () => {
      const registerDto = {
        email: 'new@test.com',
        password: 'password',
        role: UserRole.OWNER,
      };

      const expectedResult = {
        ...mockUser,
        email: 'new@test.com',
        role: UserRole.OWNER,
      };

      registerUseCase.execute.mockResolvedValue(expectedResult);

      const result = await controller.register(registerDto, { user: mockUser });

      expect(registerUseCase.execute).toHaveBeenCalledWith(
        registerDto.email,
        registerDto.password,
        registerDto.role,
        mockUser.id
      );
      expect(result).toEqual(expectedResult);
    });
  });

  describe('getMe', () => {
    it('should return current user', async () => {
      getUserUseCase.execute.mockResolvedValue(mockUser);

      const result = await controller.getMe({ user: mockUser });

      expect(getUserUseCase.execute).toHaveBeenCalledWith(mockUser.id);
      expect(result).toEqual(mockUser);
    });
  });

  describe('getUsers', () => {
    it('should return paginated users', async () => {
      const expectedResult = {
        data: [mockUser],
        meta: {
          page: 1,
          pageSize: 20,
          total: 1,
          totalPages: 1,
        },
      };

      listUsersUseCase.execute.mockResolvedValue(expectedResult);

      const result = await controller.getUsers(1, 20, undefined, undefined);

      expect(listUsersUseCase.execute).toHaveBeenCalledWith(1, 20, {});
      expect(result).toEqual(expectedResult);
    });

    it('should return filtered users', async () => {
      const expectedResult = {
        data: [mockUser],
        meta: {
          page: 1,
          pageSize: 20,
          total: 1,
          totalPages: 1,
        },
      };

      listUsersUseCase.execute.mockResolvedValue(expectedResult);

      const result = await controller.getUsers(1, 20, UserRole.ADMIN, true);

      expect(listUsersUseCase.execute).toHaveBeenCalledWith(1, 20, {
        role: UserRole.ADMIN,
        isActive: true,
      });
      expect(result).toEqual(expectedResult);
    });
  });

  describe('getUser', () => {
    it('should return user by id', async () => {
      getUserUseCase.execute.mockResolvedValue(mockUser);

      const result = await controller.getUser('1');

      expect(getUserUseCase.execute).toHaveBeenCalledWith('1');
      expect(result).toEqual(mockUser);
    });
  });

  describe('updateUser', () => {
    it('should update user successfully', async () => {
      const updateDto = {
        email: 'updated@test.com',
        role: UserRole.OWNER,
        isActive: false,
      };

      const updatedUser = {
        ...mockUser,
        ...updateDto,
      };

      updateUserUseCase.execute.mockResolvedValue(updatedUser);

      const result = await controller.updateUser('1', updateDto, { user: mockUser });

      expect(updateUserUseCase.execute).toHaveBeenCalledWith('1', updateDto, mockUser.id);
      expect(result).toEqual(updatedUser);
    });
  });

  describe('deleteUser', () => {
    it('should delete user successfully', async () => {
      deleteUserUseCase.execute.mockResolvedValue(undefined);

      await controller.deleteUser('1', { user: mockUser });

      expect(deleteUserUseCase.execute).toHaveBeenCalledWith('1', mockUser.id);
    });
  });
});
