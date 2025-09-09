import {
  DeleteUserUseCase,
  GetUserUseCase,
  JwtAuthGuard,
  ListUsersUseCase,
  LoginDto,
  LoginResponseDto,
  LoginUseCase,
  PaginatedUsersDto,
  RegisterDto,
  RegisterUseCase,
  Roles,
  RolesGuard,
  UpdateUserDto,
  UpdateUserUseCase,
  UserResponseDto,
  UserRole
} from '@edificios/authz';
import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Request,
  UseGuards
} from '@nestjs/common';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly loginUseCase: LoginUseCase,
    private readonly registerUseCase: RegisterUseCase,
    private readonly getUserUseCase: GetUserUseCase,
    private readonly listUsersUseCase: ListUsersUseCase,
    private readonly updateUserUseCase: UpdateUserUseCase,
    private readonly deleteUserUseCase: DeleteUserUseCase
  ) { }

  @Post('login')
  async login(@Body() loginDto: LoginDto): Promise<LoginResponseDto> {
    return this.loginUseCase.execute(loginDto);
  }

  @Post('register')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  async register(@Body() registerDto: RegisterDto, @Request() req): Promise<UserResponseDto> {
    const createdBy = req.user.id;
    return this.registerUseCase.execute(registerDto, createdBy);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  async getMe(@Request() req): Promise<UserResponseDto> {
    return this.getUserUseCase.execute(req.user.id);
  }

  @Get('users')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  async getUsers(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('pageSize', new DefaultValuePipe(20), ParseIntPipe) pageSize: number
  ): Promise<PaginatedUsersDto> {
    return this.listUsersUseCase.execute(page, pageSize);
  }

  @Get('users/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  async getUser(@Param('id') id: string): Promise<UserResponseDto> {
    return this.getUserUseCase.execute(id);
  }

  @Patch('users/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  async updateUser(
    @Param('id') id: string,
    @Body() updateDto: UpdateUserDto,
    @Request() req
  ): Promise<UserResponseDto> {
    const updatedBy = req.user.id;
    return this.updateUserUseCase.execute(id, updateDto, updatedBy);
  }

  @Delete('users/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  async deleteUser(@Param('id') id: string, @Request() req: any): Promise<void> {
    return this.deleteUserUseCase.execute(id, req.user.id);
  }
}
