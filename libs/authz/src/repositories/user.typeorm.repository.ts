import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { UserEntity } from '../entities/user.typeorm.entity';
import { IUserRepository } from './user.repository';

@Injectable()
export class UserTypeOrmRepository implements IUserRepository {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) { }

  async create(user: User): Promise<User> {
    const userEntity = this.userRepository.create({
      id: user.id,
      email: user.email,
      passwordHash: user.passwordHash,
      role: user.role,
      isActive: user.isActive,
      createdBy: user.createdBy,
      updatedBy: user.updatedBy,
    });

    const savedEntity = await this.userRepository.save(userEntity);
    return this.toDomain(savedEntity);
  }

  async findById(id: string): Promise<User | null> {
    const userEntity = await this.userRepository.findOne({
      where: { id, deletedAt: IsNull() },
    });

    return userEntity ? this.toDomain(userEntity) : null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const userEntity = await this.userRepository.findOne({
      where: { email, deletedAt: IsNull() },
    });

    return userEntity ? this.toDomain(userEntity) : null;
  }

  async findAll(page: number = 1, pageSize: number = 20, filters?: any): Promise<{ users: User[]; total: number }> {
    const queryBuilder = this.userRepository.createQueryBuilder('user')
      .where('user.deletedAt IS NULL');

    if (filters?.role) {
      queryBuilder.andWhere('user.role = :role', { role: filters.role });
    }

    if (filters?.isActive !== undefined) {
      queryBuilder.andWhere('user.isActive = :isActive', { isActive: filters.isActive });
    }

    if (filters?.search) {
      queryBuilder.andWhere('user.email ILIKE :search', { search: `%${filters.search}%` });
    }

    const [userEntities, total] = await queryBuilder
      .orderBy('user.createdAt', 'DESC')
      .skip((page - 1) * pageSize)
      .take(pageSize)
      .getManyAndCount();

    const users = userEntities.map(entity => this.toDomain(entity));
    return { users, total };
  }

  async update(user: User): Promise<User> {
    await this.userRepository.update(
      { id: user.id },
      {
        email: user.email,
        passwordHash: user.passwordHash,
        role: user.role,
        isActive: user.isActive,
        updatedBy: user.updatedBy,
      }
    );

    const updatedEntity = await this.userRepository.findOne({
      where: { id: user.id },
    });

    if (!updatedEntity) {
      throw new Error('User not found after update');
    }

    return this.toDomain(updatedEntity);
  }

  async delete(id: string, deletedBy: string): Promise<void> {
    await this.userRepository.update(
      { id },
      {
        deletedAt: new Date(),
        updatedBy: deletedBy,
      }
    );
  }

  private toDomain(entity: UserEntity): User {
    return new User(
      entity.id,
      entity.email,
      entity.passwordHash,
      entity.role,
      entity.isActive,
      entity.createdAt,
      entity.updatedAt,
      entity.createdBy,
      entity.updatedBy
    );
  }
}
