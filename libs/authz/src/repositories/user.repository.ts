import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole } from '../entities/user.entity';
import { UserTypeOrmEntity } from '../entities/user.typeorm-entity';

export const USER_REPOSITORY_TOKEN = 'USER_REPOSITORY';

export interface IUserRepository {
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  findAll(page: number, pageSize: number): Promise<{ users: User[]; total: number }>;
  create(user: User): Promise<User>;
  update(user: User): Promise<User>;
  delete(id: string, deletedBy: string): Promise<void>;
}

@Injectable()
export class UserRepository implements IUserRepository {
  constructor(
    @InjectRepository(UserTypeOrmEntity)
    private readonly userRepo: Repository<UserTypeOrmEntity>
  ) { }

  async findById(id: string): Promise<User | null> {
    const entity = await this.userRepo.findOne({ where: { id } });
    return entity ? entity.toDomain() : null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const entity = await this.userRepo.findOne({ where: { email } });
    return entity ? entity.toDomain() : null;
  }

  async findAll(page: number, pageSize: number): Promise<{ users: User[]; total: number }> {
    const [entities, total] = await this.userRepo.findAndCount({
      skip: (page - 1) * pageSize,
      take: pageSize,
      order: { createdAt: 'DESC' }
    });

    const users = entities.map(entity => entity.toDomain());
    return { users, total };
  }

  async create(user: User): Promise<User> {
    const entity = UserTypeOrmEntity.fromDomain(user);
    const saved = await this.userRepo.save(entity);
    return saved.toDomain();
  }

  async update(user: User): Promise<User> {
    const entity = UserTypeOrmEntity.fromDomain(user);
    const saved = await this.userRepo.save(entity);
    return saved.toDomain();
  }

  async delete(id: string, deletedBy: string): Promise<void> {
    await this.userRepo.delete(id);
  }
}

// Mock repository for testing without database
@Injectable()
export class UserMockRepository implements IUserRepository {
  private users: User[] = [
    User.create(
      'admin@edificios.com',
      '$2b$10$ycdO0O8j3d4NZ/T/3xh2MOG3cGGijZKHzTTMqo5UK1hyhx8zBEZcC', // password: admin123
      UserRole.ADMIN,
      'system'
    )
  ];

  async findById(id: string): Promise<User | null> {
    return this.users.find(u => u.id === id) || null;
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.users.find(u => u.email === email) || null;
  }

  async findAll(page: number, pageSize: number): Promise<{ users: User[]; total: number }> {
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    const users = this.users.slice(start, end);
    return { users, total: this.users.length };
  }

  async create(user: User): Promise<User> {
    this.users.push(user);
    return user;
  }

  async update(user: User): Promise<User> {
    const index = this.users.findIndex(u => u.id === user.id);
    if (index >= 0) {
      this.users[index] = user;
    }
    return user;
  }

  async delete(id: string, deletedBy: string): Promise<void> {
    const index = this.users.findIndex(u => u.id === id);
    if (index >= 0) {
      this.users.splice(index, 1);
    }
  }
}
