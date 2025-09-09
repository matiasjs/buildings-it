/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ([
/* 0 */,
/* 1 */
/***/ ((module) => {

module.exports = require("@nestjs/common");

/***/ }),
/* 2 */
/***/ ((module) => {

module.exports = require("@nestjs/core");

/***/ }),
/* 3 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AppModule = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const config_1 = __webpack_require__(5);
const jwt_1 = __webpack_require__(6);
const typeorm_1 = __webpack_require__(7);
const class_transformer_1 = __webpack_require__(8);
const class_validator_1 = __webpack_require__(9);
const authz_1 = __webpack_require__(10);
const property_1 = __webpack_require__(28);
const shared_1 = __webpack_require__(48);
const app_controller_1 = __webpack_require__(51);
const app_service_1 = __webpack_require__(52);
const health_controller_1 = __webpack_require__(53);
const auth_controller_1 = __webpack_require__(54);
const billing_module_1 = __webpack_require__(55);
const comms_module_1 = __webpack_require__(64);
const people_module_1 = __webpack_require__(71);
const property_module_1 = __webpack_require__(85);
const work_orders_module_1 = __webpack_require__(89);
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = tslib_1.__decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: ['.env.local', '.env'],
                validate: async (config) => {
                    const validatedConfig = (0, class_transformer_1.plainToInstance)(shared_1.EnvironmentVariables, config);
                    const errors = await (0, class_validator_1.validate)(validatedConfig, { skipMissingProperties: false });
                    if (errors.length > 0) {
                        throw new Error(errors.toString());
                    }
                    return validatedConfig;
                },
            }),
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [config_1.ConfigModule],
                useFactory: (configService) => ({
                    type: 'postgres',
                    host: configService.get('DB_HOST', 'localhost'),
                    port: configService.get('DB_PORT', 5432),
                    username: configService.get('DB_USERNAME', 'postgres'),
                    password: configService.get('DB_PASSWORD', 'postgres'),
                    database: configService.get('DB_NAME', 'edificios'),
                    entities: [
                        authz_1.UserEntity,
                        property_1.ConsortiumEntity,
                        property_1.BuildingEntity,
                        property_1.UnitEntity,
                    ], // TypeORM entities
                    synchronize: configService.get('NODE_ENV') !== 'production',
                    logging: configService.get('NODE_ENV') === 'development',
                }),
                inject: [config_1.ConfigService],
            }),
            jwt_1.JwtModule.registerAsync({
                imports: [config_1.ConfigModule],
                useFactory: (configService) => ({
                    secret: configService.get('JWT_SECRET', 'devsecret'),
                    signOptions: { expiresIn: '24h' },
                }),
                inject: [config_1.ConfigService],
                global: true,
            }),
            property_module_1.PropertyModule,
            people_module_1.PeopleModule,
            billing_module_1.BillingModule,
            work_orders_module_1.WorkOrdersModule,
            comms_module_1.CommsModule,
            authz_1.AuthzModule,
        ],
        controllers: [app_controller_1.AppController, health_controller_1.HealthController, auth_controller_1.AuthController],
        providers: [app_service_1.AppService],
    })
], AppModule);


/***/ }),
/* 4 */
/***/ ((module) => {

module.exports = require("tslib");

/***/ }),
/* 5 */
/***/ ((module) => {

module.exports = require("@nestjs/config");

/***/ }),
/* 6 */
/***/ ((module) => {

module.exports = require("@nestjs/jwt");

/***/ }),
/* 7 */
/***/ ((module) => {

module.exports = require("@nestjs/typeorm");

/***/ }),
/* 8 */
/***/ ((module) => {

module.exports = require("class-transformer");

/***/ }),
/* 9 */
/***/ ((module) => {

module.exports = require("class-validator");

/***/ }),
/* 10 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UserEntity = exports.UserRole = exports.User = void 0;
const tslib_1 = __webpack_require__(4);
// Module
tslib_1.__exportStar(__webpack_require__(11), exports);
// Entities
var user_entity_1 = __webpack_require__(16);
Object.defineProperty(exports, "User", ({ enumerable: true, get: function () { return user_entity_1.User; } }));
Object.defineProperty(exports, "UserRole", ({ enumerable: true, get: function () { return user_entity_1.UserRole; } }));
var user_typeorm_entity_1 = __webpack_require__(13);
Object.defineProperty(exports, "UserEntity", ({ enumerable: true, get: function () { return user_typeorm_entity_1.UserEntity; } }));
// DTOs
tslib_1.__exportStar(__webpack_require__(22), exports);
// Use Cases
tslib_1.__exportStar(__webpack_require__(20), exports);
// Repositories
tslib_1.__exportStar(__webpack_require__(15), exports);
// Guards and Strategies
tslib_1.__exportStar(__webpack_require__(23), exports);
tslib_1.__exportStar(__webpack_require__(24), exports);
tslib_1.__exportStar(__webpack_require__(25), exports);
// Decorators
tslib_1.__exportStar(__webpack_require__(27), exports);


/***/ }),
/* 11 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AuthzModule = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const config_1 = __webpack_require__(5);
const jwt_1 = __webpack_require__(6);
const passport_1 = __webpack_require__(12);
const typeorm_1 = __webpack_require__(7);
// Entities
const user_typeorm_entity_1 = __webpack_require__(13);
// Repositories
const user_repository_1 = __webpack_require__(15);
const user_typeorm_repository_1 = __webpack_require__(19);
// Use Cases
const auth_use_cases_1 = __webpack_require__(20);
// Guards and Strategies
const jwt_auth_guard_1 = __webpack_require__(23);
const roles_guard_1 = __webpack_require__(24);
const jwt_strategy_1 = __webpack_require__(25);
let AuthzModule = class AuthzModule {
};
exports.AuthzModule = AuthzModule;
exports.AuthzModule = AuthzModule = tslib_1.__decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([user_typeorm_entity_1.UserEntity]),
            passport_1.PassportModule,
            jwt_1.JwtModule.registerAsync({
                imports: [config_1.ConfigModule],
                useFactory: async (configService) => ({
                    secret: configService.get('JWT_SECRET', 'devsecret'),
                    signOptions: { expiresIn: '24h' },
                }),
                inject: [config_1.ConfigService],
            }),
        ],
        providers: [
            // Use TypeORM repository
            {
                provide: user_repository_1.USER_REPOSITORY_TOKEN,
                useClass: user_typeorm_repository_1.UserTypeOrmRepository,
            },
            // Use Cases
            auth_use_cases_1.LoginUseCase,
            auth_use_cases_1.RegisterUseCase,
            auth_use_cases_1.GetUserUseCase,
            auth_use_cases_1.ListUsersUseCase,
            auth_use_cases_1.UpdateUserUseCase,
            auth_use_cases_1.DeleteUserUseCase,
            // Auth
            jwt_strategy_1.JwtStrategy,
            jwt_auth_guard_1.JwtAuthGuard,
            roles_guard_1.RolesGuard,
        ],
        exports: [
            // Use Cases
            auth_use_cases_1.LoginUseCase,
            auth_use_cases_1.RegisterUseCase,
            auth_use_cases_1.GetUserUseCase,
            auth_use_cases_1.ListUsersUseCase,
            auth_use_cases_1.UpdateUserUseCase,
            auth_use_cases_1.DeleteUserUseCase,
            // Auth
            jwt_auth_guard_1.JwtAuthGuard,
            roles_guard_1.RolesGuard,
            user_repository_1.USER_REPOSITORY_TOKEN,
        ],
    })
], AuthzModule);


/***/ }),
/* 12 */
/***/ ((module) => {

module.exports = require("@nestjs/passport");

/***/ }),
/* 13 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UserEntity = exports.UserRole = void 0;
const tslib_1 = __webpack_require__(4);
const typeorm_1 = __webpack_require__(14);
var UserRole;
(function (UserRole) {
    UserRole["SUPERADMIN"] = "SUPERADMIN";
    UserRole["ADMIN"] = "ADMIN";
    UserRole["OWNER"] = "OWNER";
    UserRole["TENANT"] = "TENANT";
    UserRole["PROVIDER"] = "PROVIDER";
    UserRole["EMPLOYEE"] = "EMPLOYEE";
})(UserRole || (exports.UserRole = UserRole = {}));
let UserEntity = class UserEntity {
};
exports.UserEntity = UserEntity;
tslib_1.__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    tslib_1.__metadata("design:type", String)
], UserEntity.prototype, "id", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ unique: true }),
    tslib_1.__metadata("design:type", String)
], UserEntity.prototype, "email", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'password_hash', length: 60 }),
    tslib_1.__metadata("design:type", String)
], UserEntity.prototype, "passwordHash", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: UserRole,
        default: UserRole.OWNER,
    }),
    tslib_1.__metadata("design:type", String)
], UserEntity.prototype, "role", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'is_active', default: true }),
    tslib_1.__metadata("design:type", Boolean)
], UserEntity.prototype, "isActive", void 0);
tslib_1.__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    tslib_1.__metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], UserEntity.prototype, "createdAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    tslib_1.__metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], UserEntity.prototype, "updatedAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.DeleteDateColumn)({ name: 'deleted_at' }),
    tslib_1.__metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], UserEntity.prototype, "deletedAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'created_by' }),
    tslib_1.__metadata("design:type", String)
], UserEntity.prototype, "createdBy", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'updated_by' }),
    tslib_1.__metadata("design:type", String)
], UserEntity.prototype, "updatedBy", void 0);
exports.UserEntity = UserEntity = tslib_1.__decorate([
    (0, typeorm_1.Entity)('users')
], UserEntity);


/***/ }),
/* 14 */
/***/ ((module) => {

module.exports = require("typeorm");

/***/ }),
/* 15 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UserMockRepository = exports.UserRepository = exports.USER_REPOSITORY_TOKEN = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const typeorm_1 = __webpack_require__(7);
const typeorm_2 = __webpack_require__(14);
const user_entity_1 = __webpack_require__(16);
const user_typeorm_entity_1 = __webpack_require__(18);
exports.USER_REPOSITORY_TOKEN = 'USER_REPOSITORY';
let UserRepository = class UserRepository {
    constructor(userRepo) {
        this.userRepo = userRepo;
    }
    async findById(id) {
        const entity = await this.userRepo.findOne({ where: { id } });
        return entity ? entity.toDomain() : null;
    }
    async findByEmail(email) {
        const entity = await this.userRepo.findOne({ where: { email } });
        return entity ? entity.toDomain() : null;
    }
    async findAll(page, pageSize) {
        const [entities, total] = await this.userRepo.findAndCount({
            skip: (page - 1) * pageSize,
            take: pageSize,
            order: { createdAt: 'DESC' }
        });
        const users = entities.map(entity => entity.toDomain());
        return { users, total };
    }
    async create(user) {
        const entity = user_typeorm_entity_1.UserTypeOrmEntity.fromDomain(user);
        const saved = await this.userRepo.save(entity);
        return saved.toDomain();
    }
    async update(user) {
        const entity = user_typeorm_entity_1.UserTypeOrmEntity.fromDomain(user);
        const saved = await this.userRepo.save(entity);
        return saved.toDomain();
    }
    async delete(id, deletedBy) {
        await this.userRepo.delete(id);
    }
};
exports.UserRepository = UserRepository;
exports.UserRepository = UserRepository = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, typeorm_1.InjectRepository)(user_typeorm_entity_1.UserTypeOrmEntity)),
    tslib_1.__metadata("design:paramtypes", [typeof (_a = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _a : Object])
], UserRepository);
// Mock repository for testing without database
let UserMockRepository = class UserMockRepository {
    constructor() {
        this.users = [
            user_entity_1.User.create('admin@edificios.com', '$2b$10$ycdO0O8j3d4NZ/T/3xh2MOG3cGGijZKHzTTMqo5UK1hyhx8zBEZcC', // password: admin123
            user_entity_1.UserRole.ADMIN, 'system')
        ];
    }
    async findById(id) {
        return this.users.find(u => u.id === id) || null;
    }
    async findByEmail(email) {
        return this.users.find(u => u.email === email) || null;
    }
    async findAll(page, pageSize) {
        const start = (page - 1) * pageSize;
        const end = start + pageSize;
        const users = this.users.slice(start, end);
        return { users, total: this.users.length };
    }
    async create(user) {
        this.users.push(user);
        return user;
    }
    async update(user) {
        const index = this.users.findIndex(u => u.id === user.id);
        if (index >= 0) {
            this.users[index] = user;
        }
        return user;
    }
    async delete(id, deletedBy) {
        const index = this.users.findIndex(u => u.id === id);
        if (index >= 0) {
            this.users.splice(index, 1);
        }
    }
};
exports.UserMockRepository = UserMockRepository;
exports.UserMockRepository = UserMockRepository = tslib_1.__decorate([
    (0, common_1.Injectable)()
], UserMockRepository);


/***/ }),
/* 16 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.User = exports.UserRole = void 0;
const tslib_1 = __webpack_require__(4);
const crypto = tslib_1.__importStar(__webpack_require__(17));
var UserRole;
(function (UserRole) {
    UserRole["SUPERADMIN"] = "SUPERADMIN";
    UserRole["ADMIN"] = "ADMIN";
    UserRole["OWNER"] = "OWNER";
    UserRole["TENANT"] = "TENANT";
    UserRole["PROVIDER"] = "PROVIDER";
    UserRole["EMPLOYEE"] = "EMPLOYEE";
})(UserRole || (exports.UserRole = UserRole = {}));
class User {
    constructor(id, email, passwordHash, role, isActive, createdAt, updatedAt, createdBy, updatedBy) {
        this.id = id;
        this.email = email;
        this.passwordHash = passwordHash;
        this.role = role;
        this.isActive = isActive;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.createdBy = createdBy;
        this.updatedBy = updatedBy;
    }
    static create(email, passwordHash, role, createdBy) {
        const now = new Date();
        return new User(crypto.randomUUID(), email, passwordHash, role, true, // isActive default true
        now, now, createdBy, createdBy);
    }
    updatePassword(newPasswordHash, updatedBy) {
        return new User(this.id, this.email, newPasswordHash, this.role, this.isActive, this.createdAt, new Date(), this.createdBy, updatedBy);
    }
    updateRole(newRole, updatedBy) {
        return new User(this.id, this.email, this.passwordHash, newRole, this.isActive, this.createdAt, new Date(), this.createdBy, updatedBy);
    }
    activate(updatedBy) {
        return new User(this.id, this.email, this.passwordHash, this.role, true, this.createdAt, new Date(), this.createdBy, updatedBy);
    }
    deactivate(updatedBy) {
        return new User(this.id, this.email, this.passwordHash, this.role, false, this.createdAt, new Date(), this.createdBy, updatedBy);
    }
    // Business rules
    canManageUsers() {
        return this.role === UserRole.SUPERADMIN || this.role === UserRole.ADMIN;
    }
    canAccessProperty() {
        return this.isActive && [
            UserRole.SUPERADMIN,
            UserRole.ADMIN,
            UserRole.OWNER,
            UserRole.TENANT
        ].includes(this.role);
    }
    canManageWorkOrders() {
        return this.isActive && [
            UserRole.SUPERADMIN,
            UserRole.ADMIN,
            UserRole.PROVIDER,
            UserRole.EMPLOYEE
        ].includes(this.role);
    }
}
exports.User = User;


/***/ }),
/* 17 */
/***/ ((module) => {

module.exports = require("crypto");

/***/ }),
/* 18 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var UserTypeOrmEntity_1;
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UserTypeOrmEntity = void 0;
const tslib_1 = __webpack_require__(4);
const typeorm_1 = __webpack_require__(14);
const user_entity_1 = __webpack_require__(16);
let UserTypeOrmEntity = UserTypeOrmEntity_1 = class UserTypeOrmEntity {
    static fromDomain(user) {
        const entity = new UserTypeOrmEntity_1();
        entity.id = user.id;
        entity.email = user.email;
        entity.passwordHash = user.passwordHash;
        entity.role = user.role;
        entity.isActive = user.isActive;
        entity.createdAt = user.createdAt;
        entity.updatedAt = user.updatedAt;
        entity.createdBy = user.createdBy;
        entity.updatedBy = user.updatedBy;
        return entity;
    }
    toDomain() {
        return new user_entity_1.User(this.id, this.email, this.passwordHash, this.role, this.isActive, this.createdAt, this.updatedAt, this.createdBy, this.updatedBy);
    }
};
exports.UserTypeOrmEntity = UserTypeOrmEntity;
tslib_1.__decorate([
    (0, typeorm_1.PrimaryColumn)('uuid'),
    tslib_1.__metadata("design:type", String)
], UserTypeOrmEntity.prototype, "id", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ unique: true }),
    tslib_1.__metadata("design:type", String)
], UserTypeOrmEntity.prototype, "email", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'password_hash' }),
    tslib_1.__metadata("design:type", String)
], UserTypeOrmEntity.prototype, "passwordHash", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: user_entity_1.UserRole,
        default: user_entity_1.UserRole.TENANT
    }),
    tslib_1.__metadata("design:type", typeof (_a = typeof user_entity_1.UserRole !== "undefined" && user_entity_1.UserRole) === "function" ? _a : Object)
], UserTypeOrmEntity.prototype, "role", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'is_active', default: true }),
    tslib_1.__metadata("design:type", Boolean)
], UserTypeOrmEntity.prototype, "isActive", void 0);
tslib_1.__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    tslib_1.__metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], UserTypeOrmEntity.prototype, "createdAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    tslib_1.__metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], UserTypeOrmEntity.prototype, "updatedAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'created_by' }),
    tslib_1.__metadata("design:type", String)
], UserTypeOrmEntity.prototype, "createdBy", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'updated_by' }),
    tslib_1.__metadata("design:type", String)
], UserTypeOrmEntity.prototype, "updatedBy", void 0);
exports.UserTypeOrmEntity = UserTypeOrmEntity = UserTypeOrmEntity_1 = tslib_1.__decorate([
    (0, typeorm_1.Entity)('users')
], UserTypeOrmEntity);


/***/ }),
/* 19 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UserTypeOrmRepository = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const typeorm_1 = __webpack_require__(7);
const typeorm_2 = __webpack_require__(14);
const user_entity_1 = __webpack_require__(16);
const user_typeorm_entity_1 = __webpack_require__(13);
let UserTypeOrmRepository = class UserTypeOrmRepository {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async create(user) {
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
    async findById(id) {
        const userEntity = await this.userRepository.findOne({
            where: { id, deletedAt: (0, typeorm_2.IsNull)() },
        });
        return userEntity ? this.toDomain(userEntity) : null;
    }
    async findByEmail(email) {
        const userEntity = await this.userRepository.findOne({
            where: { email, deletedAt: (0, typeorm_2.IsNull)() },
        });
        return userEntity ? this.toDomain(userEntity) : null;
    }
    async findAll(page = 1, pageSize = 20, filters) {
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
    async update(user) {
        await this.userRepository.update({ id: user.id }, {
            email: user.email,
            passwordHash: user.passwordHash,
            role: user.role,
            isActive: user.isActive,
            updatedBy: user.updatedBy,
        });
        const updatedEntity = await this.userRepository.findOne({
            where: { id: user.id },
        });
        if (!updatedEntity) {
            throw new Error('User not found after update');
        }
        return this.toDomain(updatedEntity);
    }
    async delete(id, deletedBy) {
        await this.userRepository.update({ id }, {
            deletedAt: new Date(),
            updatedBy: deletedBy,
        });
    }
    toDomain(entity) {
        return new user_entity_1.User(entity.id, entity.email, entity.passwordHash, entity.role, entity.isActive, entity.createdAt, entity.updatedAt, entity.createdBy, entity.updatedBy);
    }
};
exports.UserTypeOrmRepository = UserTypeOrmRepository;
exports.UserTypeOrmRepository = UserTypeOrmRepository = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, typeorm_1.InjectRepository)(user_typeorm_entity_1.UserEntity)),
    tslib_1.__metadata("design:paramtypes", [typeof (_a = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _a : Object])
], UserTypeOrmRepository);


/***/ }),
/* 20 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b, _c, _d, _e, _f, _g;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DeleteUserUseCase = exports.UpdateUserUseCase = exports.ListUsersUseCase = exports.GetUserUseCase = exports.RegisterUseCase = exports.LoginUseCase = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const jwt_1 = __webpack_require__(6);
const bcrypt = tslib_1.__importStar(__webpack_require__(21));
const auth_dtos_1 = __webpack_require__(22);
const user_entity_1 = __webpack_require__(16);
const user_repository_1 = __webpack_require__(15);
let LoginUseCase = class LoginUseCase {
    constructor(userRepository, jwtService) {
        this.userRepository = userRepository;
        this.jwtService = jwtService;
    }
    async execute(loginDto) {
        const user = await this.userRepository.findByEmail(loginDto.email);
        if (!user || !user.isActive) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        const isPasswordValid = await bcrypt.compare(loginDto.password, user.passwordHash);
        if (!isPasswordValid) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        const payload = { sub: user.id, email: user.email, role: user.role };
        const accessToken = this.jwtService.sign(payload);
        return new auth_dtos_1.LoginResponseDto(accessToken, auth_dtos_1.UserResponseDto.fromDomain(user));
    }
};
exports.LoginUseCase = LoginUseCase;
exports.LoginUseCase = LoginUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(user_repository_1.USER_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_a = typeof user_repository_1.IUserRepository !== "undefined" && user_repository_1.IUserRepository) === "function" ? _a : Object, typeof (_b = typeof jwt_1.JwtService !== "undefined" && jwt_1.JwtService) === "function" ? _b : Object])
], LoginUseCase);
let RegisterUseCase = class RegisterUseCase {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async execute(registerDto, createdBy) {
        const existingUser = await this.userRepository.findByEmail(registerDto.email);
        if (existingUser) {
            throw new common_1.ConflictException('User with this email already exists');
        }
        const passwordHash = await bcrypt.hash(registerDto.password, 10);
        const user = user_entity_1.User.create(registerDto.email, passwordHash, registerDto.role, createdBy);
        const savedUser = await this.userRepository.create(user);
        return auth_dtos_1.UserResponseDto.fromDomain(savedUser);
    }
};
exports.RegisterUseCase = RegisterUseCase;
exports.RegisterUseCase = RegisterUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(user_repository_1.USER_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_c = typeof user_repository_1.IUserRepository !== "undefined" && user_repository_1.IUserRepository) === "function" ? _c : Object])
], RegisterUseCase);
let GetUserUseCase = class GetUserUseCase {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async execute(id) {
        const user = await this.userRepository.findById(id);
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        return auth_dtos_1.UserResponseDto.fromDomain(user);
    }
};
exports.GetUserUseCase = GetUserUseCase;
exports.GetUserUseCase = GetUserUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(user_repository_1.USER_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_d = typeof user_repository_1.IUserRepository !== "undefined" && user_repository_1.IUserRepository) === "function" ? _d : Object])
], GetUserUseCase);
let ListUsersUseCase = class ListUsersUseCase {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async execute(page = 1, pageSize = 20) {
        const { users, total } = await this.userRepository.findAll(page, pageSize);
        const userDtos = users.map(user => auth_dtos_1.UserResponseDto.fromDomain(user));
        return new auth_dtos_1.PaginatedUsersDto(userDtos, page, pageSize, total);
    }
};
exports.ListUsersUseCase = ListUsersUseCase;
exports.ListUsersUseCase = ListUsersUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(user_repository_1.USER_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_e = typeof user_repository_1.IUserRepository !== "undefined" && user_repository_1.IUserRepository) === "function" ? _e : Object])
], ListUsersUseCase);
let UpdateUserUseCase = class UpdateUserUseCase {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async execute(id, updateDto, updatedBy) {
        const user = await this.userRepository.findById(id);
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        let updatedUser = user;
        if (updateDto.email && updateDto.email !== user.email) {
            const existingUser = await this.userRepository.findByEmail(updateDto.email);
            if (existingUser) {
                throw new common_1.ConflictException('User with this email already exists');
            }
            // Note: Email update would require creating a new User instance
            // For simplicity, we'll skip this complex operation
        }
        if (updateDto.password) {
            const passwordHash = await bcrypt.hash(updateDto.password, 10);
            updatedUser = updatedUser.updatePassword(passwordHash, updatedBy);
        }
        if (updateDto.role) {
            updatedUser = updatedUser.updateRole(updateDto.role, updatedBy);
        }
        if (updateDto.isActive !== undefined) {
            updatedUser = updateDto.isActive
                ? updatedUser.activate(updatedBy)
                : updatedUser.deactivate(updatedBy);
        }
        const savedUser = await this.userRepository.update(updatedUser);
        return auth_dtos_1.UserResponseDto.fromDomain(savedUser);
    }
};
exports.UpdateUserUseCase = UpdateUserUseCase;
exports.UpdateUserUseCase = UpdateUserUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(user_repository_1.USER_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_f = typeof user_repository_1.IUserRepository !== "undefined" && user_repository_1.IUserRepository) === "function" ? _f : Object])
], UpdateUserUseCase);
let DeleteUserUseCase = class DeleteUserUseCase {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async execute(id, deletedBy) {
        const user = await this.userRepository.findById(id);
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        await this.userRepository.delete(id, deletedBy);
    }
};
exports.DeleteUserUseCase = DeleteUserUseCase;
exports.DeleteUserUseCase = DeleteUserUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(user_repository_1.USER_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_g = typeof user_repository_1.IUserRepository !== "undefined" && user_repository_1.IUserRepository) === "function" ? _g : Object])
], DeleteUserUseCase);


/***/ }),
/* 21 */
/***/ ((module) => {

module.exports = require("bcrypt");

/***/ }),
/* 22 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PaginatedUsersDto = exports.LoginResponseDto = exports.UserResponseDto = exports.UpdateUserDto = exports.RegisterDto = exports.LoginDto = void 0;
const tslib_1 = __webpack_require__(4);
const class_validator_1 = __webpack_require__(9);
const user_entity_1 = __webpack_require__(16);
class LoginDto {
}
exports.LoginDto = LoginDto;
tslib_1.__decorate([
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.IsNotEmpty)(),
    tslib_1.__metadata("design:type", String)
], LoginDto.prototype, "email", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MinLength)(6),
    tslib_1.__metadata("design:type", String)
], LoginDto.prototype, "password", void 0);
class RegisterDto {
}
exports.RegisterDto = RegisterDto;
tslib_1.__decorate([
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.IsNotEmpty)(),
    tslib_1.__metadata("design:type", String)
], RegisterDto.prototype, "email", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MinLength)(6),
    tslib_1.__metadata("design:type", String)
], RegisterDto.prototype, "password", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsEnum)(user_entity_1.UserRole),
    (0, class_validator_1.IsNotEmpty)(),
    tslib_1.__metadata("design:type", typeof (_a = typeof user_entity_1.UserRole !== "undefined" && user_entity_1.UserRole) === "function" ? _a : Object)
], RegisterDto.prototype, "role", void 0);
class UpdateUserDto {
}
exports.UpdateUserDto = UpdateUserDto;
tslib_1.__decorate([
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], UpdateUserDto.prototype, "email", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MinLength)(6),
    tslib_1.__metadata("design:type", String)
], UpdateUserDto.prototype, "password", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsEnum)(user_entity_1.UserRole),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", typeof (_b = typeof user_entity_1.UserRole !== "undefined" && user_entity_1.UserRole) === "function" ? _b : Object)
], UpdateUserDto.prototype, "role", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", Boolean)
], UpdateUserDto.prototype, "isActive", void 0);
class UserResponseDto {
    constructor(id, email, role, isActive, createdAt, updatedAt, createdBy, updatedBy) {
        this.id = id;
        this.email = email;
        this.role = role;
        this.isActive = isActive;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.createdBy = createdBy;
        this.updatedBy = updatedBy;
    }
    static fromDomain(user) {
        return new UserResponseDto(user.id, user.email, user.role, user.isActive, user.createdAt, user.updatedAt, user.createdBy, user.updatedBy);
    }
}
exports.UserResponseDto = UserResponseDto;
class LoginResponseDto {
    constructor(accessToken, user) {
        this.accessToken = accessToken;
        this.user = user;
    }
}
exports.LoginResponseDto = LoginResponseDto;
class PaginatedUsersDto {
    constructor(data, page, pageSize, total) {
        this.data = data;
        this.meta = { page, pageSize, total };
    }
}
exports.PaginatedUsersDto = PaginatedUsersDto;


/***/ }),
/* 23 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.JwtAuthGuard = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const passport_1 = __webpack_require__(12);
let JwtAuthGuard = class JwtAuthGuard extends (0, passport_1.AuthGuard)('jwt') {
};
exports.JwtAuthGuard = JwtAuthGuard;
exports.JwtAuthGuard = JwtAuthGuard = tslib_1.__decorate([
    (0, common_1.Injectable)()
], JwtAuthGuard);


/***/ }),
/* 24 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.RolesGuard = exports.ROLES_KEY = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const core_1 = __webpack_require__(2);
exports.ROLES_KEY = 'roles';
let RolesGuard = class RolesGuard {
    constructor(reflector) {
        this.reflector = reflector;
    }
    canActivate(context) {
        const requiredRoles = this.reflector.getAllAndOverride(exports.ROLES_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);
        if (!requiredRoles) {
            return true;
        }
        const { user } = context.switchToHttp().getRequest();
        return requiredRoles.some((role) => user?.role === role);
    }
};
exports.RolesGuard = RolesGuard;
exports.RolesGuard = RolesGuard = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__metadata("design:paramtypes", [typeof (_a = typeof core_1.Reflector !== "undefined" && core_1.Reflector) === "function" ? _a : Object])
], RolesGuard);


/***/ }),
/* 25 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.JwtStrategy = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const passport_1 = __webpack_require__(12);
const passport_jwt_1 = __webpack_require__(26);
const config_1 = __webpack_require__(5);
const user_repository_1 = __webpack_require__(15);
let JwtStrategy = class JwtStrategy extends (0, passport_1.PassportStrategy)(passport_jwt_1.Strategy) {
    constructor(configService, userRepository) {
        super({
            jwtFromRequest: passport_jwt_1.ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: configService.get('JWT_SECRET', 'devsecret'),
        });
        this.configService = configService;
        this.userRepository = userRepository;
    }
    async validate(payload) {
        const user = await this.userRepository.findById(payload.sub);
        if (!user || !user.isActive) {
            return null;
        }
        return user;
    }
};
exports.JwtStrategy = JwtStrategy;
exports.JwtStrategy = JwtStrategy = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(1, (0, common_1.Inject)(user_repository_1.USER_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_a = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _a : Object, typeof (_b = typeof user_repository_1.IUserRepository !== "undefined" && user_repository_1.IUserRepository) === "function" ? _b : Object])
], JwtStrategy);


/***/ }),
/* 26 */
/***/ ((module) => {

module.exports = require("passport-jwt");

/***/ }),
/* 27 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Roles = void 0;
const common_1 = __webpack_require__(1);
const roles_guard_1 = __webpack_require__(24);
const Roles = (...roles) => (0, common_1.SetMetadata)(roles_guard_1.ROLES_KEY, roles);
exports.Roles = Roles;


/***/ }),
/* 28 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UnitEntity = exports.ConsortiumEntity = exports.BuildingEntity = exports.Unit = exports.Currency = exports.Consortium = exports.Building = void 0;
const tslib_1 = __webpack_require__(4);
// Domain entities
var building_entity_1 = __webpack_require__(29);
Object.defineProperty(exports, "Building", ({ enumerable: true, get: function () { return building_entity_1.Building; } }));
var consortium_entity_1 = __webpack_require__(30);
Object.defineProperty(exports, "Consortium", ({ enumerable: true, get: function () { return consortium_entity_1.Consortium; } }));
Object.defineProperty(exports, "Currency", ({ enumerable: true, get: function () { return consortium_entity_1.Currency; } }));
var unit_entity_1 = __webpack_require__(31);
Object.defineProperty(exports, "Unit", ({ enumerable: true, get: function () { return unit_entity_1.Unit; } }));
// Application DTOs and Use Cases
tslib_1.__exportStar(__webpack_require__(32), exports);
tslib_1.__exportStar(__webpack_require__(33), exports);
tslib_1.__exportStar(__webpack_require__(34), exports);
tslib_1.__exportStar(__webpack_require__(35), exports);
tslib_1.__exportStar(__webpack_require__(36), exports);
tslib_1.__exportStar(__webpack_require__(41), exports);
tslib_1.__exportStar(__webpack_require__(42), exports);
tslib_1.__exportStar(__webpack_require__(43), exports);
// Infrastructure TypeORM entities and repository
var building_typeorm_entity_1 = __webpack_require__(44);
Object.defineProperty(exports, "BuildingEntity", ({ enumerable: true, get: function () { return building_typeorm_entity_1.BuildingEntity; } }));
var consortium_typeorm_entity_1 = __webpack_require__(45);
Object.defineProperty(exports, "ConsortiumEntity", ({ enumerable: true, get: function () { return consortium_typeorm_entity_1.ConsortiumEntity; } }));
var unit_typeorm_entity_1 = __webpack_require__(46);
Object.defineProperty(exports, "UnitEntity", ({ enumerable: true, get: function () { return unit_typeorm_entity_1.UnitEntity; } }));
tslib_1.__exportStar(__webpack_require__(47), exports);
tslib_1.__exportStar(__webpack_require__(37), exports);


/***/ }),
/* 29 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Building = void 0;
class Building {
    constructor(id, consortiumId, name, address, createdAt, updatedAt, createdBy, updatedBy) {
        this.id = id;
        this.consortiumId = consortiumId;
        this.name = name;
        this.address = address;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.createdBy = createdBy;
        this.updatedBy = updatedBy;
    }
    static create(consortiumId, name, address, createdBy) {
        const now = new Date();
        return new Building(crypto.randomUUID(), consortiumId, name, address, now, now, createdBy, createdBy);
    }
    update(name, address, updatedBy) {
        return new Building(this.id, this.consortiumId, name, address, this.createdAt, new Date(), this.createdBy, updatedBy);
    }
}
exports.Building = Building;


/***/ }),
/* 30 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Consortium = exports.Currency = void 0;
var Currency;
(function (Currency) {
    Currency["ARS"] = "ARS";
    Currency["USD"] = "USD";
})(Currency || (exports.Currency = Currency = {}));
class Consortium {
    constructor(id, name, cuit, currency, address, createdAt, updatedAt, createdBy, updatedBy) {
        this.id = id;
        this.name = name;
        this.cuit = cuit;
        this.currency = currency;
        this.address = address;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.createdBy = createdBy;
        this.updatedBy = updatedBy;
    }
    static create(name, createdBy, currency = Currency.ARS, cuit, address) {
        const now = new Date();
        return new Consortium(`consortium-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`, name, cuit || null, currency, address || null, now, now, createdBy, createdBy);
    }
    update(name, updatedBy, currency, cuit, address) {
        return new Consortium(this.id, name, cuit !== undefined ? cuit : this.cuit, currency || this.currency, address !== undefined ? address : this.address, this.createdAt, new Date(), this.createdBy, updatedBy);
    }
}
exports.Consortium = Consortium;


/***/ }),
/* 31 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Unit = void 0;
class Unit {
    constructor(id, buildingId, label, // ej. "A-1"
    floor, m2, coefficient, createdAt, updatedAt, createdBy, updatedBy) {
        this.id = id;
        this.buildingId = buildingId;
        this.label = label;
        this.floor = floor;
        this.m2 = m2;
        this.coefficient = coefficient;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.createdBy = createdBy;
        this.updatedBy = updatedBy;
    }
    static create(buildingId, label, createdBy, floor, m2, coefficient) {
        const now = new Date();
        return new Unit(`unit-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`, buildingId, label, floor || null, m2 || null, coefficient || null, now, now, createdBy, createdBy);
    }
    update(label, updatedBy, floor, m2, coefficient) {
        return new Unit(this.id, this.buildingId, label, floor !== undefined ? floor : this.floor, m2 !== undefined ? m2 : this.m2, coefficient !== undefined ? coefficient : this.coefficient, this.createdAt, new Date(), this.createdBy, updatedBy);
    }
}
exports.Unit = Unit;


/***/ }),
/* 32 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.BuildingResponseDto = void 0;
class BuildingResponseDto {
    constructor(id, consortiumId, name, address, createdAt, updatedAt, createdBy, updatedBy) {
        this.id = id;
        this.consortiumId = consortiumId;
        this.name = name;
        this.address = address;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.createdBy = createdBy;
        this.updatedBy = updatedBy;
    }
}
exports.BuildingResponseDto = BuildingResponseDto;


/***/ }),
/* 33 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PaginatedConsortiumsDto = exports.ConsortiumResponseDto = exports.UpdateConsortiumDto = exports.CreateConsortiumDto = void 0;
const tslib_1 = __webpack_require__(4);
const class_validator_1 = __webpack_require__(9);
const consortium_entity_1 = __webpack_require__(30);
class CreateConsortiumDto {
}
exports.CreateConsortiumDto = CreateConsortiumDto;
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    tslib_1.__metadata("design:type", String)
], CreateConsortiumDto.prototype, "name", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], CreateConsortiumDto.prototype, "cuit", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsEnum)(consortium_entity_1.Currency),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", typeof (_a = typeof consortium_entity_1.Currency !== "undefined" && consortium_entity_1.Currency) === "function" ? _a : Object)
], CreateConsortiumDto.prototype, "currency", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], CreateConsortiumDto.prototype, "address", void 0);
class UpdateConsortiumDto {
}
exports.UpdateConsortiumDto = UpdateConsortiumDto;
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], UpdateConsortiumDto.prototype, "name", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], UpdateConsortiumDto.prototype, "cuit", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsEnum)(consortium_entity_1.Currency),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", typeof (_b = typeof consortium_entity_1.Currency !== "undefined" && consortium_entity_1.Currency) === "function" ? _b : Object)
], UpdateConsortiumDto.prototype, "currency", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], UpdateConsortiumDto.prototype, "address", void 0);
class ConsortiumResponseDto {
    constructor(id, name, cuit, currency, address, createdAt, updatedAt, createdBy, updatedBy) {
        this.id = id;
        this.name = name;
        this.cuit = cuit;
        this.currency = currency;
        this.address = address;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.createdBy = createdBy;
        this.updatedBy = updatedBy;
    }
    static fromDomain(consortium) {
        return new ConsortiumResponseDto(consortium.id, consortium.name, consortium.cuit, consortium.currency, consortium.address, consortium.createdAt, consortium.updatedAt, consortium.createdBy, consortium.updatedBy);
    }
}
exports.ConsortiumResponseDto = ConsortiumResponseDto;
class PaginatedConsortiumsDto {
    constructor(data, page, pageSize, total) {
        this.data = data;
        this.meta = { page, pageSize, total };
    }
}
exports.PaginatedConsortiumsDto = PaginatedConsortiumsDto;


/***/ }),
/* 34 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateBuildingDto = void 0;
const tslib_1 = __webpack_require__(4);
const class_validator_1 = __webpack_require__(9);
class CreateBuildingDto {
}
exports.CreateBuildingDto = CreateBuildingDto;
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    tslib_1.__metadata("design:type", String)
], CreateBuildingDto.prototype, "name", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    tslib_1.__metadata("design:type", String)
], CreateBuildingDto.prototype, "address", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsUUID)(),
    tslib_1.__metadata("design:type", String)
], CreateBuildingDto.prototype, "consortiumId", void 0);


/***/ }),
/* 35 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PaginatedUnitsDto = exports.UnitResponseDto = exports.UpdateUnitDto = exports.CreateUnitDto = void 0;
const tslib_1 = __webpack_require__(4);
const class_validator_1 = __webpack_require__(9);
class CreateUnitDto {
}
exports.CreateUnitDto = CreateUnitDto;
tslib_1.__decorate([
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsNotEmpty)(),
    tslib_1.__metadata("design:type", String)
], CreateUnitDto.prototype, "buildingId", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    tslib_1.__metadata("design:type", String)
], CreateUnitDto.prototype, "label", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", Number)
], CreateUnitDto.prototype, "floor", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", Number)
], CreateUnitDto.prototype, "m2", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", Number)
], CreateUnitDto.prototype, "coefficient", void 0);
class UpdateUnitDto {
}
exports.UpdateUnitDto = UpdateUnitDto;
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], UpdateUnitDto.prototype, "label", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", Number)
], UpdateUnitDto.prototype, "floor", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", Number)
], UpdateUnitDto.prototype, "m2", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", Number)
], UpdateUnitDto.prototype, "coefficient", void 0);
class UnitResponseDto {
    constructor(id, buildingId, label, floor, m2, coefficient, createdAt, updatedAt, createdBy, updatedBy) {
        this.id = id;
        this.buildingId = buildingId;
        this.label = label;
        this.floor = floor;
        this.m2 = m2;
        this.coefficient = coefficient;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.createdBy = createdBy;
        this.updatedBy = updatedBy;
    }
    static fromDomain(unit) {
        return new UnitResponseDto(unit.id, unit.buildingId, unit.label, unit.floor, unit.m2, unit.coefficient, unit.createdAt, unit.updatedAt, unit.createdBy, unit.updatedBy);
    }
}
exports.UnitResponseDto = UnitResponseDto;
class PaginatedUnitsDto {
    constructor(data, page, pageSize, total) {
        this.data = data;
        this.meta = { page, pageSize, total };
    }
}
exports.PaginatedUnitsDto = PaginatedUnitsDto;


/***/ }),
/* 36 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UpdateConsortiumUseCase = exports.GetConsortiumUseCase = exports.CreateConsortiumUseCase = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const consortium_entity_1 = __webpack_require__(30);
const property_repository_1 = __webpack_require__(37);
const consortium_dtos_1 = __webpack_require__(33);
let CreateConsortiumUseCase = class CreateConsortiumUseCase {
    constructor(propertyRepository) {
        this.propertyRepository = propertyRepository;
    }
    async execute(dto, createdBy) {
        const consortium = consortium_entity_1.Consortium.create(dto.name, createdBy, dto.currency, dto.cuit, dto.address);
        const savedConsortium = await this.propertyRepository.saveConsortium(consortium);
        return consortium_dtos_1.ConsortiumResponseDto.fromDomain(savedConsortium);
    }
};
exports.CreateConsortiumUseCase = CreateConsortiumUseCase;
exports.CreateConsortiumUseCase = CreateConsortiumUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(property_repository_1.PROPERTY_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_a = typeof property_repository_1.IPropertyRepository !== "undefined" && property_repository_1.IPropertyRepository) === "function" ? _a : Object])
], CreateConsortiumUseCase);
let GetConsortiumUseCase = class GetConsortiumUseCase {
    constructor(propertyRepository) {
        this.propertyRepository = propertyRepository;
    }
    async execute(id) {
        const consortium = await this.propertyRepository.findConsortiumById(id);
        if (!consortium) {
            throw new common_1.NotFoundException('Consortium not found');
        }
        return consortium_dtos_1.ConsortiumResponseDto.fromDomain(consortium);
    }
};
exports.GetConsortiumUseCase = GetConsortiumUseCase;
exports.GetConsortiumUseCase = GetConsortiumUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(property_repository_1.PROPERTY_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_b = typeof property_repository_1.IPropertyRepository !== "undefined" && property_repository_1.IPropertyRepository) === "function" ? _b : Object])
], GetConsortiumUseCase);
let UpdateConsortiumUseCase = class UpdateConsortiumUseCase {
    constructor(propertyRepository) {
        this.propertyRepository = propertyRepository;
    }
    async execute(id, dto, updatedBy) {
        const consortium = await this.propertyRepository.findConsortiumById(id);
        if (!consortium) {
            throw new common_1.NotFoundException('Consortium not found');
        }
        const updatedConsortium = consortium.update(dto.name || consortium.name, updatedBy, dto.currency, dto.cuit, dto.address);
        const savedConsortium = await this.propertyRepository.saveConsortium(updatedConsortium);
        return consortium_dtos_1.ConsortiumResponseDto.fromDomain(savedConsortium);
    }
};
exports.UpdateConsortiumUseCase = UpdateConsortiumUseCase;
exports.UpdateConsortiumUseCase = UpdateConsortiumUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(property_repository_1.PROPERTY_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_c = typeof property_repository_1.IPropertyRepository !== "undefined" && property_repository_1.IPropertyRepository) === "function" ? _c : Object])
], UpdateConsortiumUseCase);


/***/ }),
/* 37 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PropertyRepository = exports.PROPERTY_REPOSITORY_TOKEN = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const typeorm_1 = __webpack_require__(7);
const typeorm_2 = __webpack_require__(14);
const building_entity_1 = __webpack_require__(29);
const building_typeorm_entity_1 = __webpack_require__(38);
const consortium_typeorm_entity_1 = __webpack_require__(39);
const unit_typeorm_entity_1 = __webpack_require__(40);
exports.PROPERTY_REPOSITORY_TOKEN = 'PROPERTY_REPOSITORY';
let PropertyRepository = class PropertyRepository {
    constructor(consortiumRepo, buildingRepo, unitRepo) {
        this.consortiumRepo = consortiumRepo;
        this.buildingRepo = buildingRepo;
        this.unitRepo = unitRepo;
    }
    async findConsortiumById(id) {
        const entity = await this.consortiumRepo.findOne({ where: { id } });
        return entity ? this.toDomainConsortium(entity) : null;
    }
    async saveConsortium(consortium) {
        const entity = this.toTypeOrmConsortium(consortium);
        const saved = await this.consortiumRepo.save(entity);
        return this.toDomainConsortium(saved);
    }
    async listBuildings() {
        const entities = await this.buildingRepo.find();
        return entities.map(entity => this.toDomainBuilding(entity));
    }
    async findBuildingById(id) {
        const entity = await this.buildingRepo.findOne({ where: { id } });
        return entity ? this.toDomainBuilding(entity) : null;
    }
    async findBuildingsByConsortiumId(consortiumId) {
        const entities = await this.buildingRepo.find({ where: { consortiumId } });
        return entities.map(entity => this.toDomainBuilding(entity));
    }
    async createBuilding(building) {
        const entity = this.toTypeOrmBuilding(building);
        const saved = await this.buildingRepo.save(entity);
        return this.toDomainBuilding(saved);
    }
    async updateBuilding(building) {
        const entity = this.toTypeOrmBuilding(building);
        const saved = await this.buildingRepo.save(entity);
        return this.toDomainBuilding(saved);
    }
    async findUnitsByBuildingId(buildingId) {
        const entities = await this.unitRepo.find({ where: { buildingId } });
        return entities.map(entity => this.toDomainUnit(entity));
    }
    async findUnitById(id) {
        const entity = await this.unitRepo.findOne({ where: { id } });
        return entity ? this.toDomainUnit(entity) : null;
    }
    async createUnit(unit) {
        const entity = this.toTypeOrmUnit(unit);
        const saved = await this.unitRepo.save(entity);
        return this.toDomainUnit(saved);
    }
    async updateUnit(unit) {
        const entity = this.toTypeOrmUnit(unit);
        const saved = await this.unitRepo.save(entity);
        return this.toDomainUnit(saved);
    }
    toDomainConsortium(entity) {
        return entity.toDomain();
    }
    toTypeOrmConsortium(domain) {
        return consortium_typeorm_entity_1.ConsortiumTypeOrmEntity.fromDomain(domain);
    }
    toDomainBuilding(entity) {
        return new building_entity_1.Building(entity.id, entity.consortiumId, entity.name, entity.address, entity.createdAt, entity.updatedAt, entity.createdBy, entity.updatedBy);
    }
    toTypeOrmBuilding(domain) {
        const entity = new building_typeorm_entity_1.BuildingTypeOrmEntity();
        entity.id = domain.id;
        entity.consortiumId = domain.consortiumId;
        entity.name = domain.name;
        entity.address = domain.address;
        entity.createdAt = domain.createdAt;
        entity.updatedAt = domain.updatedAt;
        entity.createdBy = domain.createdBy;
        entity.updatedBy = domain.updatedBy;
        return entity;
    }
    toDomainUnit(entity) {
        return entity.toDomain();
    }
    toTypeOrmUnit(domain) {
        return unit_typeorm_entity_1.UnitTypeOrmEntity.fromDomain(domain);
    }
};
exports.PropertyRepository = PropertyRepository;
exports.PropertyRepository = PropertyRepository = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, typeorm_1.InjectRepository)(consortium_typeorm_entity_1.ConsortiumTypeOrmEntity)),
    tslib_1.__param(1, (0, typeorm_1.InjectRepository)(building_typeorm_entity_1.BuildingTypeOrmEntity)),
    tslib_1.__param(2, (0, typeorm_1.InjectRepository)(unit_typeorm_entity_1.UnitTypeOrmEntity)),
    tslib_1.__metadata("design:paramtypes", [typeof (_a = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _a : Object, typeof (_b = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _b : Object, typeof (_c = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _c : Object])
], PropertyRepository);


/***/ }),
/* 38 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.BuildingTypeOrmEntity = void 0;
const tslib_1 = __webpack_require__(4);
const typeorm_1 = __webpack_require__(14);
const consortium_typeorm_entity_1 = __webpack_require__(39);
const unit_typeorm_entity_1 = __webpack_require__(40);
let BuildingTypeOrmEntity = class BuildingTypeOrmEntity {
};
exports.BuildingTypeOrmEntity = BuildingTypeOrmEntity;
tslib_1.__decorate([
    (0, typeorm_1.PrimaryColumn)('uuid'),
    tslib_1.__metadata("design:type", String)
], BuildingTypeOrmEntity.prototype, "id", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'consortium_id', type: 'uuid' }),
    tslib_1.__metadata("design:type", String)
], BuildingTypeOrmEntity.prototype, "consortiumId", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255 }),
    tslib_1.__metadata("design:type", String)
], BuildingTypeOrmEntity.prototype, "name", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    tslib_1.__metadata("design:type", String)
], BuildingTypeOrmEntity.prototype, "address", void 0);
tslib_1.__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    tslib_1.__metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], BuildingTypeOrmEntity.prototype, "createdAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    tslib_1.__metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], BuildingTypeOrmEntity.prototype, "updatedAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'created_by', type: 'varchar', length: 255 }),
    tslib_1.__metadata("design:type", String)
], BuildingTypeOrmEntity.prototype, "createdBy", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'updated_by', type: 'varchar', length: 255 }),
    tslib_1.__metadata("design:type", String)
], BuildingTypeOrmEntity.prototype, "updatedBy", void 0);
tslib_1.__decorate([
    (0, typeorm_1.ManyToOne)(() => consortium_typeorm_entity_1.ConsortiumTypeOrmEntity, consortium => consortium.buildings),
    (0, typeorm_1.JoinColumn)({ name: 'consortium_id' }),
    tslib_1.__metadata("design:type", typeof (_c = typeof consortium_typeorm_entity_1.ConsortiumTypeOrmEntity !== "undefined" && consortium_typeorm_entity_1.ConsortiumTypeOrmEntity) === "function" ? _c : Object)
], BuildingTypeOrmEntity.prototype, "consortium", void 0);
tslib_1.__decorate([
    (0, typeorm_1.OneToMany)(() => unit_typeorm_entity_1.UnitTypeOrmEntity, unit => unit.building),
    tslib_1.__metadata("design:type", Array)
], BuildingTypeOrmEntity.prototype, "units", void 0);
exports.BuildingTypeOrmEntity = BuildingTypeOrmEntity = tslib_1.__decorate([
    (0, typeorm_1.Entity)('buildings')
], BuildingTypeOrmEntity);


/***/ }),
/* 39 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var ConsortiumTypeOrmEntity_1;
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ConsortiumTypeOrmEntity = void 0;
const tslib_1 = __webpack_require__(4);
const typeorm_1 = __webpack_require__(14);
const building_typeorm_entity_1 = __webpack_require__(38);
const consortium_entity_1 = __webpack_require__(30);
let ConsortiumTypeOrmEntity = ConsortiumTypeOrmEntity_1 = class ConsortiumTypeOrmEntity {
    static fromDomain(consortium) {
        const entity = new ConsortiumTypeOrmEntity_1();
        entity.id = consortium.id;
        entity.name = consortium.name;
        entity.cuit = consortium.cuit;
        entity.currency = consortium.currency;
        entity.address = consortium.address;
        entity.createdAt = consortium.createdAt;
        entity.updatedAt = consortium.updatedAt;
        entity.createdBy = consortium.createdBy;
        entity.updatedBy = consortium.updatedBy;
        return entity;
    }
    toDomain() {
        return new consortium_entity_1.Consortium(this.id, this.name, this.cuit, this.currency, this.address, this.createdAt, this.updatedAt, this.createdBy, this.updatedBy);
    }
};
exports.ConsortiumTypeOrmEntity = ConsortiumTypeOrmEntity;
tslib_1.__decorate([
    (0, typeorm_1.PrimaryColumn)('uuid'),
    tslib_1.__metadata("design:type", String)
], ConsortiumTypeOrmEntity.prototype, "id", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255 }),
    tslib_1.__metadata("design:type", String)
], ConsortiumTypeOrmEntity.prototype, "name", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 20, nullable: true }),
    tslib_1.__metadata("design:type", String)
], ConsortiumTypeOrmEntity.prototype, "cuit", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: consortium_entity_1.Currency,
        default: consortium_entity_1.Currency.ARS
    }),
    tslib_1.__metadata("design:type", typeof (_a = typeof consortium_entity_1.Currency !== "undefined" && consortium_entity_1.Currency) === "function" ? _a : Object)
], ConsortiumTypeOrmEntity.prototype, "currency", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    tslib_1.__metadata("design:type", String)
], ConsortiumTypeOrmEntity.prototype, "address", void 0);
tslib_1.__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    tslib_1.__metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], ConsortiumTypeOrmEntity.prototype, "createdAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    tslib_1.__metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], ConsortiumTypeOrmEntity.prototype, "updatedAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'created_by', type: 'varchar', length: 255 }),
    tslib_1.__metadata("design:type", String)
], ConsortiumTypeOrmEntity.prototype, "createdBy", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'updated_by', type: 'varchar', length: 255 }),
    tslib_1.__metadata("design:type", String)
], ConsortiumTypeOrmEntity.prototype, "updatedBy", void 0);
tslib_1.__decorate([
    (0, typeorm_1.OneToMany)(() => building_typeorm_entity_1.BuildingTypeOrmEntity, building => building.consortium),
    tslib_1.__metadata("design:type", Array)
], ConsortiumTypeOrmEntity.prototype, "buildings", void 0);
exports.ConsortiumTypeOrmEntity = ConsortiumTypeOrmEntity = ConsortiumTypeOrmEntity_1 = tslib_1.__decorate([
    (0, typeorm_1.Entity)('consortiums')
], ConsortiumTypeOrmEntity);


/***/ }),
/* 40 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var UnitTypeOrmEntity_1;
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UnitTypeOrmEntity = void 0;
const tslib_1 = __webpack_require__(4);
const typeorm_1 = __webpack_require__(14);
const building_typeorm_entity_1 = __webpack_require__(38);
const unit_entity_1 = __webpack_require__(31);
let UnitTypeOrmEntity = UnitTypeOrmEntity_1 = class UnitTypeOrmEntity {
    static fromDomain(unit) {
        const entity = new UnitTypeOrmEntity_1();
        entity.id = unit.id;
        entity.buildingId = unit.buildingId;
        entity.label = unit.label;
        entity.floor = unit.floor;
        entity.m2 = unit.m2;
        entity.coefficient = unit.coefficient;
        entity.createdAt = unit.createdAt;
        entity.updatedAt = unit.updatedAt;
        entity.createdBy = unit.createdBy;
        entity.updatedBy = unit.updatedBy;
        return entity;
    }
    toDomain() {
        return new unit_entity_1.Unit(this.id, this.buildingId, this.label, this.floor, this.m2, this.coefficient, this.createdAt, this.updatedAt, this.createdBy, this.updatedBy);
    }
};
exports.UnitTypeOrmEntity = UnitTypeOrmEntity;
tslib_1.__decorate([
    (0, typeorm_1.PrimaryColumn)('uuid'),
    tslib_1.__metadata("design:type", String)
], UnitTypeOrmEntity.prototype, "id", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'building_id', type: 'uuid' }),
    tslib_1.__metadata("design:type", String)
], UnitTypeOrmEntity.prototype, "buildingId", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 50 }),
    tslib_1.__metadata("design:type", String)
], UnitTypeOrmEntity.prototype, "label", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ type: 'integer', nullable: true }),
    tslib_1.__metadata("design:type", Number)
], UnitTypeOrmEntity.prototype, "floor", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2, nullable: true }),
    tslib_1.__metadata("design:type", Number)
], UnitTypeOrmEntity.prototype, "m2", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 4, nullable: true }),
    tslib_1.__metadata("design:type", Number)
], UnitTypeOrmEntity.prototype, "coefficient", void 0);
tslib_1.__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    tslib_1.__metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], UnitTypeOrmEntity.prototype, "createdAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    tslib_1.__metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], UnitTypeOrmEntity.prototype, "updatedAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'created_by', type: 'varchar', length: 255 }),
    tslib_1.__metadata("design:type", String)
], UnitTypeOrmEntity.prototype, "createdBy", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'updated_by', type: 'varchar', length: 255 }),
    tslib_1.__metadata("design:type", String)
], UnitTypeOrmEntity.prototype, "updatedBy", void 0);
tslib_1.__decorate([
    (0, typeorm_1.ManyToOne)(() => building_typeorm_entity_1.BuildingTypeOrmEntity, building => building.units),
    (0, typeorm_1.JoinColumn)({ name: 'building_id' }),
    tslib_1.__metadata("design:type", typeof (_c = typeof building_typeorm_entity_1.BuildingTypeOrmEntity !== "undefined" && building_typeorm_entity_1.BuildingTypeOrmEntity) === "function" ? _c : Object)
], UnitTypeOrmEntity.prototype, "building", void 0);
exports.UnitTypeOrmEntity = UnitTypeOrmEntity = UnitTypeOrmEntity_1 = tslib_1.__decorate([
    (0, typeorm_1.Entity)('units')
], UnitTypeOrmEntity);


/***/ }),
/* 41 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateBuildingUseCase = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const building_response_dto_1 = __webpack_require__(32);
const building_entity_1 = __webpack_require__(29);
const property_repository_1 = __webpack_require__(37);
let CreateBuildingUseCase = class CreateBuildingUseCase {
    constructor(propertyRepository) {
        this.propertyRepository = propertyRepository;
    }
    async execute(dto, createdBy) {
        // TODO: Validate that consortium exists
        const consortium = await this.propertyRepository.findConsortiumById(dto.consortiumId);
        if (!consortium) {
            throw new Error('Consortium not found');
        }
        const building = building_entity_1.Building.create(dto.consortiumId, dto.name, dto.address, createdBy);
        const savedBuilding = await this.propertyRepository.createBuilding(building);
        return new building_response_dto_1.BuildingResponseDto(savedBuilding.id, savedBuilding.consortiumId, savedBuilding.name, savedBuilding.address, savedBuilding.createdAt, savedBuilding.updatedAt, savedBuilding.createdBy, savedBuilding.updatedBy);
    }
};
exports.CreateBuildingUseCase = CreateBuildingUseCase;
exports.CreateBuildingUseCase = CreateBuildingUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(property_repository_1.PROPERTY_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_a = typeof property_repository_1.IPropertyRepository !== "undefined" && property_repository_1.IPropertyRepository) === "function" ? _a : Object])
], CreateBuildingUseCase);


/***/ }),
/* 42 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ListBuildingsUseCase = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const building_response_dto_1 = __webpack_require__(32);
const property_repository_1 = __webpack_require__(37);
let ListBuildingsUseCase = class ListBuildingsUseCase {
    constructor(propertyRepository) {
        this.propertyRepository = propertyRepository;
    }
    async execute() {
        const buildings = await this.propertyRepository.listBuildings();
        return buildings.map(building => new building_response_dto_1.BuildingResponseDto(building.id, building.consortiumId, building.name, building.address, building.createdAt, building.updatedAt, building.createdBy, building.updatedBy));
    }
};
exports.ListBuildingsUseCase = ListBuildingsUseCase;
exports.ListBuildingsUseCase = ListBuildingsUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(property_repository_1.PROPERTY_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_a = typeof property_repository_1.IPropertyRepository !== "undefined" && property_repository_1.IPropertyRepository) === "function" ? _a : Object])
], ListBuildingsUseCase);


/***/ }),
/* 43 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UpdateUnitUseCase = exports.ListUnitsByBuildingUseCase = exports.GetUnitUseCase = exports.CreateUnitUseCase = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const unit_entity_1 = __webpack_require__(31);
const property_repository_1 = __webpack_require__(37);
const unit_dtos_1 = __webpack_require__(35);
let CreateUnitUseCase = class CreateUnitUseCase {
    constructor(propertyRepository) {
        this.propertyRepository = propertyRepository;
    }
    async execute(dto, createdBy) {
        // Verify building exists
        const building = await this.propertyRepository.findBuildingById(dto.buildingId);
        if (!building) {
            throw new common_1.NotFoundException('Building not found');
        }
        const unit = unit_entity_1.Unit.create(dto.buildingId, dto.label, createdBy, dto.floor, dto.m2, dto.coefficient);
        const savedUnit = await this.propertyRepository.createUnit(unit);
        return unit_dtos_1.UnitResponseDto.fromDomain(savedUnit);
    }
};
exports.CreateUnitUseCase = CreateUnitUseCase;
exports.CreateUnitUseCase = CreateUnitUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(property_repository_1.PROPERTY_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_a = typeof property_repository_1.IPropertyRepository !== "undefined" && property_repository_1.IPropertyRepository) === "function" ? _a : Object])
], CreateUnitUseCase);
let GetUnitUseCase = class GetUnitUseCase {
    constructor(propertyRepository) {
        this.propertyRepository = propertyRepository;
    }
    async execute(id) {
        const unit = await this.propertyRepository.findUnitById(id);
        if (!unit) {
            throw new common_1.NotFoundException('Unit not found');
        }
        return unit_dtos_1.UnitResponseDto.fromDomain(unit);
    }
};
exports.GetUnitUseCase = GetUnitUseCase;
exports.GetUnitUseCase = GetUnitUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(property_repository_1.PROPERTY_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_b = typeof property_repository_1.IPropertyRepository !== "undefined" && property_repository_1.IPropertyRepository) === "function" ? _b : Object])
], GetUnitUseCase);
let ListUnitsByBuildingUseCase = class ListUnitsByBuildingUseCase {
    constructor(propertyRepository) {
        this.propertyRepository = propertyRepository;
    }
    async execute(buildingId) {
        const units = await this.propertyRepository.findUnitsByBuildingId(buildingId);
        return units.map(unit => unit_dtos_1.UnitResponseDto.fromDomain(unit));
    }
};
exports.ListUnitsByBuildingUseCase = ListUnitsByBuildingUseCase;
exports.ListUnitsByBuildingUseCase = ListUnitsByBuildingUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(property_repository_1.PROPERTY_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_c = typeof property_repository_1.IPropertyRepository !== "undefined" && property_repository_1.IPropertyRepository) === "function" ? _c : Object])
], ListUnitsByBuildingUseCase);
let UpdateUnitUseCase = class UpdateUnitUseCase {
    constructor(propertyRepository) {
        this.propertyRepository = propertyRepository;
    }
    async execute(id, dto, updatedBy) {
        const unit = await this.propertyRepository.findUnitById(id);
        if (!unit) {
            throw new common_1.NotFoundException('Unit not found');
        }
        const updatedUnit = unit.update(dto.label || unit.label, updatedBy, dto.floor, dto.m2, dto.coefficient);
        const savedUnit = await this.propertyRepository.updateUnit(updatedUnit);
        return unit_dtos_1.UnitResponseDto.fromDomain(savedUnit);
    }
};
exports.UpdateUnitUseCase = UpdateUnitUseCase;
exports.UpdateUnitUseCase = UpdateUnitUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(property_repository_1.PROPERTY_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_d = typeof property_repository_1.IPropertyRepository !== "undefined" && property_repository_1.IPropertyRepository) === "function" ? _d : Object])
], UpdateUnitUseCase);


/***/ }),
/* 44 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.BuildingEntity = void 0;
const tslib_1 = __webpack_require__(4);
const typeorm_1 = __webpack_require__(14);
const consortium_typeorm_entity_1 = __webpack_require__(45);
const unit_typeorm_entity_1 = __webpack_require__(46);
let BuildingEntity = class BuildingEntity {
};
exports.BuildingEntity = BuildingEntity;
tslib_1.__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    tslib_1.__metadata("design:type", String)
], BuildingEntity.prototype, "id", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'consortium_id' }),
    tslib_1.__metadata("design:type", String)
], BuildingEntity.prototype, "consortiumId", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)(),
    tslib_1.__metadata("design:type", String)
], BuildingEntity.prototype, "name", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)(),
    tslib_1.__metadata("design:type", String)
], BuildingEntity.prototype, "address", void 0);
tslib_1.__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    tslib_1.__metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], BuildingEntity.prototype, "createdAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    tslib_1.__metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], BuildingEntity.prototype, "updatedAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.DeleteDateColumn)({ name: 'deleted_at' }),
    tslib_1.__metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], BuildingEntity.prototype, "deletedAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'created_by' }),
    tslib_1.__metadata("design:type", String)
], BuildingEntity.prototype, "createdBy", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'updated_by' }),
    tslib_1.__metadata("design:type", String)
], BuildingEntity.prototype, "updatedBy", void 0);
tslib_1.__decorate([
    (0, typeorm_1.ManyToOne)(() => consortium_typeorm_entity_1.ConsortiumEntity, consortium => consortium.buildings),
    (0, typeorm_1.JoinColumn)({ name: 'consortium_id' }),
    tslib_1.__metadata("design:type", typeof (_d = typeof consortium_typeorm_entity_1.ConsortiumEntity !== "undefined" && consortium_typeorm_entity_1.ConsortiumEntity) === "function" ? _d : Object)
], BuildingEntity.prototype, "consortium", void 0);
tslib_1.__decorate([
    (0, typeorm_1.OneToMany)(() => unit_typeorm_entity_1.UnitEntity, unit => unit.building),
    tslib_1.__metadata("design:type", Array)
], BuildingEntity.prototype, "units", void 0);
exports.BuildingEntity = BuildingEntity = tslib_1.__decorate([
    (0, typeorm_1.Entity)('buildings')
], BuildingEntity);


/***/ }),
/* 45 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ConsortiumEntity = exports.Currency = void 0;
const tslib_1 = __webpack_require__(4);
const typeorm_1 = __webpack_require__(14);
const building_typeorm_entity_1 = __webpack_require__(44);
var Currency;
(function (Currency) {
    Currency["ARS"] = "ARS";
    Currency["USD"] = "USD";
})(Currency || (exports.Currency = Currency = {}));
let ConsortiumEntity = class ConsortiumEntity {
};
exports.ConsortiumEntity = ConsortiumEntity;
tslib_1.__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    tslib_1.__metadata("design:type", String)
], ConsortiumEntity.prototype, "id", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)(),
    tslib_1.__metadata("design:type", String)
], ConsortiumEntity.prototype, "name", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    tslib_1.__metadata("design:type", String)
], ConsortiumEntity.prototype, "cuit", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: Currency,
        default: Currency.ARS,
    }),
    tslib_1.__metadata("design:type", String)
], ConsortiumEntity.prototype, "currency", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    tslib_1.__metadata("design:type", String)
], ConsortiumEntity.prototype, "address", void 0);
tslib_1.__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    tslib_1.__metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], ConsortiumEntity.prototype, "createdAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    tslib_1.__metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], ConsortiumEntity.prototype, "updatedAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.DeleteDateColumn)({ name: 'deleted_at' }),
    tslib_1.__metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], ConsortiumEntity.prototype, "deletedAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'created_by' }),
    tslib_1.__metadata("design:type", String)
], ConsortiumEntity.prototype, "createdBy", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'updated_by' }),
    tslib_1.__metadata("design:type", String)
], ConsortiumEntity.prototype, "updatedBy", void 0);
tslib_1.__decorate([
    (0, typeorm_1.OneToMany)(() => building_typeorm_entity_1.BuildingEntity, building => building.consortium),
    tslib_1.__metadata("design:type", Array)
], ConsortiumEntity.prototype, "buildings", void 0);
exports.ConsortiumEntity = ConsortiumEntity = tslib_1.__decorate([
    (0, typeorm_1.Entity)('consortiums')
], ConsortiumEntity);


/***/ }),
/* 46 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UnitEntity = void 0;
const tslib_1 = __webpack_require__(4);
const typeorm_1 = __webpack_require__(14);
const building_typeorm_entity_1 = __webpack_require__(44);
let UnitEntity = class UnitEntity {
};
exports.UnitEntity = UnitEntity;
tslib_1.__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    tslib_1.__metadata("design:type", String)
], UnitEntity.prototype, "id", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'building_id' }),
    tslib_1.__metadata("design:type", String)
], UnitEntity.prototype, "buildingId", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)(),
    tslib_1.__metadata("design:type", String)
], UnitEntity.prototype, "label", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    tslib_1.__metadata("design:type", Number)
], UnitEntity.prototype, "floor", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2, nullable: true }),
    tslib_1.__metadata("design:type", Number)
], UnitEntity.prototype, "m2", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 4, nullable: true }),
    tslib_1.__metadata("design:type", Number)
], UnitEntity.prototype, "coefficient", void 0);
tslib_1.__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    tslib_1.__metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], UnitEntity.prototype, "createdAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    tslib_1.__metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], UnitEntity.prototype, "updatedAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.DeleteDateColumn)({ name: 'deleted_at' }),
    tslib_1.__metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], UnitEntity.prototype, "deletedAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'created_by' }),
    tslib_1.__metadata("design:type", String)
], UnitEntity.prototype, "createdBy", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'updated_by' }),
    tslib_1.__metadata("design:type", String)
], UnitEntity.prototype, "updatedBy", void 0);
tslib_1.__decorate([
    (0, typeorm_1.ManyToOne)(() => building_typeorm_entity_1.BuildingEntity, building => building.units),
    (0, typeorm_1.JoinColumn)({ name: 'building_id' }),
    tslib_1.__metadata("design:type", typeof (_d = typeof building_typeorm_entity_1.BuildingEntity !== "undefined" && building_typeorm_entity_1.BuildingEntity) === "function" ? _d : Object)
], UnitEntity.prototype, "building", void 0);
exports.UnitEntity = UnitEntity = tslib_1.__decorate([
    (0, typeorm_1.Entity)('units')
], UnitEntity);


/***/ }),
/* 47 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PropertyMockRepository = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const building_entity_1 = __webpack_require__(29);
const consortium_entity_1 = __webpack_require__(30);
const unit_entity_1 = __webpack_require__(31);
let PropertyMockRepository = class PropertyMockRepository {
    constructor() {
        this.consortiums = [
            consortium_entity_1.Consortium.create('Consorcio Central', 'system', consortium_entity_1.Currency.ARS, '20-12345678-9', 'Av. Corrientes 1234, CABA'),
            consortium_entity_1.Consortium.create('Consorcio Norte', 'system', consortium_entity_1.Currency.USD, '20-87654321-0', 'Av. Santa Fe 5678, CABA'),
        ];
        this.buildings = [];
        this.units = [];
        // Initialize with consortium IDs
        const consortium1Id = this.consortiums[0].id;
        const consortium2Id = this.consortiums[1].id;
        // Create buildings
        const building1 = building_entity_1.Building.create(consortium1Id, 'Edificio Central', 'Av. Corrientes 1234, CABA', 'system');
        const building2 = building_entity_1.Building.create(consortium2Id, 'Torre Norte', 'Av. Santa Fe 5678, CABA', 'system');
        this.buildings = [building1, building2];
        // Create units
        this.units = [
            unit_entity_1.Unit.create(building1.id, 'A-1', 'system', 1, 45.5, 0.0234),
            unit_entity_1.Unit.create(building1.id, 'A-2', 'system', 1, 52.0, 0.0267),
            unit_entity_1.Unit.create(building1.id, 'B-1', 'system', 2, 48.0, 0.0246),
            unit_entity_1.Unit.create(building1.id, 'B-2', 'system', 2, 55.5, 0.0285),
            unit_entity_1.Unit.create(building2.id, '1A', 'system', 1, 65.0, 0.0333),
            unit_entity_1.Unit.create(building2.id, '1B', 'system', 1, 70.0, 0.0359),
            unit_entity_1.Unit.create(building2.id, '2A', 'system', 2, 65.0, 0.0333),
        ];
    }
    // Consortium methods
    async findConsortiumById(id) {
        return this.consortiums.find(c => c.id === id) || null;
    }
    async saveConsortium(consortium) {
        const index = this.consortiums.findIndex(c => c.id === consortium.id);
        if (index >= 0) {
            this.consortiums[index] = consortium;
        }
        else {
            this.consortiums.push(consortium);
        }
        return consortium;
    }
    // Building methods
    async listBuildings() {
        return [...this.buildings];
    }
    async findBuildingById(id) {
        return this.buildings.find(b => b.id === id) || null;
    }
    async findBuildingsByConsortiumId(consortiumId) {
        return this.buildings.filter(b => b.consortiumId === consortiumId);
    }
    async createBuilding(building) {
        this.buildings.push(building);
        return building;
    }
    async updateBuilding(building) {
        const index = this.buildings.findIndex(b => b.id === building.id);
        if (index >= 0) {
            this.buildings[index] = building;
        }
        return building;
    }
    // Unit methods
    async findUnitsByBuildingId(buildingId) {
        return this.units.filter(u => u.buildingId === buildingId);
    }
    async findUnitById(id) {
        return this.units.find(u => u.id === id) || null;
    }
    async createUnit(unit) {
        this.units.push(unit);
        return unit;
    }
    async updateUnit(unit) {
        const index = this.units.findIndex(u => u.id === unit.id);
        if (index >= 0) {
            this.units[index] = unit;
        }
        return unit;
    }
};
exports.PropertyMockRepository = PropertyMockRepository;
exports.PropertyMockRepository = PropertyMockRepository = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__metadata("design:paramtypes", [])
], PropertyMockRepository);


/***/ }),
/* 48 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
const tslib_1 = __webpack_require__(4);
tslib_1.__exportStar(__webpack_require__(49), exports);
tslib_1.__exportStar(__webpack_require__(50), exports);


/***/ }),
/* 49 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.EnvironmentVariables = void 0;
const tslib_1 = __webpack_require__(4);
const class_transformer_1 = __webpack_require__(8);
const class_validator_1 = __webpack_require__(9);
class EnvironmentVariables {
    constructor() {
        this.PORT = 3000;
        this.DB_HOST = 'localhost';
        this.DB_PORT = 5432;
        this.DB_USERNAME = 'postgres';
        this.DB_PASSWORD = 'postgres';
        this.DB_NAME = 'edificios';
        this.NODE_ENV = 'development';
    }
}
exports.EnvironmentVariables = EnvironmentVariables;
tslib_1.__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    tslib_1.__metadata("design:type", Number)
], EnvironmentVariables.prototype, "PORT", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    tslib_1.__metadata("design:type", String)
], EnvironmentVariables.prototype, "DATABASE_URL", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    tslib_1.__metadata("design:type", String)
], EnvironmentVariables.prototype, "DB_HOST", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    tslib_1.__metadata("design:type", Number)
], EnvironmentVariables.prototype, "DB_PORT", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    tslib_1.__metadata("design:type", String)
], EnvironmentVariables.prototype, "DB_USERNAME", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    tslib_1.__metadata("design:type", String)
], EnvironmentVariables.prototype, "DB_PASSWORD", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    tslib_1.__metadata("design:type", String)
], EnvironmentVariables.prototype, "DB_NAME", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    tslib_1.__metadata("design:type", String)
], EnvironmentVariables.prototype, "JWT_SECRET", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    tslib_1.__metadata("design:type", String)
], EnvironmentVariables.prototype, "NODE_ENV", void 0);


/***/ }),
/* 50 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.getDatabaseConfig = void 0;
const getDatabaseConfig = (configService) => {
    const databaseUrl = configService.get('DATABASE_URL');
    if (!databaseUrl) {
        throw new Error('DATABASE_URL is required');
    }
    return {
        type: 'postgres',
        url: databaseUrl,
        autoLoadEntities: true,
        synchronize: configService.get('NODE_ENV') !== 'production',
        logging: configService.get('NODE_ENV') === 'development',
        migrations: ['dist/migrations/*.js'],
        migrationsRun: false,
    };
};
exports.getDatabaseConfig = getDatabaseConfig;


/***/ }),
/* 51 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AppController = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const app_service_1 = __webpack_require__(52);
let AppController = class AppController {
    constructor(appService) {
        this.appService = appService;
    }
    getData() {
        return this.appService.getData();
    }
};
exports.AppController = AppController;
tslib_1.__decorate([
    (0, common_1.Get)(),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", []),
    tslib_1.__metadata("design:returntype", void 0)
], AppController.prototype, "getData", null);
exports.AppController = AppController = tslib_1.__decorate([
    (0, common_1.Controller)(),
    tslib_1.__metadata("design:paramtypes", [typeof (_a = typeof app_service_1.AppService !== "undefined" && app_service_1.AppService) === "function" ? _a : Object])
], AppController);


/***/ }),
/* 52 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AppService = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
let AppService = class AppService {
    getData() {
        return { message: 'Hello API' };
    }
};
exports.AppService = AppService;
exports.AppService = AppService = tslib_1.__decorate([
    (0, common_1.Injectable)()
], AppService);


/***/ }),
/* 53 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.HealthController = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
let HealthController = class HealthController {
    getHealth() {
        return { status: 'ok' };
    }
};
exports.HealthController = HealthController;
tslib_1.__decorate([
    (0, common_1.Get)(),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", []),
    tslib_1.__metadata("design:returntype", void 0)
], HealthController.prototype, "getHealth", null);
exports.HealthController = HealthController = tslib_1.__decorate([
    (0, common_1.Controller)('health')
], HealthController);


/***/ }),
/* 54 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AuthController = void 0;
const tslib_1 = __webpack_require__(4);
const authz_1 = __webpack_require__(10);
const common_1 = __webpack_require__(1);
let AuthController = class AuthController {
    constructor(loginUseCase, registerUseCase, getUserUseCase, listUsersUseCase, updateUserUseCase, deleteUserUseCase) {
        this.loginUseCase = loginUseCase;
        this.registerUseCase = registerUseCase;
        this.getUserUseCase = getUserUseCase;
        this.listUsersUseCase = listUsersUseCase;
        this.updateUserUseCase = updateUserUseCase;
        this.deleteUserUseCase = deleteUserUseCase;
    }
    async login(loginDto) {
        return this.loginUseCase.execute(loginDto);
    }
    async register(registerDto, req) {
        const createdBy = req.user.id;
        return this.registerUseCase.execute(registerDto, createdBy);
    }
    async getMe(req) {
        return this.getUserUseCase.execute(req.user.id);
    }
    async getUsers(page, pageSize) {
        return this.listUsersUseCase.execute(page, pageSize);
    }
    async getUser(id) {
        return this.getUserUseCase.execute(id);
    }
    async updateUser(id, updateDto, req) {
        const updatedBy = req.user.id;
        return this.updateUserUseCase.execute(id, updateDto, updatedBy);
    }
    async deleteUser(id, req) {
        return this.deleteUserUseCase.execute(id, req.user.id);
    }
};
exports.AuthController = AuthController;
tslib_1.__decorate([
    (0, common_1.Post)('login'),
    tslib_1.__param(0, (0, common_1.Body)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [typeof (_g = typeof authz_1.LoginDto !== "undefined" && authz_1.LoginDto) === "function" ? _g : Object]),
    tslib_1.__metadata("design:returntype", typeof (_h = typeof Promise !== "undefined" && Promise) === "function" ? _h : Object)
], AuthController.prototype, "login", null);
tslib_1.__decorate([
    (0, common_1.Post)('register'),
    (0, common_1.UseGuards)(authz_1.JwtAuthGuard, authz_1.RolesGuard),
    (0, authz_1.Roles)(authz_1.UserRole.SUPERADMIN, authz_1.UserRole.ADMIN),
    tslib_1.__param(0, (0, common_1.Body)()),
    tslib_1.__param(1, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [typeof (_j = typeof authz_1.RegisterDto !== "undefined" && authz_1.RegisterDto) === "function" ? _j : Object, Object]),
    tslib_1.__metadata("design:returntype", typeof (_k = typeof Promise !== "undefined" && Promise) === "function" ? _k : Object)
], AuthController.prototype, "register", null);
tslib_1.__decorate([
    (0, common_1.Get)('me'),
    (0, common_1.UseGuards)(authz_1.JwtAuthGuard),
    tslib_1.__param(0, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [Object]),
    tslib_1.__metadata("design:returntype", typeof (_l = typeof Promise !== "undefined" && Promise) === "function" ? _l : Object)
], AuthController.prototype, "getMe", null);
tslib_1.__decorate([
    (0, common_1.Get)('users'),
    (0, common_1.UseGuards)(authz_1.JwtAuthGuard, authz_1.RolesGuard),
    (0, authz_1.Roles)(authz_1.UserRole.SUPERADMIN, authz_1.UserRole.ADMIN),
    tslib_1.__param(0, (0, common_1.Query)('page', new common_1.DefaultValuePipe(1), common_1.ParseIntPipe)),
    tslib_1.__param(1, (0, common_1.Query)('pageSize', new common_1.DefaultValuePipe(20), common_1.ParseIntPipe)),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [Number, Number]),
    tslib_1.__metadata("design:returntype", typeof (_m = typeof Promise !== "undefined" && Promise) === "function" ? _m : Object)
], AuthController.prototype, "getUsers", null);
tslib_1.__decorate([
    (0, common_1.Get)('users/:id'),
    (0, common_1.UseGuards)(authz_1.JwtAuthGuard, authz_1.RolesGuard),
    (0, authz_1.Roles)(authz_1.UserRole.SUPERADMIN, authz_1.UserRole.ADMIN),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String]),
    tslib_1.__metadata("design:returntype", typeof (_o = typeof Promise !== "undefined" && Promise) === "function" ? _o : Object)
], AuthController.prototype, "getUser", null);
tslib_1.__decorate([
    (0, common_1.Patch)('users/:id'),
    (0, common_1.UseGuards)(authz_1.JwtAuthGuard, authz_1.RolesGuard),
    (0, authz_1.Roles)(authz_1.UserRole.SUPERADMIN, authz_1.UserRole.ADMIN),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__param(1, (0, common_1.Body)()),
    tslib_1.__param(2, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, typeof (_p = typeof authz_1.UpdateUserDto !== "undefined" && authz_1.UpdateUserDto) === "function" ? _p : Object, Object]),
    tslib_1.__metadata("design:returntype", typeof (_q = typeof Promise !== "undefined" && Promise) === "function" ? _q : Object)
], AuthController.prototype, "updateUser", null);
tslib_1.__decorate([
    (0, common_1.Delete)('users/:id'),
    (0, common_1.UseGuards)(authz_1.JwtAuthGuard, authz_1.RolesGuard),
    (0, authz_1.Roles)(authz_1.UserRole.SUPERADMIN, authz_1.UserRole.ADMIN),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__param(1, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, Object]),
    tslib_1.__metadata("design:returntype", typeof (_r = typeof Promise !== "undefined" && Promise) === "function" ? _r : Object)
], AuthController.prototype, "deleteUser", null);
exports.AuthController = AuthController = tslib_1.__decorate([
    (0, common_1.Controller)('auth'),
    tslib_1.__metadata("design:paramtypes", [typeof (_a = typeof authz_1.LoginUseCase !== "undefined" && authz_1.LoginUseCase) === "function" ? _a : Object, typeof (_b = typeof authz_1.RegisterUseCase !== "undefined" && authz_1.RegisterUseCase) === "function" ? _b : Object, typeof (_c = typeof authz_1.GetUserUseCase !== "undefined" && authz_1.GetUserUseCase) === "function" ? _c : Object, typeof (_d = typeof authz_1.ListUsersUseCase !== "undefined" && authz_1.ListUsersUseCase) === "function" ? _d : Object, typeof (_e = typeof authz_1.UpdateUserUseCase !== "undefined" && authz_1.UpdateUserUseCase) === "function" ? _e : Object, typeof (_f = typeof authz_1.DeleteUserUseCase !== "undefined" && authz_1.DeleteUserUseCase) === "function" ? _f : Object])
], AuthController);


/***/ }),
/* 55 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.BillingModule = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const billing_1 = __webpack_require__(56);
const billing_controller_1 = __webpack_require__(63);
let BillingModule = class BillingModule {
};
exports.BillingModule = BillingModule;
exports.BillingModule = BillingModule = tslib_1.__decorate([
    (0, common_1.Module)({
        imports: [],
        controllers: [
            billing_controller_1.MonthlyFeeController,
            billing_controller_1.CouponController,
            billing_controller_1.ReserveFundEntryController,
            billing_controller_1.MonthlyFeeCouponsController,
        ],
        providers: [
            // Monthly Fee use cases
            billing_1.CreateMonthlyFeeUseCase,
            billing_1.GetMonthlyFeeUseCase,
            billing_1.ListMonthlyFeesUseCase,
            billing_1.UpdateMonthlyFeeUseCase,
            billing_1.DeleteMonthlyFeeUseCase,
            billing_1.IssueMonthlyFeeUseCase,
            billing_1.MarkMonthlyFeePaidUseCase,
            billing_1.CancelMonthlyFeeUseCase,
            // Coupon use cases
            billing_1.CreateCouponUseCase,
            billing_1.GetCouponUseCase,
            billing_1.ListCouponsUseCase,
            billing_1.ListCouponsByMonthlyFeeUseCase,
            billing_1.UpdateCouponUseCase,
            billing_1.DeleteCouponUseCase,
            // Reserve Fund Entry use cases
            billing_1.CreateReserveFundEntryUseCase,
            billing_1.GetReserveFundEntryUseCase,
            billing_1.ListReserveFundEntriesUseCase,
            billing_1.UpdateReserveFundEntryUseCase,
            billing_1.DeleteReserveFundEntryUseCase,
            billing_1.GetReserveFundSummaryUseCase,
            // Repository
            {
                provide: billing_1.BILLING_REPOSITORY_TOKEN,
                useClass: billing_1.BillingMockRepository,
            },
        ],
        exports: [
            billing_1.BILLING_REPOSITORY_TOKEN,
            // Export use cases if needed by other modules
        ],
    })
], BillingModule);


/***/ }),
/* 56 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
const tslib_1 = __webpack_require__(4);
// Domain entities
tslib_1.__exportStar(__webpack_require__(57), exports);
tslib_1.__exportStar(__webpack_require__(58), exports);
tslib_1.__exportStar(__webpack_require__(59), exports);
// Application DTOs and Use Cases
tslib_1.__exportStar(__webpack_require__(60), exports);
tslib_1.__exportStar(__webpack_require__(61), exports);
// Infrastructure repository
tslib_1.__exportStar(__webpack_require__(62), exports);


/***/ }),
/* 57 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.MonthlyFee = exports.Currency = exports.MonthlyFeeStatus = void 0;
var MonthlyFeeStatus;
(function (MonthlyFeeStatus) {
    MonthlyFeeStatus["DRAFT"] = "DRAFT";
    MonthlyFeeStatus["ISSUED"] = "ISSUED";
    MonthlyFeeStatus["PAID"] = "PAID";
    MonthlyFeeStatus["CANCELLED"] = "CANCELLED";
})(MonthlyFeeStatus || (exports.MonthlyFeeStatus = MonthlyFeeStatus = {}));
var Currency;
(function (Currency) {
    Currency["ARS"] = "ARS";
    Currency["USD"] = "USD";
})(Currency || (exports.Currency = Currency = {}));
class MonthlyFee {
    constructor(id, unitId, period, // YYYY-MM format
    amount, currency, status, dueDate, issuedAt, paidAt, createdAt, updatedAt, createdBy, updatedBy, deletedAt = null) {
        this.id = id;
        this.unitId = unitId;
        this.period = period;
        this.amount = amount;
        this.currency = currency;
        this.status = status;
        this.dueDate = dueDate;
        this.issuedAt = issuedAt;
        this.paidAt = paidAt;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.createdBy = createdBy;
        this.updatedBy = updatedBy;
        this.deletedAt = deletedAt;
    }
    static create(unitId, period, amount, currency, dueDate, createdBy) {
        const now = new Date();
        return new MonthlyFee(`monthly-fee-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`, unitId, period, amount, currency, MonthlyFeeStatus.DRAFT, dueDate, null, null, now, now, createdBy, createdBy);
    }
    update(amount, currency, dueDate, updatedBy) {
        return new MonthlyFee(this.id, this.unitId, this.period, amount, currency, this.status, dueDate, this.issuedAt, this.paidAt, this.createdAt, new Date(), this.createdBy, updatedBy, this.deletedAt);
    }
    issue(updatedBy) {
        if (this.status !== MonthlyFeeStatus.DRAFT) {
            throw new Error('Only draft monthly fees can be issued');
        }
        return new MonthlyFee(this.id, this.unitId, this.period, this.amount, this.currency, MonthlyFeeStatus.ISSUED, this.dueDate, new Date(), this.paidAt, this.createdAt, new Date(), this.createdBy, updatedBy, this.deletedAt);
    }
    markPaid(updatedBy) {
        if (this.status !== MonthlyFeeStatus.ISSUED) {
            throw new Error('Only issued monthly fees can be marked as paid');
        }
        return new MonthlyFee(this.id, this.unitId, this.period, this.amount, this.currency, MonthlyFeeStatus.PAID, this.dueDate, this.issuedAt, new Date(), this.createdAt, new Date(), this.createdBy, updatedBy, this.deletedAt);
    }
    cancel(updatedBy) {
        if (this.status === MonthlyFeeStatus.PAID) {
            throw new Error('Paid monthly fees cannot be cancelled');
        }
        return new MonthlyFee(this.id, this.unitId, this.period, this.amount, this.currency, MonthlyFeeStatus.CANCELLED, this.dueDate, this.issuedAt, this.paidAt, this.createdAt, new Date(), this.createdBy, updatedBy, this.deletedAt);
    }
    softDelete(deletedBy) {
        return new MonthlyFee(this.id, this.unitId, this.period, this.amount, this.currency, this.status, this.dueDate, this.issuedAt, this.paidAt, this.createdAt, new Date(), this.createdBy, deletedBy, new Date());
    }
    isDeleted() {
        return this.deletedAt !== null;
    }
    isOverdue() {
        return this.status === MonthlyFeeStatus.ISSUED && new Date() > this.dueDate;
    }
}
exports.MonthlyFee = MonthlyFee;


/***/ }),
/* 58 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Coupon = void 0;
class Coupon {
    constructor(id, monthlyFeeId, couponNumber, amount, dueDate, barcode, description, createdAt, updatedAt, createdBy, updatedBy, deletedAt = null) {
        this.id = id;
        this.monthlyFeeId = monthlyFeeId;
        this.couponNumber = couponNumber;
        this.amount = amount;
        this.dueDate = dueDate;
        this.barcode = barcode;
        this.description = description;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.createdBy = createdBy;
        this.updatedBy = updatedBy;
        this.deletedAt = deletedAt;
    }
    static create(monthlyFeeId, couponNumber, amount, dueDate, createdBy, barcode, description) {
        const now = new Date();
        return new Coupon(`coupon-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`, monthlyFeeId, couponNumber, amount, dueDate, barcode || null, description || null, now, now, createdBy, createdBy);
    }
    update(couponNumber, amount, dueDate, updatedBy, barcode, description) {
        return new Coupon(this.id, this.monthlyFeeId, couponNumber, amount, dueDate, barcode !== undefined ? barcode : this.barcode, description !== undefined ? description : this.description, this.createdAt, new Date(), this.createdBy, updatedBy, this.deletedAt);
    }
    softDelete(deletedBy) {
        return new Coupon(this.id, this.monthlyFeeId, this.couponNumber, this.amount, this.dueDate, this.barcode, this.description, this.createdAt, new Date(), this.createdBy, deletedBy, new Date());
    }
    isDeleted() {
        return this.deletedAt !== null;
    }
    isOverdue() {
        return new Date() > this.dueDate;
    }
}
exports.Coupon = Coupon;


/***/ }),
/* 59 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ReserveFundEntry = exports.ReserveFundEntryType = void 0;
var ReserveFundEntryType;
(function (ReserveFundEntryType) {
    ReserveFundEntryType["INCOME"] = "INCOME";
    ReserveFundEntryType["EXPENSE"] = "EXPENSE";
})(ReserveFundEntryType || (exports.ReserveFundEntryType = ReserveFundEntryType = {}));
class ReserveFundEntry {
    constructor(id, consortiumId, type, amount, description, date, createdAt, updatedAt, createdBy, updatedBy, deletedAt = null) {
        this.id = id;
        this.consortiumId = consortiumId;
        this.type = type;
        this.amount = amount;
        this.description = description;
        this.date = date;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.createdBy = createdBy;
        this.updatedBy = updatedBy;
        this.deletedAt = deletedAt;
    }
    static create(consortiumId, type, amount, description, date, createdBy) {
        const now = new Date();
        return new ReserveFundEntry(`reserve-fund-entry-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`, consortiumId, type, amount, description, date, now, now, createdBy, createdBy);
    }
    update(type, amount, description, date, updatedBy) {
        return new ReserveFundEntry(this.id, this.consortiumId, type, amount, description, date, this.createdAt, new Date(), this.createdBy, updatedBy, this.deletedAt);
    }
    softDelete(deletedBy) {
        return new ReserveFundEntry(this.id, this.consortiumId, this.type, this.amount, this.description, this.date, this.createdAt, new Date(), this.createdBy, deletedBy, new Date());
    }
    isDeleted() {
        return this.deletedAt !== null;
    }
    getSignedAmount() {
        return this.type === ReserveFundEntryType.INCOME ? this.amount : -this.amount;
    }
}
exports.ReserveFundEntry = ReserveFundEntry;


/***/ }),
/* 60 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ReserveFundSummaryDto = exports.PaginatedReserveFundEntriesDto = exports.PaginatedCouponsDto = exports.PaginatedMonthlyFeesDto = exports.ReserveFundEntryResponseDto = exports.UpdateReserveFundEntryDto = exports.CreateReserveFundEntryDto = exports.CouponResponseDto = exports.UpdateCouponDto = exports.CreateCouponDto = exports.MonthlyFeeResponseDto = exports.UpdateMonthlyFeeDto = exports.CreateMonthlyFeeDto = void 0;
const tslib_1 = __webpack_require__(4);
const class_validator_1 = __webpack_require__(9);
const monthly_fee_entity_1 = __webpack_require__(57);
const reserve_fund_entry_entity_1 = __webpack_require__(59);
// Monthly Fee DTOs
class CreateMonthlyFeeDto {
}
exports.CreateMonthlyFeeDto = CreateMonthlyFeeDto;
tslib_1.__decorate([
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsNotEmpty)(),
    tslib_1.__metadata("design:type", String)
], CreateMonthlyFeeDto.prototype, "unitId", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    tslib_1.__metadata("design:type", String)
], CreateMonthlyFeeDto.prototype, "period", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsNumber)(),
    tslib_1.__metadata("design:type", Number)
], CreateMonthlyFeeDto.prototype, "amount", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsEnum)(monthly_fee_entity_1.Currency),
    tslib_1.__metadata("design:type", typeof (_a = typeof monthly_fee_entity_1.Currency !== "undefined" && monthly_fee_entity_1.Currency) === "function" ? _a : Object)
], CreateMonthlyFeeDto.prototype, "currency", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsDateString)(),
    tslib_1.__metadata("design:type", String)
], CreateMonthlyFeeDto.prototype, "dueDate", void 0);
class UpdateMonthlyFeeDto {
}
exports.UpdateMonthlyFeeDto = UpdateMonthlyFeeDto;
tslib_1.__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", Number)
], UpdateMonthlyFeeDto.prototype, "amount", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsEnum)(monthly_fee_entity_1.Currency),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", typeof (_b = typeof monthly_fee_entity_1.Currency !== "undefined" && monthly_fee_entity_1.Currency) === "function" ? _b : Object)
], UpdateMonthlyFeeDto.prototype, "currency", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], UpdateMonthlyFeeDto.prototype, "dueDate", void 0);
class MonthlyFeeResponseDto {
    constructor(data) {
        Object.assign(this, data);
    }
    static fromDomain(monthlyFee) {
        return new MonthlyFeeResponseDto(monthlyFee);
    }
}
exports.MonthlyFeeResponseDto = MonthlyFeeResponseDto;
// Coupon DTOs
class CreateCouponDto {
}
exports.CreateCouponDto = CreateCouponDto;
tslib_1.__decorate([
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsNotEmpty)(),
    tslib_1.__metadata("design:type", String)
], CreateCouponDto.prototype, "monthlyFeeId", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    tslib_1.__metadata("design:type", String)
], CreateCouponDto.prototype, "couponNumber", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsNumber)(),
    tslib_1.__metadata("design:type", Number)
], CreateCouponDto.prototype, "amount", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsDateString)(),
    tslib_1.__metadata("design:type", String)
], CreateCouponDto.prototype, "dueDate", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], CreateCouponDto.prototype, "barcode", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], CreateCouponDto.prototype, "description", void 0);
class UpdateCouponDto {
}
exports.UpdateCouponDto = UpdateCouponDto;
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], UpdateCouponDto.prototype, "couponNumber", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", Number)
], UpdateCouponDto.prototype, "amount", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], UpdateCouponDto.prototype, "dueDate", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], UpdateCouponDto.prototype, "barcode", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], UpdateCouponDto.prototype, "description", void 0);
class CouponResponseDto {
    constructor(data) {
        Object.assign(this, data);
    }
    static fromDomain(coupon) {
        return new CouponResponseDto(coupon);
    }
}
exports.CouponResponseDto = CouponResponseDto;
// Reserve Fund Entry DTOs
class CreateReserveFundEntryDto {
}
exports.CreateReserveFundEntryDto = CreateReserveFundEntryDto;
tslib_1.__decorate([
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsNotEmpty)(),
    tslib_1.__metadata("design:type", String)
], CreateReserveFundEntryDto.prototype, "consortiumId", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsEnum)(reserve_fund_entry_entity_1.ReserveFundEntryType),
    tslib_1.__metadata("design:type", typeof (_c = typeof reserve_fund_entry_entity_1.ReserveFundEntryType !== "undefined" && reserve_fund_entry_entity_1.ReserveFundEntryType) === "function" ? _c : Object)
], CreateReserveFundEntryDto.prototype, "type", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsNumber)(),
    tslib_1.__metadata("design:type", Number)
], CreateReserveFundEntryDto.prototype, "amount", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    tslib_1.__metadata("design:type", String)
], CreateReserveFundEntryDto.prototype, "description", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsDateString)(),
    tslib_1.__metadata("design:type", String)
], CreateReserveFundEntryDto.prototype, "date", void 0);
class UpdateReserveFundEntryDto {
}
exports.UpdateReserveFundEntryDto = UpdateReserveFundEntryDto;
tslib_1.__decorate([
    (0, class_validator_1.IsEnum)(reserve_fund_entry_entity_1.ReserveFundEntryType),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", typeof (_d = typeof reserve_fund_entry_entity_1.ReserveFundEntryType !== "undefined" && reserve_fund_entry_entity_1.ReserveFundEntryType) === "function" ? _d : Object)
], UpdateReserveFundEntryDto.prototype, "type", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", Number)
], UpdateReserveFundEntryDto.prototype, "amount", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], UpdateReserveFundEntryDto.prototype, "description", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], UpdateReserveFundEntryDto.prototype, "date", void 0);
class ReserveFundEntryResponseDto {
    constructor(data) {
        Object.assign(this, data);
    }
    static fromDomain(entry) {
        return new ReserveFundEntryResponseDto(entry);
    }
}
exports.ReserveFundEntryResponseDto = ReserveFundEntryResponseDto;
// Paginated responses
class PaginatedMonthlyFeesDto {
    constructor(data, page, pageSize, total) {
        this.data = data;
        this.meta = { page, pageSize, total };
    }
}
exports.PaginatedMonthlyFeesDto = PaginatedMonthlyFeesDto;
class PaginatedCouponsDto {
    constructor(data, page, pageSize, total) {
        this.data = data;
        this.meta = { page, pageSize, total };
    }
}
exports.PaginatedCouponsDto = PaginatedCouponsDto;
class PaginatedReserveFundEntriesDto {
    constructor(data, page, pageSize, total) {
        this.data = data;
        this.meta = { page, pageSize, total };
    }
}
exports.PaginatedReserveFundEntriesDto = PaginatedReserveFundEntriesDto;
class ReserveFundSummaryDto {
    constructor(consortiumId, totalIncome, totalExpenses, period) {
        this.consortiumId = consortiumId;
        this.totalIncome = totalIncome;
        this.totalExpenses = totalExpenses;
        this.balance = totalIncome - totalExpenses;
        this.period = period;
    }
}
exports.ReserveFundSummaryDto = ReserveFundSummaryDto;


/***/ }),
/* 61 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GetReserveFundSummaryUseCase = exports.DeleteReserveFundEntryUseCase = exports.UpdateReserveFundEntryUseCase = exports.ListReserveFundEntriesUseCase = exports.GetReserveFundEntryUseCase = exports.CreateReserveFundEntryUseCase = exports.DeleteCouponUseCase = exports.UpdateCouponUseCase = exports.ListCouponsByMonthlyFeeUseCase = exports.ListCouponsUseCase = exports.GetCouponUseCase = exports.CreateCouponUseCase = exports.CancelMonthlyFeeUseCase = exports.MarkMonthlyFeePaidUseCase = exports.IssueMonthlyFeeUseCase = exports.DeleteMonthlyFeeUseCase = exports.UpdateMonthlyFeeUseCase = exports.ListMonthlyFeesUseCase = exports.GetMonthlyFeeUseCase = exports.CreateMonthlyFeeUseCase = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const monthly_fee_entity_1 = __webpack_require__(57);
const coupon_entity_1 = __webpack_require__(58);
const reserve_fund_entry_entity_1 = __webpack_require__(59);
const billing_mock_repository_1 = __webpack_require__(62);
const billing_dtos_1 = __webpack_require__(60);
// Monthly Fee Use Cases
let CreateMonthlyFeeUseCase = class CreateMonthlyFeeUseCase {
    constructor(billingRepository) {
        this.billingRepository = billingRepository;
    }
    async execute(dto, createdBy) {
        const monthlyFee = monthly_fee_entity_1.MonthlyFee.create(dto.unitId, dto.period, dto.amount, dto.currency, new Date(dto.dueDate), createdBy);
        const saved = await this.billingRepository.createMonthlyFee(monthlyFee);
        return billing_dtos_1.MonthlyFeeResponseDto.fromDomain(saved);
    }
};
exports.CreateMonthlyFeeUseCase = CreateMonthlyFeeUseCase;
exports.CreateMonthlyFeeUseCase = CreateMonthlyFeeUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(billing_mock_repository_1.BILLING_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_a = typeof billing_mock_repository_1.IBillingRepository !== "undefined" && billing_mock_repository_1.IBillingRepository) === "function" ? _a : Object])
], CreateMonthlyFeeUseCase);
let GetMonthlyFeeUseCase = class GetMonthlyFeeUseCase {
    constructor(billingRepository) {
        this.billingRepository = billingRepository;
    }
    async execute(id) {
        const monthlyFee = await this.billingRepository.findMonthlyFeeById(id);
        if (!monthlyFee)
            throw new common_1.NotFoundException('Monthly fee not found');
        return billing_dtos_1.MonthlyFeeResponseDto.fromDomain(monthlyFee);
    }
};
exports.GetMonthlyFeeUseCase = GetMonthlyFeeUseCase;
exports.GetMonthlyFeeUseCase = GetMonthlyFeeUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(billing_mock_repository_1.BILLING_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_b = typeof billing_mock_repository_1.IBillingRepository !== "undefined" && billing_mock_repository_1.IBillingRepository) === "function" ? _b : Object])
], GetMonthlyFeeUseCase);
let ListMonthlyFeesUseCase = class ListMonthlyFeesUseCase {
    constructor(billingRepository) {
        this.billingRepository = billingRepository;
    }
    async execute(page = 1, pageSize = 20, filters) {
        const { monthlyFees, total } = await this.billingRepository.findAllMonthlyFees(page, pageSize, filters);
        const dtos = monthlyFees.map(mf => billing_dtos_1.MonthlyFeeResponseDto.fromDomain(mf));
        return new billing_dtos_1.PaginatedMonthlyFeesDto(dtos, page, pageSize, total);
    }
};
exports.ListMonthlyFeesUseCase = ListMonthlyFeesUseCase;
exports.ListMonthlyFeesUseCase = ListMonthlyFeesUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(billing_mock_repository_1.BILLING_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_c = typeof billing_mock_repository_1.IBillingRepository !== "undefined" && billing_mock_repository_1.IBillingRepository) === "function" ? _c : Object])
], ListMonthlyFeesUseCase);
let UpdateMonthlyFeeUseCase = class UpdateMonthlyFeeUseCase {
    constructor(billingRepository) {
        this.billingRepository = billingRepository;
    }
    async execute(id, dto, updatedBy) {
        const monthlyFee = await this.billingRepository.findMonthlyFeeById(id);
        if (!monthlyFee)
            throw new common_1.NotFoundException('Monthly fee not found');
        const updated = monthlyFee.update(dto.amount || monthlyFee.amount, dto.currency || monthlyFee.currency, dto.dueDate ? new Date(dto.dueDate) : monthlyFee.dueDate, updatedBy);
        const saved = await this.billingRepository.updateMonthlyFee(updated);
        return billing_dtos_1.MonthlyFeeResponseDto.fromDomain(saved);
    }
};
exports.UpdateMonthlyFeeUseCase = UpdateMonthlyFeeUseCase;
exports.UpdateMonthlyFeeUseCase = UpdateMonthlyFeeUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(billing_mock_repository_1.BILLING_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_d = typeof billing_mock_repository_1.IBillingRepository !== "undefined" && billing_mock_repository_1.IBillingRepository) === "function" ? _d : Object])
], UpdateMonthlyFeeUseCase);
let DeleteMonthlyFeeUseCase = class DeleteMonthlyFeeUseCase {
    constructor(billingRepository) {
        this.billingRepository = billingRepository;
    }
    async execute(id, deletedBy) {
        const monthlyFee = await this.billingRepository.findMonthlyFeeById(id);
        if (!monthlyFee)
            throw new common_1.NotFoundException('Monthly fee not found');
        await this.billingRepository.deleteMonthlyFee(id, deletedBy);
    }
};
exports.DeleteMonthlyFeeUseCase = DeleteMonthlyFeeUseCase;
exports.DeleteMonthlyFeeUseCase = DeleteMonthlyFeeUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(billing_mock_repository_1.BILLING_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_e = typeof billing_mock_repository_1.IBillingRepository !== "undefined" && billing_mock_repository_1.IBillingRepository) === "function" ? _e : Object])
], DeleteMonthlyFeeUseCase);
let IssueMonthlyFeeUseCase = class IssueMonthlyFeeUseCase {
    constructor(billingRepository) {
        this.billingRepository = billingRepository;
    }
    async execute(id, updatedBy) {
        const monthlyFee = await this.billingRepository.findMonthlyFeeById(id);
        if (!monthlyFee)
            throw new common_1.NotFoundException('Monthly fee not found');
        const issued = monthlyFee.issue(updatedBy);
        const saved = await this.billingRepository.updateMonthlyFee(issued);
        return billing_dtos_1.MonthlyFeeResponseDto.fromDomain(saved);
    }
};
exports.IssueMonthlyFeeUseCase = IssueMonthlyFeeUseCase;
exports.IssueMonthlyFeeUseCase = IssueMonthlyFeeUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(billing_mock_repository_1.BILLING_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_f = typeof billing_mock_repository_1.IBillingRepository !== "undefined" && billing_mock_repository_1.IBillingRepository) === "function" ? _f : Object])
], IssueMonthlyFeeUseCase);
let MarkMonthlyFeePaidUseCase = class MarkMonthlyFeePaidUseCase {
    constructor(billingRepository) {
        this.billingRepository = billingRepository;
    }
    async execute(id, updatedBy) {
        const monthlyFee = await this.billingRepository.findMonthlyFeeById(id);
        if (!monthlyFee)
            throw new common_1.NotFoundException('Monthly fee not found');
        const paid = monthlyFee.markPaid(updatedBy);
        const saved = await this.billingRepository.updateMonthlyFee(paid);
        return billing_dtos_1.MonthlyFeeResponseDto.fromDomain(saved);
    }
};
exports.MarkMonthlyFeePaidUseCase = MarkMonthlyFeePaidUseCase;
exports.MarkMonthlyFeePaidUseCase = MarkMonthlyFeePaidUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(billing_mock_repository_1.BILLING_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_g = typeof billing_mock_repository_1.IBillingRepository !== "undefined" && billing_mock_repository_1.IBillingRepository) === "function" ? _g : Object])
], MarkMonthlyFeePaidUseCase);
let CancelMonthlyFeeUseCase = class CancelMonthlyFeeUseCase {
    constructor(billingRepository) {
        this.billingRepository = billingRepository;
    }
    async execute(id, updatedBy) {
        const monthlyFee = await this.billingRepository.findMonthlyFeeById(id);
        if (!monthlyFee)
            throw new common_1.NotFoundException('Monthly fee not found');
        const cancelled = monthlyFee.cancel(updatedBy);
        const saved = await this.billingRepository.updateMonthlyFee(cancelled);
        return billing_dtos_1.MonthlyFeeResponseDto.fromDomain(saved);
    }
};
exports.CancelMonthlyFeeUseCase = CancelMonthlyFeeUseCase;
exports.CancelMonthlyFeeUseCase = CancelMonthlyFeeUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(billing_mock_repository_1.BILLING_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_h = typeof billing_mock_repository_1.IBillingRepository !== "undefined" && billing_mock_repository_1.IBillingRepository) === "function" ? _h : Object])
], CancelMonthlyFeeUseCase);
// Coupon Use Cases
let CreateCouponUseCase = class CreateCouponUseCase {
    constructor(billingRepository) {
        this.billingRepository = billingRepository;
    }
    async execute(dto, createdBy) {
        const coupon = coupon_entity_1.Coupon.create(dto.monthlyFeeId, dto.couponNumber, dto.amount, new Date(dto.dueDate), createdBy, dto.barcode, dto.description);
        const saved = await this.billingRepository.createCoupon(coupon);
        return billing_dtos_1.CouponResponseDto.fromDomain(saved);
    }
};
exports.CreateCouponUseCase = CreateCouponUseCase;
exports.CreateCouponUseCase = CreateCouponUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(billing_mock_repository_1.BILLING_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_j = typeof billing_mock_repository_1.IBillingRepository !== "undefined" && billing_mock_repository_1.IBillingRepository) === "function" ? _j : Object])
], CreateCouponUseCase);
let GetCouponUseCase = class GetCouponUseCase {
    constructor(billingRepository) {
        this.billingRepository = billingRepository;
    }
    async execute(id) {
        const coupon = await this.billingRepository.findCouponById(id);
        if (!coupon)
            throw new common_1.NotFoundException('Coupon not found');
        return billing_dtos_1.CouponResponseDto.fromDomain(coupon);
    }
};
exports.GetCouponUseCase = GetCouponUseCase;
exports.GetCouponUseCase = GetCouponUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(billing_mock_repository_1.BILLING_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_k = typeof billing_mock_repository_1.IBillingRepository !== "undefined" && billing_mock_repository_1.IBillingRepository) === "function" ? _k : Object])
], GetCouponUseCase);
let ListCouponsUseCase = class ListCouponsUseCase {
    constructor(billingRepository) {
        this.billingRepository = billingRepository;
    }
    async execute(page = 1, pageSize = 20, filters) {
        const { coupons, total } = await this.billingRepository.findAllCoupons(page, pageSize, filters);
        const dtos = coupons.map(c => billing_dtos_1.CouponResponseDto.fromDomain(c));
        return new billing_dtos_1.PaginatedCouponsDto(dtos, page, pageSize, total);
    }
};
exports.ListCouponsUseCase = ListCouponsUseCase;
exports.ListCouponsUseCase = ListCouponsUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(billing_mock_repository_1.BILLING_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_l = typeof billing_mock_repository_1.IBillingRepository !== "undefined" && billing_mock_repository_1.IBillingRepository) === "function" ? _l : Object])
], ListCouponsUseCase);
let ListCouponsByMonthlyFeeUseCase = class ListCouponsByMonthlyFeeUseCase {
    constructor(billingRepository) {
        this.billingRepository = billingRepository;
    }
    async execute(monthlyFeeId) {
        const coupons = await this.billingRepository.findCouponsByMonthlyFeeId(monthlyFeeId);
        return coupons.map(c => billing_dtos_1.CouponResponseDto.fromDomain(c));
    }
};
exports.ListCouponsByMonthlyFeeUseCase = ListCouponsByMonthlyFeeUseCase;
exports.ListCouponsByMonthlyFeeUseCase = ListCouponsByMonthlyFeeUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(billing_mock_repository_1.BILLING_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_m = typeof billing_mock_repository_1.IBillingRepository !== "undefined" && billing_mock_repository_1.IBillingRepository) === "function" ? _m : Object])
], ListCouponsByMonthlyFeeUseCase);
let UpdateCouponUseCase = class UpdateCouponUseCase {
    constructor(billingRepository) {
        this.billingRepository = billingRepository;
    }
    async execute(id, dto, updatedBy) {
        const coupon = await this.billingRepository.findCouponById(id);
        if (!coupon)
            throw new common_1.NotFoundException('Coupon not found');
        const updated = coupon.update(dto.couponNumber || coupon.couponNumber, dto.amount || coupon.amount, dto.dueDate ? new Date(dto.dueDate) : coupon.dueDate, updatedBy, dto.barcode, dto.description);
        const saved = await this.billingRepository.updateCoupon(updated);
        return billing_dtos_1.CouponResponseDto.fromDomain(saved);
    }
};
exports.UpdateCouponUseCase = UpdateCouponUseCase;
exports.UpdateCouponUseCase = UpdateCouponUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(billing_mock_repository_1.BILLING_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_o = typeof billing_mock_repository_1.IBillingRepository !== "undefined" && billing_mock_repository_1.IBillingRepository) === "function" ? _o : Object])
], UpdateCouponUseCase);
let DeleteCouponUseCase = class DeleteCouponUseCase {
    constructor(billingRepository) {
        this.billingRepository = billingRepository;
    }
    async execute(id, deletedBy) {
        const coupon = await this.billingRepository.findCouponById(id);
        if (!coupon)
            throw new common_1.NotFoundException('Coupon not found');
        await this.billingRepository.deleteCoupon(id, deletedBy);
    }
};
exports.DeleteCouponUseCase = DeleteCouponUseCase;
exports.DeleteCouponUseCase = DeleteCouponUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(billing_mock_repository_1.BILLING_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_p = typeof billing_mock_repository_1.IBillingRepository !== "undefined" && billing_mock_repository_1.IBillingRepository) === "function" ? _p : Object])
], DeleteCouponUseCase);
// Reserve Fund Entry Use Cases
let CreateReserveFundEntryUseCase = class CreateReserveFundEntryUseCase {
    constructor(billingRepository) {
        this.billingRepository = billingRepository;
    }
    async execute(dto, createdBy) {
        const entry = reserve_fund_entry_entity_1.ReserveFundEntry.create(dto.consortiumId, dto.type, dto.amount, dto.description, new Date(dto.date), createdBy);
        const saved = await this.billingRepository.createReserveFundEntry(entry);
        return billing_dtos_1.ReserveFundEntryResponseDto.fromDomain(saved);
    }
};
exports.CreateReserveFundEntryUseCase = CreateReserveFundEntryUseCase;
exports.CreateReserveFundEntryUseCase = CreateReserveFundEntryUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(billing_mock_repository_1.BILLING_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_q = typeof billing_mock_repository_1.IBillingRepository !== "undefined" && billing_mock_repository_1.IBillingRepository) === "function" ? _q : Object])
], CreateReserveFundEntryUseCase);
let GetReserveFundEntryUseCase = class GetReserveFundEntryUseCase {
    constructor(billingRepository) {
        this.billingRepository = billingRepository;
    }
    async execute(id) {
        const entry = await this.billingRepository.findReserveFundEntryById(id);
        if (!entry)
            throw new common_1.NotFoundException('Reserve fund entry not found');
        return billing_dtos_1.ReserveFundEntryResponseDto.fromDomain(entry);
    }
};
exports.GetReserveFundEntryUseCase = GetReserveFundEntryUseCase;
exports.GetReserveFundEntryUseCase = GetReserveFundEntryUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(billing_mock_repository_1.BILLING_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_r = typeof billing_mock_repository_1.IBillingRepository !== "undefined" && billing_mock_repository_1.IBillingRepository) === "function" ? _r : Object])
], GetReserveFundEntryUseCase);
let ListReserveFundEntriesUseCase = class ListReserveFundEntriesUseCase {
    constructor(billingRepository) {
        this.billingRepository = billingRepository;
    }
    async execute(page = 1, pageSize = 20, filters) {
        const { entries, total } = await this.billingRepository.findAllReserveFundEntries(page, pageSize, filters);
        const dtos = entries.map(e => billing_dtos_1.ReserveFundEntryResponseDto.fromDomain(e));
        return new billing_dtos_1.PaginatedReserveFundEntriesDto(dtos, page, pageSize, total);
    }
};
exports.ListReserveFundEntriesUseCase = ListReserveFundEntriesUseCase;
exports.ListReserveFundEntriesUseCase = ListReserveFundEntriesUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(billing_mock_repository_1.BILLING_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_s = typeof billing_mock_repository_1.IBillingRepository !== "undefined" && billing_mock_repository_1.IBillingRepository) === "function" ? _s : Object])
], ListReserveFundEntriesUseCase);
let UpdateReserveFundEntryUseCase = class UpdateReserveFundEntryUseCase {
    constructor(billingRepository) {
        this.billingRepository = billingRepository;
    }
    async execute(id, dto, updatedBy) {
        const entry = await this.billingRepository.findReserveFundEntryById(id);
        if (!entry)
            throw new common_1.NotFoundException('Reserve fund entry not found');
        const updated = entry.update(dto.type || entry.type, dto.amount || entry.amount, dto.description || entry.description, dto.date ? new Date(dto.date) : entry.date, updatedBy);
        const saved = await this.billingRepository.updateReserveFundEntry(updated);
        return billing_dtos_1.ReserveFundEntryResponseDto.fromDomain(saved);
    }
};
exports.UpdateReserveFundEntryUseCase = UpdateReserveFundEntryUseCase;
exports.UpdateReserveFundEntryUseCase = UpdateReserveFundEntryUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(billing_mock_repository_1.BILLING_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_t = typeof billing_mock_repository_1.IBillingRepository !== "undefined" && billing_mock_repository_1.IBillingRepository) === "function" ? _t : Object])
], UpdateReserveFundEntryUseCase);
let DeleteReserveFundEntryUseCase = class DeleteReserveFundEntryUseCase {
    constructor(billingRepository) {
        this.billingRepository = billingRepository;
    }
    async execute(id, deletedBy) {
        const entry = await this.billingRepository.findReserveFundEntryById(id);
        if (!entry)
            throw new common_1.NotFoundException('Reserve fund entry not found');
        await this.billingRepository.deleteReserveFundEntry(id, deletedBy);
    }
};
exports.DeleteReserveFundEntryUseCase = DeleteReserveFundEntryUseCase;
exports.DeleteReserveFundEntryUseCase = DeleteReserveFundEntryUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(billing_mock_repository_1.BILLING_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_u = typeof billing_mock_repository_1.IBillingRepository !== "undefined" && billing_mock_repository_1.IBillingRepository) === "function" ? _u : Object])
], DeleteReserveFundEntryUseCase);
let GetReserveFundSummaryUseCase = class GetReserveFundSummaryUseCase {
    constructor(billingRepository) {
        this.billingRepository = billingRepository;
    }
    async execute(consortiumId, dateFrom, dateTo) {
        const { totalIncome, totalExpenses } = await this.billingRepository.getReserveFundSummary(consortiumId, dateFrom ? new Date(dateFrom) : undefined, dateTo ? new Date(dateTo) : undefined);
        const period = dateFrom && dateTo ? `${dateFrom} to ${dateTo}` : 'All time';
        return new billing_dtos_1.ReserveFundSummaryDto(consortiumId, totalIncome, totalExpenses, period);
    }
};
exports.GetReserveFundSummaryUseCase = GetReserveFundSummaryUseCase;
exports.GetReserveFundSummaryUseCase = GetReserveFundSummaryUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(billing_mock_repository_1.BILLING_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_v = typeof billing_mock_repository_1.IBillingRepository !== "undefined" && billing_mock_repository_1.IBillingRepository) === "function" ? _v : Object])
], GetReserveFundSummaryUseCase);


/***/ }),
/* 62 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.BillingMockRepository = exports.BILLING_REPOSITORY_TOKEN = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const monthly_fee_entity_1 = __webpack_require__(57);
const coupon_entity_1 = __webpack_require__(58);
const reserve_fund_entry_entity_1 = __webpack_require__(59);
exports.BILLING_REPOSITORY_TOKEN = 'BILLING_REPOSITORY';
let BillingMockRepository = class BillingMockRepository {
    constructor() {
        this.monthlyFees = [];
        this.coupons = [];
        this.reserveFundEntries = [];
        // Initialize with seed data
        const now = new Date();
        const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        const currentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        // Create some monthly fees
        this.monthlyFees = [
            monthly_fee_entity_1.MonthlyFee.create('unit-mock-1', '2025-08', 50000, monthly_fee_entity_1.Currency.ARS, new Date('2025-09-10'), 'system'),
            monthly_fee_entity_1.MonthlyFee.create('unit-mock-2', '2025-08', 45000, monthly_fee_entity_1.Currency.ARS, new Date('2025-09-10'), 'system'),
            monthly_fee_entity_1.MonthlyFee.create('unit-mock-1', '2025-09', 52000, monthly_fee_entity_1.Currency.ARS, new Date('2025-10-10'), 'system'),
        ];
        // Issue some fees
        this.monthlyFees[0] = this.monthlyFees[0].issue('system').markPaid('system');
        this.monthlyFees[1] = this.monthlyFees[1].issue('system');
        // Create some coupons
        this.coupons = [
            coupon_entity_1.Coupon.create(this.monthlyFees[0].id, 'C-001-2025-08', 50000, new Date('2025-09-10'), 'system', '123456789', 'Expensas Agosto 2025'),
            coupon_entity_1.Coupon.create(this.monthlyFees[1].id, 'C-002-2025-08', 45000, new Date('2025-09-10'), 'system', '123456790', 'Expensas Agosto 2025'),
        ];
        // Create some reserve fund entries
        this.reserveFundEntries = [
            reserve_fund_entry_entity_1.ReserveFundEntry.create('consortium-mock-1', reserve_fund_entry_entity_1.ReserveFundEntryType.INCOME, 100000, 'Ingreso inicial', lastMonth, 'system'),
            reserve_fund_entry_entity_1.ReserveFundEntry.create('consortium-mock-1', reserve_fund_entry_entity_1.ReserveFundEntryType.EXPENSE, 25000, 'Reparación ascensor', currentMonth, 'system'),
            reserve_fund_entry_entity_1.ReserveFundEntry.create('consortium-mock-1', reserve_fund_entry_entity_1.ReserveFundEntryType.INCOME, 50000, 'Multa por ruidos molestos', currentMonth, 'system'),
        ];
    }
    // Monthly Fee methods
    async findMonthlyFeeById(id) {
        return this.monthlyFees.find(mf => mf.id === id && !mf.isDeleted()) || null;
    }
    async findAllMonthlyFees(page, pageSize, filters) {
        let filteredFees = this.monthlyFees.filter(mf => !mf.isDeleted());
        if (filters?.period) {
            filteredFees = filteredFees.filter(mf => mf.period === filters.period);
        }
        if (filters?.unitId) {
            filteredFees = filteredFees.filter(mf => mf.unitId === filters.unitId);
        }
        if (filters?.status) {
            filteredFees = filteredFees.filter(mf => mf.status === filters.status);
        }
        if (filters?.currency) {
            filteredFees = filteredFees.filter(mf => mf.currency === filters.currency);
        }
        const total = filteredFees.length;
        const startIndex = (page - 1) * pageSize;
        const endIndex = startIndex + pageSize;
        const paginatedFees = filteredFees.slice(startIndex, endIndex);
        return { monthlyFees: paginatedFees, total };
    }
    async createMonthlyFee(monthlyFee) {
        this.monthlyFees.push(monthlyFee);
        return monthlyFee;
    }
    async updateMonthlyFee(monthlyFee) {
        const index = this.monthlyFees.findIndex(mf => mf.id === monthlyFee.id);
        if (index >= 0) {
            this.monthlyFees[index] = monthlyFee;
        }
        return monthlyFee;
    }
    async deleteMonthlyFee(id, deletedBy) {
        const index = this.monthlyFees.findIndex(mf => mf.id === id);
        if (index >= 0) {
            this.monthlyFees[index] = this.monthlyFees[index].softDelete(deletedBy);
        }
    }
    // Coupon methods
    async findCouponById(id) {
        return this.coupons.find(c => c.id === id && !c.isDeleted()) || null;
    }
    async findAllCoupons(page, pageSize, filters) {
        let filteredCoupons = this.coupons.filter(c => !c.isDeleted());
        if (filters?.monthlyFeeId) {
            filteredCoupons = filteredCoupons.filter(c => c.monthlyFeeId === filters.monthlyFeeId);
        }
        if (filters?.dueFrom) {
            filteredCoupons = filteredCoupons.filter(c => c.dueDate >= new Date(filters.dueFrom));
        }
        if (filters?.dueTo) {
            filteredCoupons = filteredCoupons.filter(c => c.dueDate <= new Date(filters.dueTo));
        }
        const total = filteredCoupons.length;
        const startIndex = (page - 1) * pageSize;
        const endIndex = startIndex + pageSize;
        const paginatedCoupons = filteredCoupons.slice(startIndex, endIndex);
        return { coupons: paginatedCoupons, total };
    }
    async findCouponsByMonthlyFeeId(monthlyFeeId) {
        return this.coupons.filter(c => c.monthlyFeeId === monthlyFeeId && !c.isDeleted());
    }
    async createCoupon(coupon) {
        this.coupons.push(coupon);
        return coupon;
    }
    async updateCoupon(coupon) {
        const index = this.coupons.findIndex(c => c.id === coupon.id);
        if (index >= 0) {
            this.coupons[index] = coupon;
        }
        return coupon;
    }
    async deleteCoupon(id, deletedBy) {
        const index = this.coupons.findIndex(c => c.id === id);
        if (index >= 0) {
            this.coupons[index] = this.coupons[index].softDelete(deletedBy);
        }
    }
    // Reserve Fund Entry methods
    async findReserveFundEntryById(id) {
        return this.reserveFundEntries.find(e => e.id === id && !e.isDeleted()) || null;
    }
    async findAllReserveFundEntries(page, pageSize, filters) {
        let filteredEntries = this.reserveFundEntries.filter(e => !e.isDeleted());
        if (filters?.consortiumId) {
            filteredEntries = filteredEntries.filter(e => e.consortiumId === filters.consortiumId);
        }
        if (filters?.type) {
            filteredEntries = filteredEntries.filter(e => e.type === filters.type);
        }
        if (filters?.dateFrom) {
            filteredEntries = filteredEntries.filter(e => e.date >= new Date(filters.dateFrom));
        }
        if (filters?.dateTo) {
            filteredEntries = filteredEntries.filter(e => e.date <= new Date(filters.dateTo));
        }
        const total = filteredEntries.length;
        const startIndex = (page - 1) * pageSize;
        const endIndex = startIndex + pageSize;
        const paginatedEntries = filteredEntries.slice(startIndex, endIndex);
        return { entries: paginatedEntries, total };
    }
    async createReserveFundEntry(entry) {
        this.reserveFundEntries.push(entry);
        return entry;
    }
    async updateReserveFundEntry(entry) {
        const index = this.reserveFundEntries.findIndex(e => e.id === entry.id);
        if (index >= 0) {
            this.reserveFundEntries[index] = entry;
        }
        return entry;
    }
    async deleteReserveFundEntry(id, deletedBy) {
        const index = this.reserveFundEntries.findIndex(e => e.id === id);
        if (index >= 0) {
            this.reserveFundEntries[index] = this.reserveFundEntries[index].softDelete(deletedBy);
        }
    }
    async getReserveFundSummary(consortiumId, dateFrom, dateTo) {
        let entries = this.reserveFundEntries.filter(e => e.consortiumId === consortiumId && !e.isDeleted());
        if (dateFrom) {
            entries = entries.filter(e => e.date >= dateFrom);
        }
        if (dateTo) {
            entries = entries.filter(e => e.date <= dateTo);
        }
        const totalIncome = entries
            .filter(e => e.type === reserve_fund_entry_entity_1.ReserveFundEntryType.INCOME)
            .reduce((sum, e) => sum + e.amount, 0);
        const totalExpenses = entries
            .filter(e => e.type === reserve_fund_entry_entity_1.ReserveFundEntryType.EXPENSE)
            .reduce((sum, e) => sum + e.amount, 0);
        return { totalIncome, totalExpenses };
    }
};
exports.BillingMockRepository = BillingMockRepository;
exports.BillingMockRepository = BillingMockRepository = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__metadata("design:paramtypes", [])
], BillingMockRepository);


/***/ }),
/* 63 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _0, _1, _2, _3, _4, _5, _6, _7, _8, _9, _10, _11, _12, _13, _14, _15, _16, _17, _18, _19, _20, _21, _22, _23, _24;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.MonthlyFeeCouponsController = exports.ReserveFundEntryController = exports.CouponController = exports.MonthlyFeeController = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const authz_1 = __webpack_require__(10);
const billing_1 = __webpack_require__(56);
// Monthly Fees Controller
let MonthlyFeeController = class MonthlyFeeController {
    constructor(createMonthlyFeeUseCase, getMonthlyFeeUseCase, listMonthlyFeesUseCase, updateMonthlyFeeUseCase, deleteMonthlyFeeUseCase, issueMonthlyFeeUseCase, markMonthlyFeePaidUseCase, cancelMonthlyFeeUseCase) {
        this.createMonthlyFeeUseCase = createMonthlyFeeUseCase;
        this.getMonthlyFeeUseCase = getMonthlyFeeUseCase;
        this.listMonthlyFeesUseCase = listMonthlyFeesUseCase;
        this.updateMonthlyFeeUseCase = updateMonthlyFeeUseCase;
        this.deleteMonthlyFeeUseCase = deleteMonthlyFeeUseCase;
        this.issueMonthlyFeeUseCase = issueMonthlyFeeUseCase;
        this.markMonthlyFeePaidUseCase = markMonthlyFeePaidUseCase;
        this.cancelMonthlyFeeUseCase = cancelMonthlyFeeUseCase;
    }
    async createMonthlyFee(dto, req) {
        return this.createMonthlyFeeUseCase.execute(dto, req.user.sub);
    }
    async getMonthlyFees(page, pageSize, period, unitId, status, currency) {
        const pageNum = page ? parseInt(page, 10) : 1;
        const pageSizeNum = pageSize ? parseInt(pageSize, 10) : 20;
        const filters = {
            ...(period && { period }),
            ...(unitId && { unitId }),
            ...(status && { status }),
            ...(currency && { currency }),
        };
        return this.listMonthlyFeesUseCase.execute(pageNum, pageSizeNum, filters);
    }
    async getMonthlyFee(id) {
        return this.getMonthlyFeeUseCase.execute(id);
    }
    async updateMonthlyFee(id, dto, req) {
        return this.updateMonthlyFeeUseCase.execute(id, dto, req.user.sub);
    }
    async deleteMonthlyFee(id, req) {
        return this.deleteMonthlyFeeUseCase.execute(id, req.user.sub);
    }
    async issueMonthlyFee(id, req) {
        return this.issueMonthlyFeeUseCase.execute(id, req.user.sub);
    }
    async markMonthlyFeePaid(id, req) {
        return this.markMonthlyFeePaidUseCase.execute(id, req.user.sub);
    }
    async cancelMonthlyFee(id, req) {
        return this.cancelMonthlyFeeUseCase.execute(id, req.user.sub);
    }
};
exports.MonthlyFeeController = MonthlyFeeController;
tslib_1.__decorate([
    (0, common_1.Post)(),
    tslib_1.__param(0, (0, common_1.Body)()),
    tslib_1.__param(1, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [typeof (_j = typeof billing_1.CreateMonthlyFeeDto !== "undefined" && billing_1.CreateMonthlyFeeDto) === "function" ? _j : Object, Object]),
    tslib_1.__metadata("design:returntype", typeof (_k = typeof Promise !== "undefined" && Promise) === "function" ? _k : Object)
], MonthlyFeeController.prototype, "createMonthlyFee", null);
tslib_1.__decorate([
    (0, common_1.Get)(),
    tslib_1.__param(0, (0, common_1.Query)('page')),
    tslib_1.__param(1, (0, common_1.Query)('pageSize')),
    tslib_1.__param(2, (0, common_1.Query)('period')),
    tslib_1.__param(3, (0, common_1.Query)('unitId')),
    tslib_1.__param(4, (0, common_1.Query)('status')),
    tslib_1.__param(5, (0, common_1.Query)('currency')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, String, String, String, typeof (_l = typeof billing_1.MonthlyFeeStatus !== "undefined" && billing_1.MonthlyFeeStatus) === "function" ? _l : Object, typeof (_m = typeof billing_1.Currency !== "undefined" && billing_1.Currency) === "function" ? _m : Object]),
    tslib_1.__metadata("design:returntype", typeof (_o = typeof Promise !== "undefined" && Promise) === "function" ? _o : Object)
], MonthlyFeeController.prototype, "getMonthlyFees", null);
tslib_1.__decorate([
    (0, common_1.Get)(':id'),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String]),
    tslib_1.__metadata("design:returntype", typeof (_p = typeof Promise !== "undefined" && Promise) === "function" ? _p : Object)
], MonthlyFeeController.prototype, "getMonthlyFee", null);
tslib_1.__decorate([
    (0, common_1.Patch)(':id'),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__param(1, (0, common_1.Body)()),
    tslib_1.__param(2, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, typeof (_q = typeof billing_1.UpdateMonthlyFeeDto !== "undefined" && billing_1.UpdateMonthlyFeeDto) === "function" ? _q : Object, Object]),
    tslib_1.__metadata("design:returntype", typeof (_r = typeof Promise !== "undefined" && Promise) === "function" ? _r : Object)
], MonthlyFeeController.prototype, "updateMonthlyFee", null);
tslib_1.__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__param(1, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, Object]),
    tslib_1.__metadata("design:returntype", typeof (_s = typeof Promise !== "undefined" && Promise) === "function" ? _s : Object)
], MonthlyFeeController.prototype, "deleteMonthlyFee", null);
tslib_1.__decorate([
    (0, common_1.Post)(':id/issue'),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__param(1, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, Object]),
    tslib_1.__metadata("design:returntype", typeof (_t = typeof Promise !== "undefined" && Promise) === "function" ? _t : Object)
], MonthlyFeeController.prototype, "issueMonthlyFee", null);
tslib_1.__decorate([
    (0, common_1.Post)(':id/mark-paid'),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__param(1, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, Object]),
    tslib_1.__metadata("design:returntype", typeof (_u = typeof Promise !== "undefined" && Promise) === "function" ? _u : Object)
], MonthlyFeeController.prototype, "markMonthlyFeePaid", null);
tslib_1.__decorate([
    (0, common_1.Post)(':id/cancel'),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__param(1, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, Object]),
    tslib_1.__metadata("design:returntype", typeof (_v = typeof Promise !== "undefined" && Promise) === "function" ? _v : Object)
], MonthlyFeeController.prototype, "cancelMonthlyFee", null);
exports.MonthlyFeeController = MonthlyFeeController = tslib_1.__decorate([
    (0, common_1.Controller)('billing/monthly-fees'),
    (0, common_1.UseGuards)(authz_1.JwtAuthGuard, authz_1.RolesGuard),
    (0, authz_1.Roles)(authz_1.UserRole.SUPERADMIN, authz_1.UserRole.ADMIN),
    tslib_1.__metadata("design:paramtypes", [typeof (_a = typeof billing_1.CreateMonthlyFeeUseCase !== "undefined" && billing_1.CreateMonthlyFeeUseCase) === "function" ? _a : Object, typeof (_b = typeof billing_1.GetMonthlyFeeUseCase !== "undefined" && billing_1.GetMonthlyFeeUseCase) === "function" ? _b : Object, typeof (_c = typeof billing_1.ListMonthlyFeesUseCase !== "undefined" && billing_1.ListMonthlyFeesUseCase) === "function" ? _c : Object, typeof (_d = typeof billing_1.UpdateMonthlyFeeUseCase !== "undefined" && billing_1.UpdateMonthlyFeeUseCase) === "function" ? _d : Object, typeof (_e = typeof billing_1.DeleteMonthlyFeeUseCase !== "undefined" && billing_1.DeleteMonthlyFeeUseCase) === "function" ? _e : Object, typeof (_f = typeof billing_1.IssueMonthlyFeeUseCase !== "undefined" && billing_1.IssueMonthlyFeeUseCase) === "function" ? _f : Object, typeof (_g = typeof billing_1.MarkMonthlyFeePaidUseCase !== "undefined" && billing_1.MarkMonthlyFeePaidUseCase) === "function" ? _g : Object, typeof (_h = typeof billing_1.CancelMonthlyFeeUseCase !== "undefined" && billing_1.CancelMonthlyFeeUseCase) === "function" ? _h : Object])
], MonthlyFeeController);
// Coupons Controller
let CouponController = class CouponController {
    constructor(createCouponUseCase, getCouponUseCase, listCouponsUseCase, updateCouponUseCase, deleteCouponUseCase) {
        this.createCouponUseCase = createCouponUseCase;
        this.getCouponUseCase = getCouponUseCase;
        this.listCouponsUseCase = listCouponsUseCase;
        this.updateCouponUseCase = updateCouponUseCase;
        this.deleteCouponUseCase = deleteCouponUseCase;
    }
    async createCoupon(dto, req) {
        return this.createCouponUseCase.execute(dto, req.user.sub);
    }
    async getCoupons(page, pageSize, monthlyFeeId, dueFrom, dueTo) {
        const pageNum = page ? parseInt(page, 10) : 1;
        const pageSizeNum = pageSize ? parseInt(pageSize, 10) : 20;
        const filters = {
            ...(monthlyFeeId && { monthlyFeeId }),
            ...(dueFrom && { dueFrom }),
            ...(dueTo && { dueTo }),
        };
        return this.listCouponsUseCase.execute(pageNum, pageSizeNum, filters);
    }
    async getCoupon(id) {
        return this.getCouponUseCase.execute(id);
    }
    async updateCoupon(id, dto, req) {
        return this.updateCouponUseCase.execute(id, dto, req.user.sub);
    }
    async deleteCoupon(id, req) {
        return this.deleteCouponUseCase.execute(id, req.user.sub);
    }
};
exports.CouponController = CouponController;
tslib_1.__decorate([
    (0, common_1.Post)(),
    tslib_1.__param(0, (0, common_1.Body)()),
    tslib_1.__param(1, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [typeof (_1 = typeof billing_1.CreateCouponDto !== "undefined" && billing_1.CreateCouponDto) === "function" ? _1 : Object, Object]),
    tslib_1.__metadata("design:returntype", typeof (_2 = typeof Promise !== "undefined" && Promise) === "function" ? _2 : Object)
], CouponController.prototype, "createCoupon", null);
tslib_1.__decorate([
    (0, common_1.Get)(),
    tslib_1.__param(0, (0, common_1.Query)('page')),
    tslib_1.__param(1, (0, common_1.Query)('pageSize')),
    tslib_1.__param(2, (0, common_1.Query)('monthlyFeeId')),
    tslib_1.__param(3, (0, common_1.Query)('dueFrom')),
    tslib_1.__param(4, (0, common_1.Query)('dueTo')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, String, String, String, String]),
    tslib_1.__metadata("design:returntype", typeof (_3 = typeof Promise !== "undefined" && Promise) === "function" ? _3 : Object)
], CouponController.prototype, "getCoupons", null);
tslib_1.__decorate([
    (0, common_1.Get)(':id'),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String]),
    tslib_1.__metadata("design:returntype", typeof (_4 = typeof Promise !== "undefined" && Promise) === "function" ? _4 : Object)
], CouponController.prototype, "getCoupon", null);
tslib_1.__decorate([
    (0, common_1.Patch)(':id'),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__param(1, (0, common_1.Body)()),
    tslib_1.__param(2, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, typeof (_5 = typeof billing_1.UpdateCouponDto !== "undefined" && billing_1.UpdateCouponDto) === "function" ? _5 : Object, Object]),
    tslib_1.__metadata("design:returntype", typeof (_6 = typeof Promise !== "undefined" && Promise) === "function" ? _6 : Object)
], CouponController.prototype, "updateCoupon", null);
tslib_1.__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__param(1, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, Object]),
    tslib_1.__metadata("design:returntype", typeof (_7 = typeof Promise !== "undefined" && Promise) === "function" ? _7 : Object)
], CouponController.prototype, "deleteCoupon", null);
exports.CouponController = CouponController = tslib_1.__decorate([
    (0, common_1.Controller)('billing/coupons'),
    (0, common_1.UseGuards)(authz_1.JwtAuthGuard, authz_1.RolesGuard),
    (0, authz_1.Roles)(authz_1.UserRole.SUPERADMIN, authz_1.UserRole.ADMIN),
    tslib_1.__metadata("design:paramtypes", [typeof (_w = typeof billing_1.CreateCouponUseCase !== "undefined" && billing_1.CreateCouponUseCase) === "function" ? _w : Object, typeof (_x = typeof billing_1.GetCouponUseCase !== "undefined" && billing_1.GetCouponUseCase) === "function" ? _x : Object, typeof (_y = typeof billing_1.ListCouponsUseCase !== "undefined" && billing_1.ListCouponsUseCase) === "function" ? _y : Object, typeof (_z = typeof billing_1.UpdateCouponUseCase !== "undefined" && billing_1.UpdateCouponUseCase) === "function" ? _z : Object, typeof (_0 = typeof billing_1.DeleteCouponUseCase !== "undefined" && billing_1.DeleteCouponUseCase) === "function" ? _0 : Object])
], CouponController);
// Reserve Fund Entries Controller
let ReserveFundEntryController = class ReserveFundEntryController {
    constructor(createReserveFundEntryUseCase, getReserveFundEntryUseCase, listReserveFundEntriesUseCase, updateReserveFundEntryUseCase, deleteReserveFundEntryUseCase, getReserveFundSummaryUseCase) {
        this.createReserveFundEntryUseCase = createReserveFundEntryUseCase;
        this.getReserveFundEntryUseCase = getReserveFundEntryUseCase;
        this.listReserveFundEntriesUseCase = listReserveFundEntriesUseCase;
        this.updateReserveFundEntryUseCase = updateReserveFundEntryUseCase;
        this.deleteReserveFundEntryUseCase = deleteReserveFundEntryUseCase;
        this.getReserveFundSummaryUseCase = getReserveFundSummaryUseCase;
    }
    async createReserveFundEntry(dto, req) {
        return this.createReserveFundEntryUseCase.execute(dto, req.user.sub);
    }
    async getReserveFundEntries(page, pageSize, consortiumId, type, dateFrom, dateTo) {
        const pageNum = page ? parseInt(page, 10) : 1;
        const pageSizeNum = pageSize ? parseInt(pageSize, 10) : 20;
        const filters = {
            ...(consortiumId && { consortiumId }),
            ...(type && { type }),
            ...(dateFrom && { dateFrom }),
            ...(dateTo && { dateTo }),
        };
        return this.listReserveFundEntriesUseCase.execute(pageNum, pageSizeNum, filters);
    }
    async getReserveFundSummary(consortiumId, dateFrom, dateTo) {
        return this.getReserveFundSummaryUseCase.execute(consortiumId, dateFrom, dateTo);
    }
    async getReserveFundEntry(id) {
        return this.getReserveFundEntryUseCase.execute(id);
    }
    async updateReserveFundEntry(id, dto, req) {
        return this.updateReserveFundEntryUseCase.execute(id, dto, req.user.sub);
    }
    async deleteReserveFundEntry(id, req) {
        return this.deleteReserveFundEntryUseCase.execute(id, req.user.sub);
    }
};
exports.ReserveFundEntryController = ReserveFundEntryController;
tslib_1.__decorate([
    (0, common_1.Post)(),
    tslib_1.__param(0, (0, common_1.Body)()),
    tslib_1.__param(1, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [typeof (_14 = typeof billing_1.CreateReserveFundEntryDto !== "undefined" && billing_1.CreateReserveFundEntryDto) === "function" ? _14 : Object, Object]),
    tslib_1.__metadata("design:returntype", typeof (_15 = typeof Promise !== "undefined" && Promise) === "function" ? _15 : Object)
], ReserveFundEntryController.prototype, "createReserveFundEntry", null);
tslib_1.__decorate([
    (0, common_1.Get)(),
    tslib_1.__param(0, (0, common_1.Query)('page')),
    tslib_1.__param(1, (0, common_1.Query)('pageSize')),
    tslib_1.__param(2, (0, common_1.Query)('consortiumId')),
    tslib_1.__param(3, (0, common_1.Query)('type')),
    tslib_1.__param(4, (0, common_1.Query)('dateFrom')),
    tslib_1.__param(5, (0, common_1.Query)('dateTo')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, String, String, typeof (_16 = typeof billing_1.ReserveFundEntryType !== "undefined" && billing_1.ReserveFundEntryType) === "function" ? _16 : Object, String, String]),
    tslib_1.__metadata("design:returntype", typeof (_17 = typeof Promise !== "undefined" && Promise) === "function" ? _17 : Object)
], ReserveFundEntryController.prototype, "getReserveFundEntries", null);
tslib_1.__decorate([
    (0, common_1.Get)('summary'),
    tslib_1.__param(0, (0, common_1.Query)('consortiumId')),
    tslib_1.__param(1, (0, common_1.Query)('dateFrom')),
    tslib_1.__param(2, (0, common_1.Query)('dateTo')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, String, String]),
    tslib_1.__metadata("design:returntype", typeof (_18 = typeof Promise !== "undefined" && Promise) === "function" ? _18 : Object)
], ReserveFundEntryController.prototype, "getReserveFundSummary", null);
tslib_1.__decorate([
    (0, common_1.Get)(':id'),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String]),
    tslib_1.__metadata("design:returntype", typeof (_19 = typeof Promise !== "undefined" && Promise) === "function" ? _19 : Object)
], ReserveFundEntryController.prototype, "getReserveFundEntry", null);
tslib_1.__decorate([
    (0, common_1.Patch)(':id'),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__param(1, (0, common_1.Body)()),
    tslib_1.__param(2, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, typeof (_20 = typeof billing_1.UpdateReserveFundEntryDto !== "undefined" && billing_1.UpdateReserveFundEntryDto) === "function" ? _20 : Object, Object]),
    tslib_1.__metadata("design:returntype", typeof (_21 = typeof Promise !== "undefined" && Promise) === "function" ? _21 : Object)
], ReserveFundEntryController.prototype, "updateReserveFundEntry", null);
tslib_1.__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__param(1, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, Object]),
    tslib_1.__metadata("design:returntype", typeof (_22 = typeof Promise !== "undefined" && Promise) === "function" ? _22 : Object)
], ReserveFundEntryController.prototype, "deleteReserveFundEntry", null);
exports.ReserveFundEntryController = ReserveFundEntryController = tslib_1.__decorate([
    (0, common_1.Controller)('billing/reserve-fund-entries'),
    (0, common_1.UseGuards)(authz_1.JwtAuthGuard, authz_1.RolesGuard),
    (0, authz_1.Roles)(authz_1.UserRole.SUPERADMIN, authz_1.UserRole.ADMIN),
    tslib_1.__metadata("design:paramtypes", [typeof (_8 = typeof billing_1.CreateReserveFundEntryUseCase !== "undefined" && billing_1.CreateReserveFundEntryUseCase) === "function" ? _8 : Object, typeof (_9 = typeof billing_1.GetReserveFundEntryUseCase !== "undefined" && billing_1.GetReserveFundEntryUseCase) === "function" ? _9 : Object, typeof (_10 = typeof billing_1.ListReserveFundEntriesUseCase !== "undefined" && billing_1.ListReserveFundEntriesUseCase) === "function" ? _10 : Object, typeof (_11 = typeof billing_1.UpdateReserveFundEntryUseCase !== "undefined" && billing_1.UpdateReserveFundEntryUseCase) === "function" ? _11 : Object, typeof (_12 = typeof billing_1.DeleteReserveFundEntryUseCase !== "undefined" && billing_1.DeleteReserveFundEntryUseCase) === "function" ? _12 : Object, typeof (_13 = typeof billing_1.GetReserveFundSummaryUseCase !== "undefined" && billing_1.GetReserveFundSummaryUseCase) === "function" ? _13 : Object])
], ReserveFundEntryController);
// Convenience controllers for relationships
let MonthlyFeeCouponsController = class MonthlyFeeCouponsController {
    constructor(listCouponsByMonthlyFeeUseCase) {
        this.listCouponsByMonthlyFeeUseCase = listCouponsByMonthlyFeeUseCase;
    }
    async getMonthlyFeeCoupons(monthlyFeeId) {
        return this.listCouponsByMonthlyFeeUseCase.execute(monthlyFeeId);
    }
};
exports.MonthlyFeeCouponsController = MonthlyFeeCouponsController;
tslib_1.__decorate([
    (0, common_1.Get)(),
    tslib_1.__param(0, (0, common_1.Param)('monthlyFeeId')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String]),
    tslib_1.__metadata("design:returntype", typeof (_24 = typeof Promise !== "undefined" && Promise) === "function" ? _24 : Object)
], MonthlyFeeCouponsController.prototype, "getMonthlyFeeCoupons", null);
exports.MonthlyFeeCouponsController = MonthlyFeeCouponsController = tslib_1.__decorate([
    (0, common_1.Controller)('billing/monthly-fees/:monthlyFeeId/coupons'),
    (0, common_1.UseGuards)(authz_1.JwtAuthGuard, authz_1.RolesGuard),
    (0, authz_1.Roles)(authz_1.UserRole.SUPERADMIN, authz_1.UserRole.ADMIN),
    tslib_1.__metadata("design:paramtypes", [typeof (_23 = typeof billing_1.ListCouponsByMonthlyFeeUseCase !== "undefined" && billing_1.ListCouponsByMonthlyFeeUseCase) === "function" ? _23 : Object])
], MonthlyFeeCouponsController);


/***/ }),
/* 64 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CommsModule = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const comms_1 = __webpack_require__(65);
const comms_controller_1 = __webpack_require__(70);
let CommsModule = class CommsModule {
};
exports.CommsModule = CommsModule;
exports.CommsModule = CommsModule = tslib_1.__decorate([
    (0, common_1.Module)({
        imports: [],
        controllers: [comms_controller_1.NotificationsController],
        providers: [
            comms_1.CreateNotificationUseCase,
            comms_1.GetNotificationUseCase,
            comms_1.ListNotificationsUseCase,
            comms_1.UpdateNotificationUseCase,
            comms_1.SendNotificationUseCase,
            comms_1.DeleteNotificationUseCase,
            {
                provide: comms_1.COMMS_REPOSITORY_TOKEN,
                useClass: comms_1.CommsMockRepository,
            },
        ],
        exports: [comms_1.COMMS_REPOSITORY_TOKEN],
    })
], CommsModule);


/***/ }),
/* 65 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
const tslib_1 = __webpack_require__(4);
// Domain entities
tslib_1.__exportStar(__webpack_require__(66), exports);
// Application DTOs and Use Cases
tslib_1.__exportStar(__webpack_require__(67), exports);
tslib_1.__exportStar(__webpack_require__(68), exports);
// Infrastructure repository
tslib_1.__exportStar(__webpack_require__(69), exports);


/***/ }),
/* 66 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Notification = exports.NotificationAudience = exports.NotificationStatus = void 0;
var NotificationStatus;
(function (NotificationStatus) {
    NotificationStatus["DRAFT"] = "DRAFT";
    NotificationStatus["SENT"] = "SENT";
    NotificationStatus["CANCELLED"] = "CANCELLED";
})(NotificationStatus || (exports.NotificationStatus = NotificationStatus = {}));
var NotificationAudience;
(function (NotificationAudience) {
    NotificationAudience["ALL"] = "ALL";
    NotificationAudience["CONSORTIUM"] = "CONSORTIUM";
    NotificationAudience["BUILDING"] = "BUILDING";
    NotificationAudience["UNIT"] = "UNIT";
    NotificationAudience["PERSON"] = "PERSON";
})(NotificationAudience || (exports.NotificationAudience = NotificationAudience = {}));
class Notification {
    constructor(id, title, message, status, audience, consortiumId, buildingId, unitId, personId, sentAt, createdAt, updatedAt, createdBy, updatedBy, deletedAt = null) {
        this.id = id;
        this.title = title;
        this.message = message;
        this.status = status;
        this.audience = audience;
        this.consortiumId = consortiumId;
        this.buildingId = buildingId;
        this.unitId = unitId;
        this.personId = personId;
        this.sentAt = sentAt;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.createdBy = createdBy;
        this.updatedBy = updatedBy;
        this.deletedAt = deletedAt;
    }
    static create(title, message, audience, createdBy, consortiumId, buildingId, unitId, personId) {
        const now = new Date();
        return new Notification(`notification-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`, title, message, NotificationStatus.DRAFT, audience, consortiumId || null, buildingId || null, unitId || null, personId || null, null, now, now, createdBy, createdBy);
    }
    update(title, message, audience, updatedBy, consortiumId, buildingId, unitId, personId) {
        if (this.status === NotificationStatus.SENT) {
            throw new Error('Cannot update sent notifications');
        }
        return new Notification(this.id, title, message, this.status, audience, consortiumId !== undefined ? consortiumId : this.consortiumId, buildingId !== undefined ? buildingId : this.buildingId, unitId !== undefined ? unitId : this.unitId, personId !== undefined ? personId : this.personId, this.sentAt, this.createdAt, new Date(), this.createdBy, updatedBy, this.deletedAt);
    }
    send(updatedBy) {
        if (this.status !== NotificationStatus.DRAFT) {
            throw new Error('Only draft notifications can be sent');
        }
        return new Notification(this.id, this.title, this.message, NotificationStatus.SENT, this.audience, this.consortiumId, this.buildingId, this.unitId, this.personId, new Date(), this.createdAt, new Date(), this.createdBy, updatedBy, this.deletedAt);
    }
    cancel(updatedBy) {
        if (this.status === NotificationStatus.SENT) {
            throw new Error('Cannot cancel sent notifications');
        }
        return new Notification(this.id, this.title, this.message, NotificationStatus.CANCELLED, this.audience, this.consortiumId, this.buildingId, this.unitId, this.personId, this.sentAt, this.createdAt, new Date(), this.createdBy, updatedBy, this.deletedAt);
    }
    softDelete(deletedBy) {
        return new Notification(this.id, this.title, this.message, this.status, this.audience, this.consortiumId, this.buildingId, this.unitId, this.personId, this.sentAt, this.createdAt, new Date(), this.createdBy, deletedBy, new Date());
    }
    isDeleted() {
        return this.deletedAt !== null;
    }
    isSent() {
        return this.status === NotificationStatus.SENT;
    }
    canBeModified() {
        return this.status === NotificationStatus.DRAFT;
    }
}
exports.Notification = Notification;


/***/ }),
/* 67 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PaginatedNotificationsDto = exports.NotificationResponseDto = exports.UpdateNotificationDto = exports.CreateNotificationDto = void 0;
const tslib_1 = __webpack_require__(4);
const class_validator_1 = __webpack_require__(9);
const notification_entity_1 = __webpack_require__(66);
class CreateNotificationDto {
}
exports.CreateNotificationDto = CreateNotificationDto;
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    tslib_1.__metadata("design:type", String)
], CreateNotificationDto.prototype, "title", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    tslib_1.__metadata("design:type", String)
], CreateNotificationDto.prototype, "message", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsEnum)(notification_entity_1.NotificationAudience),
    tslib_1.__metadata("design:type", typeof (_a = typeof notification_entity_1.NotificationAudience !== "undefined" && notification_entity_1.NotificationAudience) === "function" ? _a : Object)
], CreateNotificationDto.prototype, "audience", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], CreateNotificationDto.prototype, "consortiumId", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], CreateNotificationDto.prototype, "buildingId", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], CreateNotificationDto.prototype, "unitId", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], CreateNotificationDto.prototype, "personId", void 0);
class UpdateNotificationDto {
}
exports.UpdateNotificationDto = UpdateNotificationDto;
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], UpdateNotificationDto.prototype, "title", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], UpdateNotificationDto.prototype, "message", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsEnum)(notification_entity_1.NotificationAudience),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", typeof (_b = typeof notification_entity_1.NotificationAudience !== "undefined" && notification_entity_1.NotificationAudience) === "function" ? _b : Object)
], UpdateNotificationDto.prototype, "audience", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], UpdateNotificationDto.prototype, "consortiumId", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], UpdateNotificationDto.prototype, "buildingId", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], UpdateNotificationDto.prototype, "unitId", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], UpdateNotificationDto.prototype, "personId", void 0);
class NotificationResponseDto {
    constructor(data) {
        Object.assign(this, data);
    }
    static fromDomain(notification) {
        return new NotificationResponseDto(notification);
    }
}
exports.NotificationResponseDto = NotificationResponseDto;
class PaginatedNotificationsDto {
    constructor(data, page, pageSize, total) {
        this.data = data;
        this.meta = { page, pageSize, total };
    }
}
exports.PaginatedNotificationsDto = PaginatedNotificationsDto;


/***/ }),
/* 68 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b, _c, _d, _e, _f;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DeleteNotificationUseCase = exports.SendNotificationUseCase = exports.UpdateNotificationUseCase = exports.ListNotificationsUseCase = exports.GetNotificationUseCase = exports.CreateNotificationUseCase = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const notification_entity_1 = __webpack_require__(66);
const comms_mock_repository_1 = __webpack_require__(69);
const notification_dtos_1 = __webpack_require__(67);
let CreateNotificationUseCase = class CreateNotificationUseCase {
    constructor(commsRepository) {
        this.commsRepository = commsRepository;
    }
    async execute(dto, createdBy) {
        const notification = notification_entity_1.Notification.create(dto.title, dto.message, dto.audience, createdBy, dto.consortiumId, dto.buildingId, dto.unitId, dto.personId);
        const saved = await this.commsRepository.createNotification(notification);
        return notification_dtos_1.NotificationResponseDto.fromDomain(saved);
    }
};
exports.CreateNotificationUseCase = CreateNotificationUseCase;
exports.CreateNotificationUseCase = CreateNotificationUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(comms_mock_repository_1.COMMS_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_a = typeof comms_mock_repository_1.ICommsRepository !== "undefined" && comms_mock_repository_1.ICommsRepository) === "function" ? _a : Object])
], CreateNotificationUseCase);
let GetNotificationUseCase = class GetNotificationUseCase {
    constructor(commsRepository) {
        this.commsRepository = commsRepository;
    }
    async execute(id) {
        const notification = await this.commsRepository.findNotificationById(id);
        if (!notification)
            throw new common_1.NotFoundException('Notification not found');
        return notification_dtos_1.NotificationResponseDto.fromDomain(notification);
    }
};
exports.GetNotificationUseCase = GetNotificationUseCase;
exports.GetNotificationUseCase = GetNotificationUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(comms_mock_repository_1.COMMS_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_b = typeof comms_mock_repository_1.ICommsRepository !== "undefined" && comms_mock_repository_1.ICommsRepository) === "function" ? _b : Object])
], GetNotificationUseCase);
let ListNotificationsUseCase = class ListNotificationsUseCase {
    constructor(commsRepository) {
        this.commsRepository = commsRepository;
    }
    async execute(page = 1, pageSize = 20, filters) {
        const { notifications, total } = await this.commsRepository.findAllNotifications(page, pageSize, filters);
        const dtos = notifications.map(n => notification_dtos_1.NotificationResponseDto.fromDomain(n));
        return new notification_dtos_1.PaginatedNotificationsDto(dtos, page, pageSize, total);
    }
};
exports.ListNotificationsUseCase = ListNotificationsUseCase;
exports.ListNotificationsUseCase = ListNotificationsUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(comms_mock_repository_1.COMMS_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_c = typeof comms_mock_repository_1.ICommsRepository !== "undefined" && comms_mock_repository_1.ICommsRepository) === "function" ? _c : Object])
], ListNotificationsUseCase);
let UpdateNotificationUseCase = class UpdateNotificationUseCase {
    constructor(commsRepository) {
        this.commsRepository = commsRepository;
    }
    async execute(id, dto, updatedBy) {
        const notification = await this.commsRepository.findNotificationById(id);
        if (!notification)
            throw new common_1.NotFoundException('Notification not found');
        const updated = notification.update(dto.title || notification.title, dto.message || notification.message, dto.audience || notification.audience, updatedBy, dto.consortiumId, dto.buildingId, dto.unitId, dto.personId);
        const saved = await this.commsRepository.updateNotification(updated);
        return notification_dtos_1.NotificationResponseDto.fromDomain(saved);
    }
};
exports.UpdateNotificationUseCase = UpdateNotificationUseCase;
exports.UpdateNotificationUseCase = UpdateNotificationUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(comms_mock_repository_1.COMMS_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_d = typeof comms_mock_repository_1.ICommsRepository !== "undefined" && comms_mock_repository_1.ICommsRepository) === "function" ? _d : Object])
], UpdateNotificationUseCase);
let SendNotificationUseCase = class SendNotificationUseCase {
    constructor(commsRepository) {
        this.commsRepository = commsRepository;
    }
    async execute(id, updatedBy) {
        const notification = await this.commsRepository.findNotificationById(id);
        if (!notification)
            throw new common_1.NotFoundException('Notification not found');
        const sent = notification.send(updatedBy);
        const saved = await this.commsRepository.updateNotification(sent);
        return notification_dtos_1.NotificationResponseDto.fromDomain(saved);
    }
};
exports.SendNotificationUseCase = SendNotificationUseCase;
exports.SendNotificationUseCase = SendNotificationUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(comms_mock_repository_1.COMMS_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_e = typeof comms_mock_repository_1.ICommsRepository !== "undefined" && comms_mock_repository_1.ICommsRepository) === "function" ? _e : Object])
], SendNotificationUseCase);
let DeleteNotificationUseCase = class DeleteNotificationUseCase {
    constructor(commsRepository) {
        this.commsRepository = commsRepository;
    }
    async execute(id, deletedBy) {
        const notification = await this.commsRepository.findNotificationById(id);
        if (!notification)
            throw new common_1.NotFoundException('Notification not found');
        await this.commsRepository.deleteNotification(id, deletedBy);
    }
};
exports.DeleteNotificationUseCase = DeleteNotificationUseCase;
exports.DeleteNotificationUseCase = DeleteNotificationUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(comms_mock_repository_1.COMMS_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_f = typeof comms_mock_repository_1.ICommsRepository !== "undefined" && comms_mock_repository_1.ICommsRepository) === "function" ? _f : Object])
], DeleteNotificationUseCase);


/***/ }),
/* 69 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CommsMockRepository = exports.COMMS_REPOSITORY_TOKEN = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const notification_entity_1 = __webpack_require__(66);
exports.COMMS_REPOSITORY_TOKEN = 'COMMS_REPOSITORY';
let CommsMockRepository = class CommsMockRepository {
    constructor() {
        this.notifications = [];
        // Initialize with seed data
        this.notifications = [
            notification_entity_1.Notification.create('Mantenimiento programado', 'Se realizará mantenimiento del ascensor el próximo lunes', notification_entity_1.NotificationAudience.CONSORTIUM, 'system', 'consortium-mock-1'),
            notification_entity_1.Notification.create('Reunión de consorcio', 'Reunión mensual de consorcio el 15 de septiembre', notification_entity_1.NotificationAudience.BUILDING, 'system', 'consortium-mock-1', 'building-mock-1'),
            notification_entity_1.Notification.create('Aviso personal', 'Recordatorio de pago de expensas', notification_entity_1.NotificationAudience.PERSON, 'system', undefined, undefined, undefined, 'person-mock-1'),
        ];
        // Send some notifications
        this.notifications[0] = this.notifications[0].send('system');
        this.notifications[1] = this.notifications[1].send('system');
    }
    async findNotificationById(id) {
        return this.notifications.find(n => n.id === id && !n.isDeleted()) || null;
    }
    async findAllNotifications(page, pageSize, filters) {
        let filteredNotifications = this.notifications.filter(n => !n.isDeleted());
        if (filters?.status) {
            filteredNotifications = filteredNotifications.filter(n => n.status === filters.status);
        }
        if (filters?.audience) {
            filteredNotifications = filteredNotifications.filter(n => n.audience === filters.audience);
        }
        if (filters?.consortiumId) {
            filteredNotifications = filteredNotifications.filter(n => n.consortiumId === filters.consortiumId);
        }
        if (filters?.buildingId) {
            filteredNotifications = filteredNotifications.filter(n => n.buildingId === filters.buildingId);
        }
        if (filters?.unitId) {
            filteredNotifications = filteredNotifications.filter(n => n.unitId === filters.unitId);
        }
        if (filters?.personId) {
            filteredNotifications = filteredNotifications.filter(n => n.personId === filters.personId);
        }
        const total = filteredNotifications.length;
        const startIndex = (page - 1) * pageSize;
        const endIndex = startIndex + pageSize;
        const paginatedNotifications = filteredNotifications.slice(startIndex, endIndex);
        return { notifications: paginatedNotifications, total };
    }
    async createNotification(notification) {
        this.notifications.push(notification);
        return notification;
    }
    async updateNotification(notification) {
        const index = this.notifications.findIndex(n => n.id === notification.id);
        if (index >= 0) {
            this.notifications[index] = notification;
        }
        return notification;
    }
    async deleteNotification(id, deletedBy) {
        const index = this.notifications.findIndex(n => n.id === id);
        if (index >= 0) {
            this.notifications[index] = this.notifications[index].softDelete(deletedBy);
        }
    }
};
exports.CommsMockRepository = CommsMockRepository;
exports.CommsMockRepository = CommsMockRepository = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__metadata("design:paramtypes", [])
], CommsMockRepository);


/***/ }),
/* 70 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.NotificationsController = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const authz_1 = __webpack_require__(10);
const comms_1 = __webpack_require__(65);
let NotificationsController = class NotificationsController {
    constructor(createNotificationUseCase, getNotificationUseCase, listNotificationsUseCase, updateNotificationUseCase, sendNotificationUseCase, deleteNotificationUseCase) {
        this.createNotificationUseCase = createNotificationUseCase;
        this.getNotificationUseCase = getNotificationUseCase;
        this.listNotificationsUseCase = listNotificationsUseCase;
        this.updateNotificationUseCase = updateNotificationUseCase;
        this.sendNotificationUseCase = sendNotificationUseCase;
        this.deleteNotificationUseCase = deleteNotificationUseCase;
    }
    async createNotification(dto, req) {
        return this.createNotificationUseCase.execute(dto, req.user.sub);
    }
    async getNotifications(page, pageSize, status, audience, consortiumId, buildingId, unitId, personId) {
        const pageNum = page ? parseInt(page, 10) : 1;
        const pageSizeNum = pageSize ? parseInt(pageSize, 10) : 20;
        const filters = {
            ...(status && { status }),
            ...(audience && { audience }),
            ...(consortiumId && { consortiumId }),
            ...(buildingId && { buildingId }),
            ...(unitId && { unitId }),
            ...(personId && { personId }),
        };
        return this.listNotificationsUseCase.execute(pageNum, pageSizeNum, filters);
    }
    async getNotification(id) {
        return this.getNotificationUseCase.execute(id);
    }
    async updateNotification(id, dto, req) {
        return this.updateNotificationUseCase.execute(id, dto, req.user.sub);
    }
    async sendNotification(id, req) {
        return this.sendNotificationUseCase.execute(id, req.user.sub);
    }
    async deleteNotification(id, req) {
        return this.deleteNotificationUseCase.execute(id, req.user.sub);
    }
};
exports.NotificationsController = NotificationsController;
tslib_1.__decorate([
    (0, common_1.Post)(),
    tslib_1.__param(0, (0, common_1.Body)()),
    tslib_1.__param(1, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [typeof (_g = typeof comms_1.CreateNotificationDto !== "undefined" && comms_1.CreateNotificationDto) === "function" ? _g : Object, Object]),
    tslib_1.__metadata("design:returntype", typeof (_h = typeof Promise !== "undefined" && Promise) === "function" ? _h : Object)
], NotificationsController.prototype, "createNotification", null);
tslib_1.__decorate([
    (0, common_1.Get)(),
    tslib_1.__param(0, (0, common_1.Query)('page')),
    tslib_1.__param(1, (0, common_1.Query)('pageSize')),
    tslib_1.__param(2, (0, common_1.Query)('status')),
    tslib_1.__param(3, (0, common_1.Query)('audience')),
    tslib_1.__param(4, (0, common_1.Query)('consortiumId')),
    tslib_1.__param(5, (0, common_1.Query)('buildingId')),
    tslib_1.__param(6, (0, common_1.Query)('unitId')),
    tslib_1.__param(7, (0, common_1.Query)('personId')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, String, typeof (_j = typeof comms_1.NotificationStatus !== "undefined" && comms_1.NotificationStatus) === "function" ? _j : Object, typeof (_k = typeof comms_1.NotificationAudience !== "undefined" && comms_1.NotificationAudience) === "function" ? _k : Object, String, String, String, String]),
    tslib_1.__metadata("design:returntype", typeof (_l = typeof Promise !== "undefined" && Promise) === "function" ? _l : Object)
], NotificationsController.prototype, "getNotifications", null);
tslib_1.__decorate([
    (0, common_1.Get)(':id'),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String]),
    tslib_1.__metadata("design:returntype", typeof (_m = typeof Promise !== "undefined" && Promise) === "function" ? _m : Object)
], NotificationsController.prototype, "getNotification", null);
tslib_1.__decorate([
    (0, common_1.Patch)(':id'),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__param(1, (0, common_1.Body)()),
    tslib_1.__param(2, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, typeof (_o = typeof comms_1.UpdateNotificationDto !== "undefined" && comms_1.UpdateNotificationDto) === "function" ? _o : Object, Object]),
    tslib_1.__metadata("design:returntype", typeof (_p = typeof Promise !== "undefined" && Promise) === "function" ? _p : Object)
], NotificationsController.prototype, "updateNotification", null);
tslib_1.__decorate([
    (0, common_1.Post)(':id/send'),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__param(1, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, Object]),
    tslib_1.__metadata("design:returntype", typeof (_q = typeof Promise !== "undefined" && Promise) === "function" ? _q : Object)
], NotificationsController.prototype, "sendNotification", null);
tslib_1.__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__param(1, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, Object]),
    tslib_1.__metadata("design:returntype", typeof (_r = typeof Promise !== "undefined" && Promise) === "function" ? _r : Object)
], NotificationsController.prototype, "deleteNotification", null);
exports.NotificationsController = NotificationsController = tslib_1.__decorate([
    (0, common_1.Controller)('comms/notifications'),
    (0, common_1.UseGuards)(authz_1.JwtAuthGuard, authz_1.RolesGuard),
    (0, authz_1.Roles)(authz_1.UserRole.SUPERADMIN, authz_1.UserRole.ADMIN),
    tslib_1.__metadata("design:paramtypes", [typeof (_a = typeof comms_1.CreateNotificationUseCase !== "undefined" && comms_1.CreateNotificationUseCase) === "function" ? _a : Object, typeof (_b = typeof comms_1.GetNotificationUseCase !== "undefined" && comms_1.GetNotificationUseCase) === "function" ? _b : Object, typeof (_c = typeof comms_1.ListNotificationsUseCase !== "undefined" && comms_1.ListNotificationsUseCase) === "function" ? _c : Object, typeof (_d = typeof comms_1.UpdateNotificationUseCase !== "undefined" && comms_1.UpdateNotificationUseCase) === "function" ? _d : Object, typeof (_e = typeof comms_1.SendNotificationUseCase !== "undefined" && comms_1.SendNotificationUseCase) === "function" ? _e : Object, typeof (_f = typeof comms_1.DeleteNotificationUseCase !== "undefined" && comms_1.DeleteNotificationUseCase) === "function" ? _f : Object])
], NotificationsController);


/***/ }),
/* 71 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PeopleModule = void 0;
const tslib_1 = __webpack_require__(4);
const people_1 = __webpack_require__(72);
const common_1 = __webpack_require__(1);
const person_controller_1 = __webpack_require__(83);
const unit_occupancy_controller_1 = __webpack_require__(84);
let PeopleModule = class PeopleModule {
};
exports.PeopleModule = PeopleModule;
exports.PeopleModule = PeopleModule = tslib_1.__decorate([
    (0, common_1.Module)({
        imports: [],
        controllers: [
            person_controller_1.PersonController,
            unit_occupancy_controller_1.UnitOccupancyController,
            unit_occupancy_controller_1.PersonOccupanciesController,
        ],
        providers: [
            // Use cases
            people_1.CreatePersonUseCase,
            people_1.GetPersonUseCase,
            people_1.ListPersonsUseCase,
            people_1.UpdatePersonUseCase,
            people_1.DeletePersonUseCase,
            people_1.CreateUnitOccupancyUseCase,
            people_1.GetUnitOccupancyUseCase,
            people_1.ListUnitOccupanciesUseCase,
            people_1.ListOccupanciesByPersonUseCase,
            people_1.UpdateUnitOccupancyUseCase,
            people_1.DeleteUnitOccupancyUseCase,
            // Repository
            {
                provide: people_1.PEOPLE_REPOSITORY_TOKEN,
                useClass: people_1.PeopleMockRepository,
            },
        ],
        exports: [
            people_1.PEOPLE_REPOSITORY_TOKEN,
            people_1.CreatePersonUseCase,
            people_1.GetPersonUseCase,
            people_1.ListPersonsUseCase,
            people_1.UpdatePersonUseCase,
            people_1.DeletePersonUseCase,
            people_1.CreateUnitOccupancyUseCase,
            people_1.GetUnitOccupancyUseCase,
            people_1.ListUnitOccupanciesUseCase,
            people_1.ListOccupanciesByPersonUseCase,
            people_1.UpdateUnitOccupancyUseCase,
            people_1.DeleteUnitOccupancyUseCase,
        ],
    })
], PeopleModule);


/***/ }),
/* 72 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
const tslib_1 = __webpack_require__(4);
// Domain entities
tslib_1.__exportStar(__webpack_require__(73), exports);
tslib_1.__exportStar(__webpack_require__(74), exports);
// Application DTOs and Use Cases
tslib_1.__exportStar(__webpack_require__(75), exports);
tslib_1.__exportStar(__webpack_require__(76), exports);
tslib_1.__exportStar(__webpack_require__(77), exports);
tslib_1.__exportStar(__webpack_require__(81), exports);
// Infrastructure TypeORM entities and repository
tslib_1.__exportStar(__webpack_require__(79), exports);
tslib_1.__exportStar(__webpack_require__(80), exports);
tslib_1.__exportStar(__webpack_require__(82), exports);
tslib_1.__exportStar(__webpack_require__(78), exports);


/***/ }),
/* 73 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Person = exports.PersonType = void 0;
var PersonType;
(function (PersonType) {
    PersonType["OWNER"] = "OWNER";
    PersonType["TENANT"] = "TENANT";
    PersonType["PROVIDER"] = "PROVIDER";
    PersonType["EMPLOYEE"] = "EMPLOYEE";
})(PersonType || (exports.PersonType = PersonType = {}));
class Person {
    constructor(id, firstName, lastName, email, phone, type, createdAt, updatedAt, createdBy, updatedBy, deletedAt = null) {
        this.id = id;
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.phone = phone;
        this.type = type;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.createdBy = createdBy;
        this.updatedBy = updatedBy;
        this.deletedAt = deletedAt;
    }
    static create(firstName, lastName, type, createdBy, email, phone) {
        const now = new Date();
        return new Person(`person-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`, firstName, lastName, email || null, phone || null, type, now, now, createdBy, createdBy);
    }
    update(firstName, lastName, type, updatedBy, email, phone) {
        return new Person(this.id, firstName, lastName, email !== undefined ? email : this.email, phone !== undefined ? phone : this.phone, type, this.createdAt, new Date(), this.createdBy, updatedBy, this.deletedAt);
    }
    softDelete(deletedBy) {
        return new Person(this.id, this.firstName, this.lastName, this.email, this.phone, this.type, this.createdAt, new Date(), this.createdBy, deletedBy, new Date());
    }
    isDeleted() {
        return this.deletedAt !== null;
    }
    getFullName() {
        return `${this.firstName} ${this.lastName}`;
    }
}
exports.Person = Person;


/***/ }),
/* 74 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UnitOccupancy = exports.OccupancyRole = void 0;
var OccupancyRole;
(function (OccupancyRole) {
    OccupancyRole["OWNER"] = "OWNER";
    OccupancyRole["TENANT"] = "TENANT";
})(OccupancyRole || (exports.OccupancyRole = OccupancyRole = {}));
class UnitOccupancy {
    constructor(id, unitId, personId, role, startDate, endDate, createdAt, updatedAt, createdBy, updatedBy, deletedAt = null) {
        this.id = id;
        this.unitId = unitId;
        this.personId = personId;
        this.role = role;
        this.startDate = startDate;
        this.endDate = endDate;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.createdBy = createdBy;
        this.updatedBy = updatedBy;
        this.deletedAt = deletedAt;
    }
    static create(unitId, personId, role, startDate, createdBy, endDate) {
        const now = new Date();
        return new UnitOccupancy(`occupancy-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`, unitId, personId, role, startDate, endDate || null, now, now, createdBy, createdBy);
    }
    update(role, startDate, updatedBy, endDate) {
        return new UnitOccupancy(this.id, this.unitId, this.personId, role, startDate, endDate !== undefined ? endDate : this.endDate, this.createdAt, new Date(), this.createdBy, updatedBy, this.deletedAt);
    }
    endOccupancy(endDate, updatedBy) {
        return new UnitOccupancy(this.id, this.unitId, this.personId, this.role, this.startDate, endDate, this.createdAt, new Date(), this.createdBy, updatedBy, this.deletedAt);
    }
    softDelete(deletedBy) {
        return new UnitOccupancy(this.id, this.unitId, this.personId, this.role, this.startDate, this.endDate, this.createdAt, new Date(), this.createdBy, deletedBy, new Date());
    }
    isActive() {
        const now = new Date();
        return this.startDate <= now && (this.endDate === null || this.endDate > now) && !this.isDeleted();
    }
    isDeleted() {
        return this.deletedAt !== null;
    }
}
exports.UnitOccupancy = UnitOccupancy;


/***/ }),
/* 75 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PaginatedPersonsDto = exports.PersonResponseDto = exports.UpdatePersonDto = exports.CreatePersonDto = void 0;
const tslib_1 = __webpack_require__(4);
const class_validator_1 = __webpack_require__(9);
const person_entity_1 = __webpack_require__(73);
class CreatePersonDto {
}
exports.CreatePersonDto = CreatePersonDto;
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    tslib_1.__metadata("design:type", String)
], CreatePersonDto.prototype, "firstName", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    tslib_1.__metadata("design:type", String)
], CreatePersonDto.prototype, "lastName", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], CreatePersonDto.prototype, "email", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], CreatePersonDto.prototype, "phone", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsEnum)(person_entity_1.PersonType),
    tslib_1.__metadata("design:type", typeof (_a = typeof person_entity_1.PersonType !== "undefined" && person_entity_1.PersonType) === "function" ? _a : Object)
], CreatePersonDto.prototype, "type", void 0);
class UpdatePersonDto {
}
exports.UpdatePersonDto = UpdatePersonDto;
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], UpdatePersonDto.prototype, "firstName", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], UpdatePersonDto.prototype, "lastName", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], UpdatePersonDto.prototype, "email", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], UpdatePersonDto.prototype, "phone", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsEnum)(person_entity_1.PersonType),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", typeof (_b = typeof person_entity_1.PersonType !== "undefined" && person_entity_1.PersonType) === "function" ? _b : Object)
], UpdatePersonDto.prototype, "type", void 0);
class PersonResponseDto {
    constructor(id, firstName, lastName, email, phone, type, createdAt, updatedAt, createdBy, updatedBy, deletedAt = null) {
        this.id = id;
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.phone = phone;
        this.type = type;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.createdBy = createdBy;
        this.updatedBy = updatedBy;
        this.deletedAt = deletedAt;
    }
    static fromDomain(person) {
        return new PersonResponseDto(person.id, person.firstName, person.lastName, person.email, person.phone, person.type, person.createdAt, person.updatedAt, person.createdBy, person.updatedBy, person.deletedAt);
    }
}
exports.PersonResponseDto = PersonResponseDto;
class PaginatedPersonsDto {
    constructor(data, page, pageSize, total) {
        this.data = data;
        this.meta = { page, pageSize, total };
    }
}
exports.PaginatedPersonsDto = PaginatedPersonsDto;


/***/ }),
/* 76 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PaginatedUnitOccupanciesDto = exports.UnitOccupancyResponseDto = exports.UpdateUnitOccupancyDto = exports.CreateUnitOccupancyDto = void 0;
const tslib_1 = __webpack_require__(4);
const class_validator_1 = __webpack_require__(9);
const unit_occupancy_entity_1 = __webpack_require__(74);
class CreateUnitOccupancyDto {
}
exports.CreateUnitOccupancyDto = CreateUnitOccupancyDto;
tslib_1.__decorate([
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsNotEmpty)(),
    tslib_1.__metadata("design:type", String)
], CreateUnitOccupancyDto.prototype, "unitId", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsNotEmpty)(),
    tslib_1.__metadata("design:type", String)
], CreateUnitOccupancyDto.prototype, "personId", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsEnum)(unit_occupancy_entity_1.OccupancyRole),
    tslib_1.__metadata("design:type", typeof (_a = typeof unit_occupancy_entity_1.OccupancyRole !== "undefined" && unit_occupancy_entity_1.OccupancyRole) === "function" ? _a : Object)
], CreateUnitOccupancyDto.prototype, "role", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsDateString)(),
    tslib_1.__metadata("design:type", String)
], CreateUnitOccupancyDto.prototype, "startDate", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], CreateUnitOccupancyDto.prototype, "endDate", void 0);
class UpdateUnitOccupancyDto {
}
exports.UpdateUnitOccupancyDto = UpdateUnitOccupancyDto;
tslib_1.__decorate([
    (0, class_validator_1.IsEnum)(unit_occupancy_entity_1.OccupancyRole),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", typeof (_b = typeof unit_occupancy_entity_1.OccupancyRole !== "undefined" && unit_occupancy_entity_1.OccupancyRole) === "function" ? _b : Object)
], UpdateUnitOccupancyDto.prototype, "role", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], UpdateUnitOccupancyDto.prototype, "startDate", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], UpdateUnitOccupancyDto.prototype, "endDate", void 0);
class UnitOccupancyResponseDto {
    constructor(id, unitId, personId, role, startDate, endDate, createdAt, updatedAt, createdBy, updatedBy, deletedAt = null) {
        this.id = id;
        this.unitId = unitId;
        this.personId = personId;
        this.role = role;
        this.startDate = startDate;
        this.endDate = endDate;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.createdBy = createdBy;
        this.updatedBy = updatedBy;
        this.deletedAt = deletedAt;
    }
    static fromDomain(occupancy) {
        return new UnitOccupancyResponseDto(occupancy.id, occupancy.unitId, occupancy.personId, occupancy.role, occupancy.startDate, occupancy.endDate, occupancy.createdAt, occupancy.updatedAt, occupancy.createdBy, occupancy.updatedBy, occupancy.deletedAt);
    }
}
exports.UnitOccupancyResponseDto = UnitOccupancyResponseDto;
class PaginatedUnitOccupanciesDto {
    constructor(data, page, pageSize, total) {
        this.data = data;
        this.meta = { page, pageSize, total };
    }
}
exports.PaginatedUnitOccupanciesDto = PaginatedUnitOccupanciesDto;


/***/ }),
/* 77 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b, _c, _d, _e;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DeletePersonUseCase = exports.UpdatePersonUseCase = exports.ListPersonsUseCase = exports.GetPersonUseCase = exports.CreatePersonUseCase = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const person_entity_1 = __webpack_require__(73);
const people_repository_1 = __webpack_require__(78);
const person_dtos_1 = __webpack_require__(75);
let CreatePersonUseCase = class CreatePersonUseCase {
    constructor(peopleRepository) {
        this.peopleRepository = peopleRepository;
    }
    async execute(dto, createdBy) {
        const person = person_entity_1.Person.create(dto.firstName, dto.lastName, dto.type, createdBy, dto.email, dto.phone);
        const savedPerson = await this.peopleRepository.createPerson(person);
        return person_dtos_1.PersonResponseDto.fromDomain(savedPerson);
    }
};
exports.CreatePersonUseCase = CreatePersonUseCase;
exports.CreatePersonUseCase = CreatePersonUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(people_repository_1.PEOPLE_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_a = typeof people_repository_1.IPeopleRepository !== "undefined" && people_repository_1.IPeopleRepository) === "function" ? _a : Object])
], CreatePersonUseCase);
let GetPersonUseCase = class GetPersonUseCase {
    constructor(peopleRepository) {
        this.peopleRepository = peopleRepository;
    }
    async execute(id) {
        const person = await this.peopleRepository.findPersonById(id);
        if (!person) {
            throw new common_1.NotFoundException('Person not found');
        }
        return person_dtos_1.PersonResponseDto.fromDomain(person);
    }
};
exports.GetPersonUseCase = GetPersonUseCase;
exports.GetPersonUseCase = GetPersonUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(people_repository_1.PEOPLE_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_b = typeof people_repository_1.IPeopleRepository !== "undefined" && people_repository_1.IPeopleRepository) === "function" ? _b : Object])
], GetPersonUseCase);
let ListPersonsUseCase = class ListPersonsUseCase {
    constructor(peopleRepository) {
        this.peopleRepository = peopleRepository;
    }
    async execute(page = 1, pageSize = 20, filters) {
        const { persons, total } = await this.peopleRepository.findAllPersons(page, pageSize, filters);
        const personDtos = persons.map(person => person_dtos_1.PersonResponseDto.fromDomain(person));
        return new person_dtos_1.PaginatedPersonsDto(personDtos, page, pageSize, total);
    }
};
exports.ListPersonsUseCase = ListPersonsUseCase;
exports.ListPersonsUseCase = ListPersonsUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(people_repository_1.PEOPLE_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_c = typeof people_repository_1.IPeopleRepository !== "undefined" && people_repository_1.IPeopleRepository) === "function" ? _c : Object])
], ListPersonsUseCase);
let UpdatePersonUseCase = class UpdatePersonUseCase {
    constructor(peopleRepository) {
        this.peopleRepository = peopleRepository;
    }
    async execute(id, dto, updatedBy) {
        const person = await this.peopleRepository.findPersonById(id);
        if (!person) {
            throw new common_1.NotFoundException('Person not found');
        }
        const updatedPerson = person.update(dto.firstName || person.firstName, dto.lastName || person.lastName, dto.type || person.type, updatedBy, dto.email, dto.phone);
        const savedPerson = await this.peopleRepository.updatePerson(updatedPerson);
        return person_dtos_1.PersonResponseDto.fromDomain(savedPerson);
    }
};
exports.UpdatePersonUseCase = UpdatePersonUseCase;
exports.UpdatePersonUseCase = UpdatePersonUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(people_repository_1.PEOPLE_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_d = typeof people_repository_1.IPeopleRepository !== "undefined" && people_repository_1.IPeopleRepository) === "function" ? _d : Object])
], UpdatePersonUseCase);
let DeletePersonUseCase = class DeletePersonUseCase {
    constructor(peopleRepository) {
        this.peopleRepository = peopleRepository;
    }
    async execute(id, deletedBy) {
        const person = await this.peopleRepository.findPersonById(id);
        if (!person) {
            throw new common_1.NotFoundException('Person not found');
        }
        await this.peopleRepository.deletePerson(id, deletedBy);
    }
};
exports.DeletePersonUseCase = DeletePersonUseCase;
exports.DeletePersonUseCase = DeletePersonUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(people_repository_1.PEOPLE_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_e = typeof people_repository_1.IPeopleRepository !== "undefined" && people_repository_1.IPeopleRepository) === "function" ? _e : Object])
], DeletePersonUseCase);


/***/ }),
/* 78 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PeopleRepository = exports.PEOPLE_REPOSITORY_TOKEN = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const typeorm_1 = __webpack_require__(7);
const typeorm_2 = __webpack_require__(14);
const person_typeorm_entity_1 = __webpack_require__(79);
const unit_occupancy_typeorm_entity_1 = __webpack_require__(80);
exports.PEOPLE_REPOSITORY_TOKEN = 'PEOPLE_REPOSITORY';
let PeopleRepository = class PeopleRepository {
    constructor(personRepo, occupancyRepo) {
        this.personRepo = personRepo;
        this.occupancyRepo = occupancyRepo;
    }
    async findPersonById(id) {
        const entity = await this.personRepo.findOne({ where: { id, deletedAt: (0, typeorm_2.IsNull)() } });
        return entity ? entity.toDomain() : null;
    }
    async findAllPersons(page, pageSize, filters) {
        const queryBuilder = this.personRepo.createQueryBuilder('person')
            .where('person.deletedAt IS NULL');
        if (filters?.type) {
            queryBuilder.andWhere('person.type = :type', { type: filters.type });
        }
        if (filters?.email) {
            queryBuilder.andWhere('person.email ILIKE :email', { email: `%${filters.email}%` });
        }
        if (filters?.q) {
            queryBuilder.andWhere('(person.firstName ILIKE :q OR person.lastName ILIKE :q OR person.email ILIKE :q)', { q: `%${filters.q}%` });
        }
        const [entities, total] = await queryBuilder
            .skip((page - 1) * pageSize)
            .take(pageSize)
            .getManyAndCount();
        return {
            persons: entities.map(entity => entity.toDomain()),
            total
        };
    }
    async createPerson(person) {
        const entity = person_typeorm_entity_1.PersonTypeOrmEntity.fromDomain(person);
        const saved = await this.personRepo.save(entity);
        return saved.toDomain();
    }
    async updatePerson(person) {
        const entity = person_typeorm_entity_1.PersonTypeOrmEntity.fromDomain(person);
        const saved = await this.personRepo.save(entity);
        return saved.toDomain();
    }
    async deletePerson(id, deletedBy) {
        await this.personRepo.update(id, {
            deletedAt: new Date(),
            updatedBy: deletedBy,
            updatedAt: new Date()
        });
    }
    async findOccupancyById(id) {
        const entity = await this.occupancyRepo.findOne({ where: { id, deletedAt: (0, typeorm_2.IsNull)() } });
        return entity ? entity.toDomain() : null;
    }
    async findAllOccupancies(page, pageSize, filters) {
        const queryBuilder = this.occupancyRepo.createQueryBuilder('occupancy')
            .where('occupancy.deletedAt IS NULL');
        if (filters?.unitId) {
            queryBuilder.andWhere('occupancy.unitId = :unitId', { unitId: filters.unitId });
        }
        if (filters?.personId) {
            queryBuilder.andWhere('occupancy.personId = :personId', { personId: filters.personId });
        }
        if (filters?.role) {
            queryBuilder.andWhere('occupancy.role = :role', { role: filters.role });
        }
        if (filters?.activeOnly) {
            const now = new Date();
            queryBuilder.andWhere('occupancy.startDate <= :now', { now })
                .andWhere('(occupancy.endDate IS NULL OR occupancy.endDate > :now)', { now });
        }
        const [entities, total] = await queryBuilder
            .skip((page - 1) * pageSize)
            .take(pageSize)
            .getManyAndCount();
        return {
            occupancies: entities.map(entity => entity.toDomain()),
            total
        };
    }
    async findOccupanciesByUnitId(unitId) {
        const entities = await this.occupancyRepo.find({
            where: { unitId, deletedAt: (0, typeorm_2.IsNull)() }
        });
        return entities.map(entity => entity.toDomain());
    }
    async findOccupanciesByPersonId(personId) {
        const entities = await this.occupancyRepo.find({
            where: { personId, deletedAt: (0, typeorm_2.IsNull)() }
        });
        return entities.map(entity => entity.toDomain());
    }
    async createOccupancy(occupancy) {
        const entity = unit_occupancy_typeorm_entity_1.UnitOccupancyTypeOrmEntity.fromDomain(occupancy);
        const saved = await this.occupancyRepo.save(entity);
        return saved.toDomain();
    }
    async updateOccupancy(occupancy) {
        const entity = unit_occupancy_typeorm_entity_1.UnitOccupancyTypeOrmEntity.fromDomain(occupancy);
        const saved = await this.occupancyRepo.save(entity);
        return saved.toDomain();
    }
    async deleteOccupancy(id, deletedBy) {
        await this.occupancyRepo.update(id, {
            deletedAt: new Date(),
            updatedBy: deletedBy,
            updatedAt: new Date()
        });
    }
};
exports.PeopleRepository = PeopleRepository;
exports.PeopleRepository = PeopleRepository = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, typeorm_1.InjectRepository)(person_typeorm_entity_1.PersonTypeOrmEntity)),
    tslib_1.__param(1, (0, typeorm_1.InjectRepository)(unit_occupancy_typeorm_entity_1.UnitOccupancyTypeOrmEntity)),
    tslib_1.__metadata("design:paramtypes", [typeof (_a = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _a : Object, typeof (_b = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _b : Object])
], PeopleRepository);


/***/ }),
/* 79 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var PersonTypeOrmEntity_1;
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PersonTypeOrmEntity = void 0;
const tslib_1 = __webpack_require__(4);
const typeorm_1 = __webpack_require__(14);
const person_entity_1 = __webpack_require__(73);
let PersonTypeOrmEntity = PersonTypeOrmEntity_1 = class PersonTypeOrmEntity {
    static fromDomain(person) {
        const entity = new PersonTypeOrmEntity_1();
        entity.id = person.id;
        entity.firstName = person.firstName;
        entity.lastName = person.lastName;
        entity.email = person.email;
        entity.phone = person.phone;
        entity.type = person.type;
        entity.createdAt = person.createdAt;
        entity.updatedAt = person.updatedAt;
        entity.createdBy = person.createdBy;
        entity.updatedBy = person.updatedBy;
        entity.deletedAt = person.deletedAt;
        return entity;
    }
    toDomain() {
        return new person_entity_1.Person(this.id, this.firstName, this.lastName, this.email, this.phone, this.type, this.createdAt, this.updatedAt, this.createdBy, this.updatedBy, this.deletedAt);
    }
};
exports.PersonTypeOrmEntity = PersonTypeOrmEntity;
tslib_1.__decorate([
    (0, typeorm_1.PrimaryColumn)('uuid'),
    tslib_1.__metadata("design:type", String)
], PersonTypeOrmEntity.prototype, "id", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'first_name', type: 'varchar', length: 100 }),
    tslib_1.__metadata("design:type", String)
], PersonTypeOrmEntity.prototype, "firstName", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'last_name', type: 'varchar', length: 100 }),
    tslib_1.__metadata("design:type", String)
], PersonTypeOrmEntity.prototype, "lastName", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    tslib_1.__metadata("design:type", String)
], PersonTypeOrmEntity.prototype, "email", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 20, nullable: true }),
    tslib_1.__metadata("design:type", String)
], PersonTypeOrmEntity.prototype, "phone", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: person_entity_1.PersonType,
    }),
    tslib_1.__metadata("design:type", typeof (_a = typeof person_entity_1.PersonType !== "undefined" && person_entity_1.PersonType) === "function" ? _a : Object)
], PersonTypeOrmEntity.prototype, "type", void 0);
tslib_1.__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    tslib_1.__metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], PersonTypeOrmEntity.prototype, "createdAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    tslib_1.__metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], PersonTypeOrmEntity.prototype, "updatedAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'created_by', type: 'varchar', length: 255 }),
    tslib_1.__metadata("design:type", String)
], PersonTypeOrmEntity.prototype, "createdBy", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'updated_by', type: 'varchar', length: 255 }),
    tslib_1.__metadata("design:type", String)
], PersonTypeOrmEntity.prototype, "updatedBy", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'deleted_at', type: 'timestamp', nullable: true }),
    tslib_1.__metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], PersonTypeOrmEntity.prototype, "deletedAt", void 0);
exports.PersonTypeOrmEntity = PersonTypeOrmEntity = PersonTypeOrmEntity_1 = tslib_1.__decorate([
    (0, typeorm_1.Entity)('persons')
], PersonTypeOrmEntity);


/***/ }),
/* 80 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var UnitOccupancyTypeOrmEntity_1;
var _a, _b, _c, _d, _e, _f;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UnitOccupancyTypeOrmEntity = void 0;
const tslib_1 = __webpack_require__(4);
const typeorm_1 = __webpack_require__(14);
const unit_occupancy_entity_1 = __webpack_require__(74);
let UnitOccupancyTypeOrmEntity = UnitOccupancyTypeOrmEntity_1 = class UnitOccupancyTypeOrmEntity {
    static fromDomain(occupancy) {
        const entity = new UnitOccupancyTypeOrmEntity_1();
        entity.id = occupancy.id;
        entity.unitId = occupancy.unitId;
        entity.personId = occupancy.personId;
        entity.role = occupancy.role;
        entity.startDate = occupancy.startDate;
        entity.endDate = occupancy.endDate;
        entity.createdAt = occupancy.createdAt;
        entity.updatedAt = occupancy.updatedAt;
        entity.createdBy = occupancy.createdBy;
        entity.updatedBy = occupancy.updatedBy;
        entity.deletedAt = occupancy.deletedAt;
        return entity;
    }
    toDomain() {
        return new unit_occupancy_entity_1.UnitOccupancy(this.id, this.unitId, this.personId, this.role, this.startDate, this.endDate, this.createdAt, this.updatedAt, this.createdBy, this.updatedBy, this.deletedAt);
    }
};
exports.UnitOccupancyTypeOrmEntity = UnitOccupancyTypeOrmEntity;
tslib_1.__decorate([
    (0, typeorm_1.PrimaryColumn)('uuid'),
    tslib_1.__metadata("design:type", String)
], UnitOccupancyTypeOrmEntity.prototype, "id", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'unit_id', type: 'uuid' }),
    tslib_1.__metadata("design:type", String)
], UnitOccupancyTypeOrmEntity.prototype, "unitId", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'person_id', type: 'uuid' }),
    tslib_1.__metadata("design:type", String)
], UnitOccupancyTypeOrmEntity.prototype, "personId", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: unit_occupancy_entity_1.OccupancyRole,
    }),
    tslib_1.__metadata("design:type", typeof (_a = typeof unit_occupancy_entity_1.OccupancyRole !== "undefined" && unit_occupancy_entity_1.OccupancyRole) === "function" ? _a : Object)
], UnitOccupancyTypeOrmEntity.prototype, "role", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'start_date', type: 'date' }),
    tslib_1.__metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], UnitOccupancyTypeOrmEntity.prototype, "startDate", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'end_date', type: 'date', nullable: true }),
    tslib_1.__metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], UnitOccupancyTypeOrmEntity.prototype, "endDate", void 0);
tslib_1.__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    tslib_1.__metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], UnitOccupancyTypeOrmEntity.prototype, "createdAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    tslib_1.__metadata("design:type", typeof (_e = typeof Date !== "undefined" && Date) === "function" ? _e : Object)
], UnitOccupancyTypeOrmEntity.prototype, "updatedAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'created_by', type: 'varchar', length: 255 }),
    tslib_1.__metadata("design:type", String)
], UnitOccupancyTypeOrmEntity.prototype, "createdBy", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'updated_by', type: 'varchar', length: 255 }),
    tslib_1.__metadata("design:type", String)
], UnitOccupancyTypeOrmEntity.prototype, "updatedBy", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ name: 'deleted_at', type: 'timestamp', nullable: true }),
    tslib_1.__metadata("design:type", typeof (_f = typeof Date !== "undefined" && Date) === "function" ? _f : Object)
], UnitOccupancyTypeOrmEntity.prototype, "deletedAt", void 0);
exports.UnitOccupancyTypeOrmEntity = UnitOccupancyTypeOrmEntity = UnitOccupancyTypeOrmEntity_1 = tslib_1.__decorate([
    (0, typeorm_1.Entity)('unit_occupancies')
], UnitOccupancyTypeOrmEntity);


/***/ }),
/* 81 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b, _c, _d, _e, _f;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DeleteUnitOccupancyUseCase = exports.UpdateUnitOccupancyUseCase = exports.ListOccupanciesByPersonUseCase = exports.ListUnitOccupanciesUseCase = exports.GetUnitOccupancyUseCase = exports.CreateUnitOccupancyUseCase = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const unit_occupancy_entity_1 = __webpack_require__(74);
const people_repository_1 = __webpack_require__(78);
const unit_occupancy_dtos_1 = __webpack_require__(76);
let CreateUnitOccupancyUseCase = class CreateUnitOccupancyUseCase {
    constructor(peopleRepository) {
        this.peopleRepository = peopleRepository;
    }
    async execute(dto, createdBy) {
        // Verify person exists
        const person = await this.peopleRepository.findPersonById(dto.personId);
        if (!person) {
            throw new common_1.NotFoundException('Person not found');
        }
        const occupancy = unit_occupancy_entity_1.UnitOccupancy.create(dto.unitId, dto.personId, dto.role, new Date(dto.startDate), createdBy, dto.endDate ? new Date(dto.endDate) : undefined);
        const savedOccupancy = await this.peopleRepository.createOccupancy(occupancy);
        return unit_occupancy_dtos_1.UnitOccupancyResponseDto.fromDomain(savedOccupancy);
    }
};
exports.CreateUnitOccupancyUseCase = CreateUnitOccupancyUseCase;
exports.CreateUnitOccupancyUseCase = CreateUnitOccupancyUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(people_repository_1.PEOPLE_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_a = typeof people_repository_1.IPeopleRepository !== "undefined" && people_repository_1.IPeopleRepository) === "function" ? _a : Object])
], CreateUnitOccupancyUseCase);
let GetUnitOccupancyUseCase = class GetUnitOccupancyUseCase {
    constructor(peopleRepository) {
        this.peopleRepository = peopleRepository;
    }
    async execute(id) {
        const occupancy = await this.peopleRepository.findOccupancyById(id);
        if (!occupancy) {
            throw new common_1.NotFoundException('Unit occupancy not found');
        }
        return unit_occupancy_dtos_1.UnitOccupancyResponseDto.fromDomain(occupancy);
    }
};
exports.GetUnitOccupancyUseCase = GetUnitOccupancyUseCase;
exports.GetUnitOccupancyUseCase = GetUnitOccupancyUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(people_repository_1.PEOPLE_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_b = typeof people_repository_1.IPeopleRepository !== "undefined" && people_repository_1.IPeopleRepository) === "function" ? _b : Object])
], GetUnitOccupancyUseCase);
let ListUnitOccupanciesUseCase = class ListUnitOccupanciesUseCase {
    constructor(peopleRepository) {
        this.peopleRepository = peopleRepository;
    }
    async execute(page = 1, pageSize = 20, filters) {
        const { occupancies, total } = await this.peopleRepository.findAllOccupancies(page, pageSize, filters);
        const occupancyDtos = occupancies.map(occupancy => unit_occupancy_dtos_1.UnitOccupancyResponseDto.fromDomain(occupancy));
        return new unit_occupancy_dtos_1.PaginatedUnitOccupanciesDto(occupancyDtos, page, pageSize, total);
    }
};
exports.ListUnitOccupanciesUseCase = ListUnitOccupanciesUseCase;
exports.ListUnitOccupanciesUseCase = ListUnitOccupanciesUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(people_repository_1.PEOPLE_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_c = typeof people_repository_1.IPeopleRepository !== "undefined" && people_repository_1.IPeopleRepository) === "function" ? _c : Object])
], ListUnitOccupanciesUseCase);
let ListOccupanciesByPersonUseCase = class ListOccupanciesByPersonUseCase {
    constructor(peopleRepository) {
        this.peopleRepository = peopleRepository;
    }
    async execute(personId) {
        const occupancies = await this.peopleRepository.findOccupanciesByPersonId(personId);
        return occupancies.map(occupancy => unit_occupancy_dtos_1.UnitOccupancyResponseDto.fromDomain(occupancy));
    }
};
exports.ListOccupanciesByPersonUseCase = ListOccupanciesByPersonUseCase;
exports.ListOccupanciesByPersonUseCase = ListOccupanciesByPersonUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(people_repository_1.PEOPLE_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_d = typeof people_repository_1.IPeopleRepository !== "undefined" && people_repository_1.IPeopleRepository) === "function" ? _d : Object])
], ListOccupanciesByPersonUseCase);
let UpdateUnitOccupancyUseCase = class UpdateUnitOccupancyUseCase {
    constructor(peopleRepository) {
        this.peopleRepository = peopleRepository;
    }
    async execute(id, dto, updatedBy) {
        const occupancy = await this.peopleRepository.findOccupancyById(id);
        if (!occupancy) {
            throw new common_1.NotFoundException('Unit occupancy not found');
        }
        const updatedOccupancy = occupancy.update(dto.role || occupancy.role, dto.startDate ? new Date(dto.startDate) : occupancy.startDate, updatedBy, dto.endDate ? new Date(dto.endDate) : undefined);
        const savedOccupancy = await this.peopleRepository.updateOccupancy(updatedOccupancy);
        return unit_occupancy_dtos_1.UnitOccupancyResponseDto.fromDomain(savedOccupancy);
    }
};
exports.UpdateUnitOccupancyUseCase = UpdateUnitOccupancyUseCase;
exports.UpdateUnitOccupancyUseCase = UpdateUnitOccupancyUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(people_repository_1.PEOPLE_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_e = typeof people_repository_1.IPeopleRepository !== "undefined" && people_repository_1.IPeopleRepository) === "function" ? _e : Object])
], UpdateUnitOccupancyUseCase);
let DeleteUnitOccupancyUseCase = class DeleteUnitOccupancyUseCase {
    constructor(peopleRepository) {
        this.peopleRepository = peopleRepository;
    }
    async execute(id, deletedBy) {
        const occupancy = await this.peopleRepository.findOccupancyById(id);
        if (!occupancy) {
            throw new common_1.NotFoundException('Unit occupancy not found');
        }
        await this.peopleRepository.deleteOccupancy(id, deletedBy);
    }
};
exports.DeleteUnitOccupancyUseCase = DeleteUnitOccupancyUseCase;
exports.DeleteUnitOccupancyUseCase = DeleteUnitOccupancyUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(people_repository_1.PEOPLE_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_f = typeof people_repository_1.IPeopleRepository !== "undefined" && people_repository_1.IPeopleRepository) === "function" ? _f : Object])
], DeleteUnitOccupancyUseCase);


/***/ }),
/* 82 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PeopleMockRepository = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const person_entity_1 = __webpack_require__(73);
let PeopleMockRepository = class PeopleMockRepository {
    constructor() {
        this.persons = [];
        this.occupancies = [];
        // Initialize with seed data
        this.persons = [
            person_entity_1.Person.create('Juan', 'Pérez', person_entity_1.PersonType.OWNER, 'system', 'juan.perez@email.com', '+54911234567'),
            person_entity_1.Person.create('María', 'González', person_entity_1.PersonType.TENANT, 'system', 'maria.gonzalez@email.com', '+54911234568'),
            person_entity_1.Person.create('Carlos', 'Rodríguez', person_entity_1.PersonType.PROVIDER, 'system', 'carlos.rodriguez@email.com', '+54911234569'),
            person_entity_1.Person.create('Ana', 'López', person_entity_1.PersonType.EMPLOYEE, 'system', 'ana.lopez@email.com', '+54911234570'),
            person_entity_1.Person.create('Luis', 'Martínez', person_entity_1.PersonType.OWNER, 'system', 'luis.martinez@email.com', '+54911234571'),
        ];
        // Create some occupancies (will be populated after units are available)
        this.occupancies = [];
    }
    // Person methods
    async findPersonById(id) {
        return this.persons.find(p => p.id === id && !p.isDeleted()) || null;
    }
    async findAllPersons(page, pageSize, filters) {
        let filteredPersons = this.persons.filter(p => !p.isDeleted());
        if (filters?.type) {
            filteredPersons = filteredPersons.filter(p => p.type === filters.type);
        }
        if (filters?.email) {
            filteredPersons = filteredPersons.filter(p => p.email && p.email.toLowerCase().includes(filters.email.toLowerCase()));
        }
        if (filters?.q) {
            const query = filters.q.toLowerCase();
            filteredPersons = filteredPersons.filter(p => p.firstName.toLowerCase().includes(query) ||
                p.lastName.toLowerCase().includes(query) ||
                (p.email && p.email.toLowerCase().includes(query)));
        }
        const total = filteredPersons.length;
        const startIndex = (page - 1) * pageSize;
        const endIndex = startIndex + pageSize;
        const paginatedPersons = filteredPersons.slice(startIndex, endIndex);
        return { persons: paginatedPersons, total };
    }
    async createPerson(person) {
        this.persons.push(person);
        return person;
    }
    async updatePerson(person) {
        const index = this.persons.findIndex(p => p.id === person.id);
        if (index >= 0) {
            this.persons[index] = person;
        }
        return person;
    }
    async deletePerson(id, deletedBy) {
        const index = this.persons.findIndex(p => p.id === id);
        if (index >= 0) {
            this.persons[index] = this.persons[index].softDelete(deletedBy);
        }
    }
    // UnitOccupancy methods
    async findOccupancyById(id) {
        return this.occupancies.find(o => o.id === id && !o.isDeleted()) || null;
    }
    async findAllOccupancies(page, pageSize, filters) {
        let filteredOccupancies = this.occupancies.filter(o => !o.isDeleted());
        if (filters?.unitId) {
            filteredOccupancies = filteredOccupancies.filter(o => o.unitId === filters.unitId);
        }
        if (filters?.personId) {
            filteredOccupancies = filteredOccupancies.filter(o => o.personId === filters.personId);
        }
        if (filters?.role) {
            filteredOccupancies = filteredOccupancies.filter(o => o.role === filters.role);
        }
        if (filters?.activeOnly) {
            filteredOccupancies = filteredOccupancies.filter(o => o.isActive());
        }
        const total = filteredOccupancies.length;
        const startIndex = (page - 1) * pageSize;
        const endIndex = startIndex + pageSize;
        const paginatedOccupancies = filteredOccupancies.slice(startIndex, endIndex);
        return { occupancies: paginatedOccupancies, total };
    }
    async findOccupanciesByUnitId(unitId) {
        return this.occupancies.filter(o => o.unitId === unitId && !o.isDeleted());
    }
    async findOccupanciesByPersonId(personId) {
        return this.occupancies.filter(o => o.personId === personId && !o.isDeleted());
    }
    async createOccupancy(occupancy) {
        this.occupancies.push(occupancy);
        return occupancy;
    }
    async updateOccupancy(occupancy) {
        const index = this.occupancies.findIndex(o => o.id === occupancy.id);
        if (index >= 0) {
            this.occupancies[index] = occupancy;
        }
        return occupancy;
    }
    async deleteOccupancy(id, deletedBy) {
        const index = this.occupancies.findIndex(o => o.id === id);
        if (index >= 0) {
            this.occupancies[index] = this.occupancies[index].softDelete(deletedBy);
        }
    }
};
exports.PeopleMockRepository = PeopleMockRepository;
exports.PeopleMockRepository = PeopleMockRepository = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__metadata("design:paramtypes", [])
], PeopleMockRepository);


/***/ }),
/* 83 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PersonController = void 0;
const tslib_1 = __webpack_require__(4);
const authz_1 = __webpack_require__(10);
const people_1 = __webpack_require__(72);
const common_1 = __webpack_require__(1);
let PersonController = class PersonController {
    constructor(createPersonUseCase, getPersonUseCase, listPersonsUseCase, updatePersonUseCase, deletePersonUseCase) {
        this.createPersonUseCase = createPersonUseCase;
        this.getPersonUseCase = getPersonUseCase;
        this.listPersonsUseCase = listPersonsUseCase;
        this.updatePersonUseCase = updatePersonUseCase;
        this.deletePersonUseCase = deletePersonUseCase;
    }
    async createPerson(dto, req) {
        return this.createPersonUseCase.execute(dto, req.user.sub);
    }
    async getPersons(page, pageSize, type, email, q) {
        const pageNum = page ? parseInt(page, 10) : 1;
        const pageSizeNum = pageSize ? parseInt(pageSize, 10) : 20;
        const filters = {
            ...(type && { type }),
            ...(email && { email }),
            ...(q && { q }),
        };
        return this.listPersonsUseCase.execute(pageNum, pageSizeNum, filters);
    }
    async getPerson(id) {
        return this.getPersonUseCase.execute(id);
    }
    async updatePerson(id, dto, req) {
        return this.updatePersonUseCase.execute(id, dto, req.user.sub);
    }
    async deletePerson(id, req) {
        return this.deletePersonUseCase.execute(id, req.user.sub);
    }
};
exports.PersonController = PersonController;
tslib_1.__decorate([
    (0, common_1.Post)(),
    tslib_1.__param(0, (0, common_1.Body)()),
    tslib_1.__param(1, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [typeof (_f = typeof people_1.CreatePersonDto !== "undefined" && people_1.CreatePersonDto) === "function" ? _f : Object, Object]),
    tslib_1.__metadata("design:returntype", typeof (_g = typeof Promise !== "undefined" && Promise) === "function" ? _g : Object)
], PersonController.prototype, "createPerson", null);
tslib_1.__decorate([
    (0, common_1.Get)(),
    tslib_1.__param(0, (0, common_1.Query)('page')),
    tslib_1.__param(1, (0, common_1.Query)('pageSize')),
    tslib_1.__param(2, (0, common_1.Query)('type')),
    tslib_1.__param(3, (0, common_1.Query)('email')),
    tslib_1.__param(4, (0, common_1.Query)('q')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, String, typeof (_h = typeof people_1.PersonType !== "undefined" && people_1.PersonType) === "function" ? _h : Object, String, String]),
    tslib_1.__metadata("design:returntype", typeof (_j = typeof Promise !== "undefined" && Promise) === "function" ? _j : Object)
], PersonController.prototype, "getPersons", null);
tslib_1.__decorate([
    (0, common_1.Get)(':id'),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String]),
    tslib_1.__metadata("design:returntype", typeof (_k = typeof Promise !== "undefined" && Promise) === "function" ? _k : Object)
], PersonController.prototype, "getPerson", null);
tslib_1.__decorate([
    (0, common_1.Patch)(':id'),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__param(1, (0, common_1.Body)()),
    tslib_1.__param(2, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, typeof (_l = typeof people_1.UpdatePersonDto !== "undefined" && people_1.UpdatePersonDto) === "function" ? _l : Object, Object]),
    tslib_1.__metadata("design:returntype", typeof (_m = typeof Promise !== "undefined" && Promise) === "function" ? _m : Object)
], PersonController.prototype, "updatePerson", null);
tslib_1.__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__param(1, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, Object]),
    tslib_1.__metadata("design:returntype", typeof (_o = typeof Promise !== "undefined" && Promise) === "function" ? _o : Object)
], PersonController.prototype, "deletePerson", null);
exports.PersonController = PersonController = tslib_1.__decorate([
    (0, common_1.Controller)('people/persons'),
    (0, common_1.UseGuards)(authz_1.JwtAuthGuard, authz_1.RolesGuard),
    (0, authz_1.Roles)(authz_1.UserRole.SUPERADMIN, authz_1.UserRole.ADMIN),
    tslib_1.__metadata("design:paramtypes", [typeof (_a = typeof people_1.CreatePersonUseCase !== "undefined" && people_1.CreatePersonUseCase) === "function" ? _a : Object, typeof (_b = typeof people_1.GetPersonUseCase !== "undefined" && people_1.GetPersonUseCase) === "function" ? _b : Object, typeof (_c = typeof people_1.ListPersonsUseCase !== "undefined" && people_1.ListPersonsUseCase) === "function" ? _c : Object, typeof (_d = typeof people_1.UpdatePersonUseCase !== "undefined" && people_1.UpdatePersonUseCase) === "function" ? _d : Object, typeof (_e = typeof people_1.DeletePersonUseCase !== "undefined" && people_1.DeletePersonUseCase) === "function" ? _e : Object])
], PersonController);


/***/ }),
/* 84 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PersonOccupanciesController = exports.UnitOccupancyController = void 0;
const tslib_1 = __webpack_require__(4);
const authz_1 = __webpack_require__(10);
const people_1 = __webpack_require__(72);
const common_1 = __webpack_require__(1);
let UnitOccupancyController = class UnitOccupancyController {
    constructor(createUnitOccupancyUseCase, getUnitOccupancyUseCase, listUnitOccupanciesUseCase, listOccupanciesByPersonUseCase, updateUnitOccupancyUseCase, deleteUnitOccupancyUseCase) {
        this.createUnitOccupancyUseCase = createUnitOccupancyUseCase;
        this.getUnitOccupancyUseCase = getUnitOccupancyUseCase;
        this.listUnitOccupanciesUseCase = listUnitOccupanciesUseCase;
        this.listOccupanciesByPersonUseCase = listOccupanciesByPersonUseCase;
        this.updateUnitOccupancyUseCase = updateUnitOccupancyUseCase;
        this.deleteUnitOccupancyUseCase = deleteUnitOccupancyUseCase;
    }
    async createUnitOccupancy(dto, req) {
        return this.createUnitOccupancyUseCase.execute(dto, req.user.sub);
    }
    async getUnitOccupancies(page, pageSize, unitId, personId, role, activeOnly) {
        const pageNum = page ? parseInt(page, 10) : 1;
        const pageSizeNum = pageSize ? parseInt(pageSize, 10) : 20;
        const filters = {
            ...(unitId && { unitId }),
            ...(personId && { personId }),
            ...(role && { role }),
            ...(activeOnly && { activeOnly: activeOnly === 'true' }),
        };
        return this.listUnitOccupanciesUseCase.execute(pageNum, pageSizeNum, filters);
    }
    async getUnitOccupancy(id) {
        return this.getUnitOccupancyUseCase.execute(id);
    }
    async updateUnitOccupancy(id, dto, req) {
        return this.updateUnitOccupancyUseCase.execute(id, dto, req.user.sub);
    }
    async deleteUnitOccupancy(id, req) {
        return this.deleteUnitOccupancyUseCase.execute(id, req.user.sub);
    }
};
exports.UnitOccupancyController = UnitOccupancyController;
tslib_1.__decorate([
    (0, common_1.Post)(),
    tslib_1.__param(0, (0, common_1.Body)()),
    tslib_1.__param(1, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [typeof (_g = typeof people_1.CreateUnitOccupancyDto !== "undefined" && people_1.CreateUnitOccupancyDto) === "function" ? _g : Object, Object]),
    tslib_1.__metadata("design:returntype", typeof (_h = typeof Promise !== "undefined" && Promise) === "function" ? _h : Object)
], UnitOccupancyController.prototype, "createUnitOccupancy", null);
tslib_1.__decorate([
    (0, common_1.Get)(),
    tslib_1.__param(0, (0, common_1.Query)('page')),
    tslib_1.__param(1, (0, common_1.Query)('pageSize')),
    tslib_1.__param(2, (0, common_1.Query)('unitId')),
    tslib_1.__param(3, (0, common_1.Query)('personId')),
    tslib_1.__param(4, (0, common_1.Query)('role')),
    tslib_1.__param(5, (0, common_1.Query)('activeOnly')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, String, String, String, typeof (_j = typeof people_1.OccupancyRole !== "undefined" && people_1.OccupancyRole) === "function" ? _j : Object, String]),
    tslib_1.__metadata("design:returntype", typeof (_k = typeof Promise !== "undefined" && Promise) === "function" ? _k : Object)
], UnitOccupancyController.prototype, "getUnitOccupancies", null);
tslib_1.__decorate([
    (0, common_1.Get)(':id'),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String]),
    tslib_1.__metadata("design:returntype", typeof (_l = typeof Promise !== "undefined" && Promise) === "function" ? _l : Object)
], UnitOccupancyController.prototype, "getUnitOccupancy", null);
tslib_1.__decorate([
    (0, common_1.Patch)(':id'),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__param(1, (0, common_1.Body)()),
    tslib_1.__param(2, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, typeof (_m = typeof people_1.UpdateUnitOccupancyDto !== "undefined" && people_1.UpdateUnitOccupancyDto) === "function" ? _m : Object, Object]),
    tslib_1.__metadata("design:returntype", typeof (_o = typeof Promise !== "undefined" && Promise) === "function" ? _o : Object)
], UnitOccupancyController.prototype, "updateUnitOccupancy", null);
tslib_1.__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__param(1, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, Object]),
    tslib_1.__metadata("design:returntype", typeof (_p = typeof Promise !== "undefined" && Promise) === "function" ? _p : Object)
], UnitOccupancyController.prototype, "deleteUnitOccupancy", null);
exports.UnitOccupancyController = UnitOccupancyController = tslib_1.__decorate([
    (0, common_1.Controller)('people/occupancies'),
    (0, common_1.UseGuards)(authz_1.JwtAuthGuard, authz_1.RolesGuard),
    (0, authz_1.Roles)(authz_1.UserRole.SUPERADMIN, authz_1.UserRole.ADMIN),
    tslib_1.__metadata("design:paramtypes", [typeof (_a = typeof people_1.CreateUnitOccupancyUseCase !== "undefined" && people_1.CreateUnitOccupancyUseCase) === "function" ? _a : Object, typeof (_b = typeof people_1.GetUnitOccupancyUseCase !== "undefined" && people_1.GetUnitOccupancyUseCase) === "function" ? _b : Object, typeof (_c = typeof people_1.ListUnitOccupanciesUseCase !== "undefined" && people_1.ListUnitOccupanciesUseCase) === "function" ? _c : Object, typeof (_d = typeof people_1.ListOccupanciesByPersonUseCase !== "undefined" && people_1.ListOccupanciesByPersonUseCase) === "function" ? _d : Object, typeof (_e = typeof people_1.UpdateUnitOccupancyUseCase !== "undefined" && people_1.UpdateUnitOccupancyUseCase) === "function" ? _e : Object, typeof (_f = typeof people_1.DeleteUnitOccupancyUseCase !== "undefined" && people_1.DeleteUnitOccupancyUseCase) === "function" ? _f : Object])
], UnitOccupancyController);
// Additional endpoint for convenience
let PersonOccupanciesController = class PersonOccupanciesController {
    constructor(listOccupanciesByPersonUseCase) {
        this.listOccupanciesByPersonUseCase = listOccupanciesByPersonUseCase;
    }
    async getPersonOccupancies(personId) {
        return this.listOccupanciesByPersonUseCase.execute(personId);
    }
};
exports.PersonOccupanciesController = PersonOccupanciesController;
tslib_1.__decorate([
    (0, common_1.Get)(),
    tslib_1.__param(0, (0, common_1.Param)('personId')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String]),
    tslib_1.__metadata("design:returntype", typeof (_r = typeof Promise !== "undefined" && Promise) === "function" ? _r : Object)
], PersonOccupanciesController.prototype, "getPersonOccupancies", null);
exports.PersonOccupanciesController = PersonOccupanciesController = tslib_1.__decorate([
    (0, common_1.Controller)('people/persons/:personId/occupancies'),
    (0, common_1.UseGuards)(authz_1.JwtAuthGuard, authz_1.RolesGuard),
    (0, authz_1.Roles)(authz_1.UserRole.SUPERADMIN, authz_1.UserRole.ADMIN),
    tslib_1.__metadata("design:paramtypes", [typeof (_q = typeof people_1.ListOccupanciesByPersonUseCase !== "undefined" && people_1.ListOccupanciesByPersonUseCase) === "function" ? _q : Object])
], PersonOccupanciesController);


/***/ }),
/* 85 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PropertyModule = void 0;
const tslib_1 = __webpack_require__(4);
const property_1 = __webpack_require__(28);
const common_1 = __webpack_require__(1);
const consortium_controller_1 = __webpack_require__(86);
const property_controller_1 = __webpack_require__(87);
const unit_controller_1 = __webpack_require__(88);
let PropertyModule = class PropertyModule {
};
exports.PropertyModule = PropertyModule;
exports.PropertyModule = PropertyModule = tslib_1.__decorate([
    (0, common_1.Module)({
        controllers: [property_controller_1.PropertyController, consortium_controller_1.ConsortiumController, unit_controller_1.UnitController],
        providers: [
            {
                provide: property_1.PROPERTY_REPOSITORY_TOKEN,
                useClass: property_1.PropertyMockRepository,
            },
            property_1.ListBuildingsUseCase,
            property_1.CreateBuildingUseCase,
            property_1.CreateConsortiumUseCase,
            property_1.GetConsortiumUseCase,
            property_1.UpdateConsortiumUseCase,
            property_1.CreateUnitUseCase,
            property_1.GetUnitUseCase,
            property_1.ListUnitsByBuildingUseCase,
            property_1.UpdateUnitUseCase,
        ],
        exports: [property_1.PROPERTY_REPOSITORY_TOKEN],
    })
], PropertyModule);


/***/ }),
/* 86 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b, _c, _d, _e, _f, _g, _h;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ConsortiumController = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const property_1 = __webpack_require__(28);
const authz_1 = __webpack_require__(10);
let ConsortiumController = class ConsortiumController {
    constructor(createConsortiumUseCase, getConsortiumUseCase, updateConsortiumUseCase) {
        this.createConsortiumUseCase = createConsortiumUseCase;
        this.getConsortiumUseCase = getConsortiumUseCase;
        this.updateConsortiumUseCase = updateConsortiumUseCase;
    }
    async createConsortium(dto, req) {
        const createdBy = req.user.id;
        return this.createConsortiumUseCase.execute(dto, createdBy);
    }
    async getConsortium(id) {
        return this.getConsortiumUseCase.execute(id);
    }
    async updateConsortium(id, dto, req) {
        const updatedBy = req.user.id;
        return this.updateConsortiumUseCase.execute(id, dto, updatedBy);
    }
};
exports.ConsortiumController = ConsortiumController;
tslib_1.__decorate([
    (0, common_1.Post)(),
    tslib_1.__param(0, (0, common_1.Body)()),
    tslib_1.__param(1, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [typeof (_d = typeof property_1.CreateConsortiumDto !== "undefined" && property_1.CreateConsortiumDto) === "function" ? _d : Object, Object]),
    tslib_1.__metadata("design:returntype", typeof (_e = typeof Promise !== "undefined" && Promise) === "function" ? _e : Object)
], ConsortiumController.prototype, "createConsortium", null);
tslib_1.__decorate([
    (0, common_1.Get)(':id'),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String]),
    tslib_1.__metadata("design:returntype", typeof (_f = typeof Promise !== "undefined" && Promise) === "function" ? _f : Object)
], ConsortiumController.prototype, "getConsortium", null);
tslib_1.__decorate([
    (0, common_1.Patch)(':id'),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__param(1, (0, common_1.Body)()),
    tslib_1.__param(2, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, typeof (_g = typeof property_1.UpdateConsortiumDto !== "undefined" && property_1.UpdateConsortiumDto) === "function" ? _g : Object, Object]),
    tslib_1.__metadata("design:returntype", typeof (_h = typeof Promise !== "undefined" && Promise) === "function" ? _h : Object)
], ConsortiumController.prototype, "updateConsortium", null);
exports.ConsortiumController = ConsortiumController = tslib_1.__decorate([
    (0, common_1.Controller)('consortiums'),
    (0, common_1.UseGuards)(authz_1.JwtAuthGuard, authz_1.RolesGuard),
    (0, authz_1.Roles)(authz_1.UserRole.SUPERADMIN, authz_1.UserRole.ADMIN),
    tslib_1.__metadata("design:paramtypes", [typeof (_a = typeof property_1.CreateConsortiumUseCase !== "undefined" && property_1.CreateConsortiumUseCase) === "function" ? _a : Object, typeof (_b = typeof property_1.GetConsortiumUseCase !== "undefined" && property_1.GetConsortiumUseCase) === "function" ? _b : Object, typeof (_c = typeof property_1.UpdateConsortiumUseCase !== "undefined" && property_1.UpdateConsortiumUseCase) === "function" ? _c : Object])
], ConsortiumController);


/***/ }),
/* 87 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b, _c, _d, _e;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PropertyController = void 0;
const tslib_1 = __webpack_require__(4);
const property_1 = __webpack_require__(28);
const common_1 = __webpack_require__(1);
// TODO: Implement RBAC guard
// @UseGuards(RbacGuard)
let PropertyController = class PropertyController {
    constructor(listBuildingsUseCase, createBuildingUseCase) {
        this.listBuildingsUseCase = listBuildingsUseCase;
        this.createBuildingUseCase = createBuildingUseCase;
    }
    async listBuildings() {
        return this.listBuildingsUseCase.execute();
    }
    async createBuilding(dto) {
        // TODO: Get user from JWT token
        const createdBy = 'system'; // Placeholder
        return this.createBuildingUseCase.execute(dto, createdBy);
    }
};
exports.PropertyController = PropertyController;
tslib_1.__decorate([
    (0, common_1.Get)(),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", []),
    tslib_1.__metadata("design:returntype", typeof (_c = typeof Promise !== "undefined" && Promise) === "function" ? _c : Object)
], PropertyController.prototype, "listBuildings", null);
tslib_1.__decorate([
    (0, common_1.Post)(),
    tslib_1.__param(0, (0, common_1.Body)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [typeof (_d = typeof property_1.CreateBuildingDto !== "undefined" && property_1.CreateBuildingDto) === "function" ? _d : Object]),
    tslib_1.__metadata("design:returntype", typeof (_e = typeof Promise !== "undefined" && Promise) === "function" ? _e : Object)
], PropertyController.prototype, "createBuilding", null);
exports.PropertyController = PropertyController = tslib_1.__decorate([
    (0, common_1.Controller)('buildings'),
    tslib_1.__metadata("design:paramtypes", [typeof (_a = typeof property_1.ListBuildingsUseCase !== "undefined" && property_1.ListBuildingsUseCase) === "function" ? _a : Object, typeof (_b = typeof property_1.CreateBuildingUseCase !== "undefined" && property_1.CreateBuildingUseCase) === "function" ? _b : Object])
], PropertyController);


/***/ }),
/* 88 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UnitController = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const property_1 = __webpack_require__(28);
const authz_1 = __webpack_require__(10);
let UnitController = class UnitController {
    constructor(createUnitUseCase, getUnitUseCase, listUnitsByBuildingUseCase, updateUnitUseCase) {
        this.createUnitUseCase = createUnitUseCase;
        this.getUnitUseCase = getUnitUseCase;
        this.listUnitsByBuildingUseCase = listUnitsByBuildingUseCase;
        this.updateUnitUseCase = updateUnitUseCase;
    }
    async createUnit(dto, req) {
        const createdBy = req.user.id;
        return this.createUnitUseCase.execute(dto, createdBy);
    }
    async getUnits(buildingId) {
        if (buildingId) {
            return this.listUnitsByBuildingUseCase.execute(buildingId);
        }
        return [];
    }
    async getUnit(id) {
        return this.getUnitUseCase.execute(id);
    }
    async updateUnit(id, dto, req) {
        const updatedBy = req.user.id;
        return this.updateUnitUseCase.execute(id, dto, updatedBy);
    }
};
exports.UnitController = UnitController;
tslib_1.__decorate([
    (0, common_1.Post)(),
    (0, authz_1.Roles)(authz_1.UserRole.SUPERADMIN, authz_1.UserRole.ADMIN),
    tslib_1.__param(0, (0, common_1.Body)()),
    tslib_1.__param(1, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [typeof (_e = typeof property_1.CreateUnitDto !== "undefined" && property_1.CreateUnitDto) === "function" ? _e : Object, Object]),
    tslib_1.__metadata("design:returntype", typeof (_f = typeof Promise !== "undefined" && Promise) === "function" ? _f : Object)
], UnitController.prototype, "createUnit", null);
tslib_1.__decorate([
    (0, common_1.Get)(),
    tslib_1.__param(0, (0, common_1.Query)('buildingId')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String]),
    tslib_1.__metadata("design:returntype", typeof (_g = typeof Promise !== "undefined" && Promise) === "function" ? _g : Object)
], UnitController.prototype, "getUnits", null);
tslib_1.__decorate([
    (0, common_1.Get)(':id'),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String]),
    tslib_1.__metadata("design:returntype", typeof (_h = typeof Promise !== "undefined" && Promise) === "function" ? _h : Object)
], UnitController.prototype, "getUnit", null);
tslib_1.__decorate([
    (0, common_1.Patch)(':id'),
    (0, authz_1.Roles)(authz_1.UserRole.SUPERADMIN, authz_1.UserRole.ADMIN),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__param(1, (0, common_1.Body)()),
    tslib_1.__param(2, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, typeof (_j = typeof property_1.UpdateUnitDto !== "undefined" && property_1.UpdateUnitDto) === "function" ? _j : Object, Object]),
    tslib_1.__metadata("design:returntype", typeof (_k = typeof Promise !== "undefined" && Promise) === "function" ? _k : Object)
], UnitController.prototype, "updateUnit", null);
exports.UnitController = UnitController = tslib_1.__decorate([
    (0, common_1.Controller)('units'),
    (0, common_1.UseGuards)(authz_1.JwtAuthGuard, authz_1.RolesGuard),
    (0, authz_1.Roles)(authz_1.UserRole.SUPERADMIN, authz_1.UserRole.ADMIN, authz_1.UserRole.OWNER, authz_1.UserRole.TENANT),
    tslib_1.__metadata("design:paramtypes", [typeof (_a = typeof property_1.CreateUnitUseCase !== "undefined" && property_1.CreateUnitUseCase) === "function" ? _a : Object, typeof (_b = typeof property_1.GetUnitUseCase !== "undefined" && property_1.GetUnitUseCase) === "function" ? _b : Object, typeof (_c = typeof property_1.ListUnitsByBuildingUseCase !== "undefined" && property_1.ListUnitsByBuildingUseCase) === "function" ? _c : Object, typeof (_d = typeof property_1.UpdateUnitUseCase !== "undefined" && property_1.UpdateUnitUseCase) === "function" ? _d : Object])
], UnitController);


/***/ }),
/* 89 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.WorkOrdersModule = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const work_orders_1 = __webpack_require__(90);
const work_orders_controller_1 = __webpack_require__(95);
let WorkOrdersModule = class WorkOrdersModule {
};
exports.WorkOrdersModule = WorkOrdersModule;
exports.WorkOrdersModule = WorkOrdersModule = tslib_1.__decorate([
    (0, common_1.Module)({
        imports: [],
        controllers: [work_orders_controller_1.WorkOrdersController, work_orders_controller_1.ProviderWorkOrdersController],
        providers: [
            work_orders_1.CreateWorkOrderUseCase,
            work_orders_1.GetWorkOrderUseCase,
            work_orders_1.ListWorkOrdersUseCase,
            work_orders_1.ListWorkOrdersByProviderUseCase,
            work_orders_1.UpdateWorkOrderUseCase,
            work_orders_1.CloseWorkOrderUseCase,
            work_orders_1.DeleteWorkOrderUseCase,
            {
                provide: work_orders_1.WORK_ORDERS_REPOSITORY_TOKEN,
                useClass: work_orders_1.WorkOrdersMockRepository,
            },
        ],
        exports: [work_orders_1.WORK_ORDERS_REPOSITORY_TOKEN],
    })
], WorkOrdersModule);


/***/ }),
/* 90 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
const tslib_1 = __webpack_require__(4);
// Domain entities
tslib_1.__exportStar(__webpack_require__(91), exports);
// Application DTOs and Use Cases
tslib_1.__exportStar(__webpack_require__(92), exports);
tslib_1.__exportStar(__webpack_require__(93), exports);
// Infrastructure repository
tslib_1.__exportStar(__webpack_require__(94), exports);


/***/ }),
/* 91 */
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.WorkOrder = exports.WorkOrderPriority = exports.WorkOrderStatus = void 0;
var WorkOrderStatus;
(function (WorkOrderStatus) {
    WorkOrderStatus["PENDING"] = "PENDING";
    WorkOrderStatus["IN_PROGRESS"] = "IN_PROGRESS";
    WorkOrderStatus["DONE"] = "DONE";
    WorkOrderStatus["CANCELLED"] = "CANCELLED";
})(WorkOrderStatus || (exports.WorkOrderStatus = WorkOrderStatus = {}));
var WorkOrderPriority;
(function (WorkOrderPriority) {
    WorkOrderPriority["LOW"] = "LOW";
    WorkOrderPriority["MEDIUM"] = "MEDIUM";
    WorkOrderPriority["HIGH"] = "HIGH";
    WorkOrderPriority["URGENT"] = "URGENT";
})(WorkOrderPriority || (exports.WorkOrderPriority = WorkOrderPriority = {}));
class WorkOrder {
    constructor(id, consortiumId, title, description, status, priority, providerId, estimatedCost, actualCost, scheduledDate, completedAt, createdAt, updatedAt, createdBy, updatedBy, deletedAt = null) {
        this.id = id;
        this.consortiumId = consortiumId;
        this.title = title;
        this.description = description;
        this.status = status;
        this.priority = priority;
        this.providerId = providerId;
        this.estimatedCost = estimatedCost;
        this.actualCost = actualCost;
        this.scheduledDate = scheduledDate;
        this.completedAt = completedAt;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.createdBy = createdBy;
        this.updatedBy = updatedBy;
        this.deletedAt = deletedAt;
    }
    static create(consortiumId, title, description, priority, createdBy, providerId, estimatedCost, scheduledDate) {
        const now = new Date();
        return new WorkOrder(`work-order-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`, consortiumId, title, description, WorkOrderStatus.PENDING, priority, providerId || null, estimatedCost || null, null, scheduledDate || null, null, now, now, createdBy, createdBy);
    }
    update(title, description, priority, updatedBy, providerId, estimatedCost, scheduledDate) {
        return new WorkOrder(this.id, this.consortiumId, title, description, this.status, priority, providerId !== undefined ? providerId : this.providerId, estimatedCost !== undefined ? estimatedCost : this.estimatedCost, this.actualCost, scheduledDate !== undefined ? scheduledDate : this.scheduledDate, this.completedAt, this.createdAt, new Date(), this.createdBy, updatedBy, this.deletedAt);
    }
    updateStatus(status, updatedBy) {
        return new WorkOrder(this.id, this.consortiumId, this.title, this.description, status, this.priority, this.providerId, this.estimatedCost, this.actualCost, this.scheduledDate, this.completedAt, this.createdAt, new Date(), this.createdBy, updatedBy, this.deletedAt);
    }
    assignProvider(providerId, updatedBy) {
        return new WorkOrder(this.id, this.consortiumId, this.title, this.description, this.status, this.priority, providerId, this.estimatedCost, this.actualCost, this.scheduledDate, this.completedAt, this.createdAt, new Date(), this.createdBy, updatedBy, this.deletedAt);
    }
    markDone(actualCost, updatedBy) {
        if (this.status === WorkOrderStatus.DONE) {
            throw new Error('Work order is already completed');
        }
        return new WorkOrder(this.id, this.consortiumId, this.title, this.description, WorkOrderStatus.DONE, this.priority, this.providerId, this.estimatedCost, actualCost, this.scheduledDate, new Date(), this.createdAt, new Date(), this.createdBy, updatedBy, this.deletedAt);
    }
    softDelete(deletedBy) {
        return new WorkOrder(this.id, this.consortiumId, this.title, this.description, this.status, this.priority, this.providerId, this.estimatedCost, this.actualCost, this.scheduledDate, this.completedAt, this.createdAt, new Date(), this.createdBy, deletedBy, new Date());
    }
    isDeleted() {
        return this.deletedAt !== null;
    }
    isCompleted() {
        return this.status === WorkOrderStatus.DONE;
    }
    isOverdue() {
        return this.scheduledDate !== null &&
            this.status !== WorkOrderStatus.DONE &&
            new Date() > this.scheduledDate;
    }
}
exports.WorkOrder = WorkOrder;


/***/ }),
/* 92 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PaginatedWorkOrdersDto = exports.WorkOrderResponseDto = exports.CloseWorkOrderDto = exports.UpdateWorkOrderDto = exports.CreateWorkOrderDto = void 0;
const tslib_1 = __webpack_require__(4);
const class_validator_1 = __webpack_require__(9);
const work_order_entity_1 = __webpack_require__(91);
class CreateWorkOrderDto {
}
exports.CreateWorkOrderDto = CreateWorkOrderDto;
tslib_1.__decorate([
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsNotEmpty)(),
    tslib_1.__metadata("design:type", String)
], CreateWorkOrderDto.prototype, "consortiumId", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    tslib_1.__metadata("design:type", String)
], CreateWorkOrderDto.prototype, "title", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    tslib_1.__metadata("design:type", String)
], CreateWorkOrderDto.prototype, "description", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsEnum)(work_order_entity_1.WorkOrderPriority),
    tslib_1.__metadata("design:type", typeof (_a = typeof work_order_entity_1.WorkOrderPriority !== "undefined" && work_order_entity_1.WorkOrderPriority) === "function" ? _a : Object)
], CreateWorkOrderDto.prototype, "priority", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], CreateWorkOrderDto.prototype, "providerId", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", Number)
], CreateWorkOrderDto.prototype, "estimatedCost", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], CreateWorkOrderDto.prototype, "scheduledDate", void 0);
class UpdateWorkOrderDto {
}
exports.UpdateWorkOrderDto = UpdateWorkOrderDto;
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], UpdateWorkOrderDto.prototype, "title", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], UpdateWorkOrderDto.prototype, "description", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsEnum)(work_order_entity_1.WorkOrderPriority),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", typeof (_b = typeof work_order_entity_1.WorkOrderPriority !== "undefined" && work_order_entity_1.WorkOrderPriority) === "function" ? _b : Object)
], UpdateWorkOrderDto.prototype, "priority", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsEnum)(work_order_entity_1.WorkOrderStatus),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", typeof (_c = typeof work_order_entity_1.WorkOrderStatus !== "undefined" && work_order_entity_1.WorkOrderStatus) === "function" ? _c : Object)
], UpdateWorkOrderDto.prototype, "status", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], UpdateWorkOrderDto.prototype, "providerId", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", Number)
], UpdateWorkOrderDto.prototype, "estimatedCost", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    tslib_1.__metadata("design:type", String)
], UpdateWorkOrderDto.prototype, "scheduledDate", void 0);
class CloseWorkOrderDto {
}
exports.CloseWorkOrderDto = CloseWorkOrderDto;
tslib_1.__decorate([
    (0, class_validator_1.IsNumber)(),
    tslib_1.__metadata("design:type", Number)
], CloseWorkOrderDto.prototype, "actualCost", void 0);
class WorkOrderResponseDto {
    constructor(data) {
        Object.assign(this, data);
    }
    static fromDomain(workOrder) {
        return new WorkOrderResponseDto(workOrder);
    }
}
exports.WorkOrderResponseDto = WorkOrderResponseDto;
class PaginatedWorkOrdersDto {
    constructor(data, page, pageSize, total) {
        this.data = data;
        this.meta = { page, pageSize, total };
    }
}
exports.PaginatedWorkOrdersDto = PaginatedWorkOrdersDto;


/***/ }),
/* 93 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b, _c, _d, _e, _f, _g;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DeleteWorkOrderUseCase = exports.CloseWorkOrderUseCase = exports.UpdateWorkOrderUseCase = exports.ListWorkOrdersByProviderUseCase = exports.ListWorkOrdersUseCase = exports.GetWorkOrderUseCase = exports.CreateWorkOrderUseCase = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const work_order_entity_1 = __webpack_require__(91);
const work_orders_mock_repository_1 = __webpack_require__(94);
const work_order_dtos_1 = __webpack_require__(92);
let CreateWorkOrderUseCase = class CreateWorkOrderUseCase {
    constructor(workOrdersRepository) {
        this.workOrdersRepository = workOrdersRepository;
    }
    async execute(dto, createdBy) {
        const workOrder = work_order_entity_1.WorkOrder.create(dto.consortiumId, dto.title, dto.description, dto.priority, createdBy, dto.providerId, dto.estimatedCost, dto.scheduledDate ? new Date(dto.scheduledDate) : undefined);
        const saved = await this.workOrdersRepository.createWorkOrder(workOrder);
        return work_order_dtos_1.WorkOrderResponseDto.fromDomain(saved);
    }
};
exports.CreateWorkOrderUseCase = CreateWorkOrderUseCase;
exports.CreateWorkOrderUseCase = CreateWorkOrderUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(work_orders_mock_repository_1.WORK_ORDERS_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_a = typeof work_orders_mock_repository_1.IWorkOrdersRepository !== "undefined" && work_orders_mock_repository_1.IWorkOrdersRepository) === "function" ? _a : Object])
], CreateWorkOrderUseCase);
let GetWorkOrderUseCase = class GetWorkOrderUseCase {
    constructor(workOrdersRepository) {
        this.workOrdersRepository = workOrdersRepository;
    }
    async execute(id) {
        const workOrder = await this.workOrdersRepository.findWorkOrderById(id);
        if (!workOrder)
            throw new common_1.NotFoundException('Work order not found');
        return work_order_dtos_1.WorkOrderResponseDto.fromDomain(workOrder);
    }
};
exports.GetWorkOrderUseCase = GetWorkOrderUseCase;
exports.GetWorkOrderUseCase = GetWorkOrderUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(work_orders_mock_repository_1.WORK_ORDERS_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_b = typeof work_orders_mock_repository_1.IWorkOrdersRepository !== "undefined" && work_orders_mock_repository_1.IWorkOrdersRepository) === "function" ? _b : Object])
], GetWorkOrderUseCase);
let ListWorkOrdersUseCase = class ListWorkOrdersUseCase {
    constructor(workOrdersRepository) {
        this.workOrdersRepository = workOrdersRepository;
    }
    async execute(page = 1, pageSize = 20, filters) {
        const { workOrders, total } = await this.workOrdersRepository.findAllWorkOrders(page, pageSize, filters);
        const dtos = workOrders.map(wo => work_order_dtos_1.WorkOrderResponseDto.fromDomain(wo));
        return new work_order_dtos_1.PaginatedWorkOrdersDto(dtos, page, pageSize, total);
    }
};
exports.ListWorkOrdersUseCase = ListWorkOrdersUseCase;
exports.ListWorkOrdersUseCase = ListWorkOrdersUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(work_orders_mock_repository_1.WORK_ORDERS_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_c = typeof work_orders_mock_repository_1.IWorkOrdersRepository !== "undefined" && work_orders_mock_repository_1.IWorkOrdersRepository) === "function" ? _c : Object])
], ListWorkOrdersUseCase);
let ListWorkOrdersByProviderUseCase = class ListWorkOrdersByProviderUseCase {
    constructor(workOrdersRepository) {
        this.workOrdersRepository = workOrdersRepository;
    }
    async execute(providerId) {
        const workOrders = await this.workOrdersRepository.findWorkOrdersByProviderId(providerId);
        return workOrders.map(wo => work_order_dtos_1.WorkOrderResponseDto.fromDomain(wo));
    }
};
exports.ListWorkOrdersByProviderUseCase = ListWorkOrdersByProviderUseCase;
exports.ListWorkOrdersByProviderUseCase = ListWorkOrdersByProviderUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(work_orders_mock_repository_1.WORK_ORDERS_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_d = typeof work_orders_mock_repository_1.IWorkOrdersRepository !== "undefined" && work_orders_mock_repository_1.IWorkOrdersRepository) === "function" ? _d : Object])
], ListWorkOrdersByProviderUseCase);
let UpdateWorkOrderUseCase = class UpdateWorkOrderUseCase {
    constructor(workOrdersRepository) {
        this.workOrdersRepository = workOrdersRepository;
    }
    async execute(id, dto, updatedBy) {
        const workOrder = await this.workOrdersRepository.findWorkOrderById(id);
        if (!workOrder)
            throw new common_1.NotFoundException('Work order not found');
        let updated = workOrder;
        // Update basic fields
        if (dto.title || dto.description || dto.priority || dto.providerId !== undefined || dto.estimatedCost !== undefined || dto.scheduledDate !== undefined) {
            updated = workOrder.update(dto.title || workOrder.title, dto.description || workOrder.description, dto.priority || workOrder.priority, updatedBy, dto.providerId, dto.estimatedCost, dto.scheduledDate ? new Date(dto.scheduledDate) : undefined);
        }
        // Update status if provided
        if (dto.status && dto.status !== workOrder.status) {
            updated = updated.updateStatus(dto.status, updatedBy);
        }
        const saved = await this.workOrdersRepository.updateWorkOrder(updated);
        return work_order_dtos_1.WorkOrderResponseDto.fromDomain(saved);
    }
};
exports.UpdateWorkOrderUseCase = UpdateWorkOrderUseCase;
exports.UpdateWorkOrderUseCase = UpdateWorkOrderUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(work_orders_mock_repository_1.WORK_ORDERS_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_e = typeof work_orders_mock_repository_1.IWorkOrdersRepository !== "undefined" && work_orders_mock_repository_1.IWorkOrdersRepository) === "function" ? _e : Object])
], UpdateWorkOrderUseCase);
let CloseWorkOrderUseCase = class CloseWorkOrderUseCase {
    constructor(workOrdersRepository) {
        this.workOrdersRepository = workOrdersRepository;
    }
    async execute(id, dto, updatedBy) {
        const workOrder = await this.workOrdersRepository.findWorkOrderById(id);
        if (!workOrder)
            throw new common_1.NotFoundException('Work order not found');
        const closed = workOrder.markDone(dto.actualCost, updatedBy);
        const saved = await this.workOrdersRepository.updateWorkOrder(closed);
        return work_order_dtos_1.WorkOrderResponseDto.fromDomain(saved);
    }
};
exports.CloseWorkOrderUseCase = CloseWorkOrderUseCase;
exports.CloseWorkOrderUseCase = CloseWorkOrderUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(work_orders_mock_repository_1.WORK_ORDERS_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_f = typeof work_orders_mock_repository_1.IWorkOrdersRepository !== "undefined" && work_orders_mock_repository_1.IWorkOrdersRepository) === "function" ? _f : Object])
], CloseWorkOrderUseCase);
let DeleteWorkOrderUseCase = class DeleteWorkOrderUseCase {
    constructor(workOrdersRepository) {
        this.workOrdersRepository = workOrdersRepository;
    }
    async execute(id, deletedBy) {
        const workOrder = await this.workOrdersRepository.findWorkOrderById(id);
        if (!workOrder)
            throw new common_1.NotFoundException('Work order not found');
        await this.workOrdersRepository.deleteWorkOrder(id, deletedBy);
    }
};
exports.DeleteWorkOrderUseCase = DeleteWorkOrderUseCase;
exports.DeleteWorkOrderUseCase = DeleteWorkOrderUseCase = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, common_1.Inject)(work_orders_mock_repository_1.WORK_ORDERS_REPOSITORY_TOKEN)),
    tslib_1.__metadata("design:paramtypes", [typeof (_g = typeof work_orders_mock_repository_1.IWorkOrdersRepository !== "undefined" && work_orders_mock_repository_1.IWorkOrdersRepository) === "function" ? _g : Object])
], DeleteWorkOrderUseCase);


/***/ }),
/* 94 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.WorkOrdersMockRepository = exports.WORK_ORDERS_REPOSITORY_TOKEN = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const work_order_entity_1 = __webpack_require__(91);
exports.WORK_ORDERS_REPOSITORY_TOKEN = 'WORK_ORDERS_REPOSITORY';
let WorkOrdersMockRepository = class WorkOrdersMockRepository {
    constructor() {
        this.workOrders = [];
        // Initialize with seed data
        const now = new Date();
        const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
        const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
        this.workOrders = [
            work_order_entity_1.WorkOrder.create('consortium-mock-1', 'Reparación ascensor', 'El ascensor del edificio no funciona correctamente', work_order_entity_1.WorkOrderPriority.HIGH, 'system', 'provider-mock-1', 15000, tomorrow),
            work_order_entity_1.WorkOrder.create('consortium-mock-1', 'Limpieza tanque de agua', 'Limpieza y desinfección del tanque de agua', work_order_entity_1.WorkOrderPriority.MEDIUM, 'system', 'provider-mock-2', 8000, nextWeek),
            work_order_entity_1.WorkOrder.create('consortium-mock-2', 'Pintura hall de entrada', 'Pintar las paredes del hall de entrada', work_order_entity_1.WorkOrderPriority.LOW, 'system', undefined, 12000),
        ];
        // Update some statuses
        this.workOrders[0] = this.workOrders[0].updateStatus(work_order_entity_1.WorkOrderStatus.IN_PROGRESS, 'system');
        this.workOrders[1] = this.workOrders[1].markDone(7500, 'system');
    }
    async findWorkOrderById(id) {
        return this.workOrders.find(wo => wo.id === id && !wo.isDeleted()) || null;
    }
    async findAllWorkOrders(page, pageSize, filters) {
        let filteredWorkOrders = this.workOrders.filter(wo => !wo.isDeleted());
        if (filters?.consortiumId) {
            filteredWorkOrders = filteredWorkOrders.filter(wo => wo.consortiumId === filters.consortiumId);
        }
        if (filters?.status) {
            filteredWorkOrders = filteredWorkOrders.filter(wo => wo.status === filters.status);
        }
        if (filters?.priority) {
            filteredWorkOrders = filteredWorkOrders.filter(wo => wo.priority === filters.priority);
        }
        if (filters?.providerId) {
            filteredWorkOrders = filteredWorkOrders.filter(wo => wo.providerId === filters.providerId);
        }
        const total = filteredWorkOrders.length;
        const startIndex = (page - 1) * pageSize;
        const endIndex = startIndex + pageSize;
        const paginatedWorkOrders = filteredWorkOrders.slice(startIndex, endIndex);
        return { workOrders: paginatedWorkOrders, total };
    }
    async findWorkOrdersByProviderId(providerId) {
        return this.workOrders.filter(wo => wo.providerId === providerId && !wo.isDeleted());
    }
    async createWorkOrder(workOrder) {
        this.workOrders.push(workOrder);
        return workOrder;
    }
    async updateWorkOrder(workOrder) {
        const index = this.workOrders.findIndex(wo => wo.id === workOrder.id);
        if (index >= 0) {
            this.workOrders[index] = workOrder;
        }
        return workOrder;
    }
    async deleteWorkOrder(id, deletedBy) {
        const index = this.workOrders.findIndex(wo => wo.id === id);
        if (index >= 0) {
            this.workOrders[index] = this.workOrders[index].softDelete(deletedBy);
        }
    }
};
exports.WorkOrdersMockRepository = WorkOrdersMockRepository;
exports.WorkOrdersMockRepository = WorkOrdersMockRepository = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__metadata("design:paramtypes", [])
], WorkOrdersMockRepository);


/***/ }),
/* 95 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ProviderWorkOrdersController = exports.WorkOrdersController = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const authz_1 = __webpack_require__(10);
const work_orders_1 = __webpack_require__(90);
let WorkOrdersController = class WorkOrdersController {
    constructor(createWorkOrderUseCase, getWorkOrderUseCase, listWorkOrdersUseCase, listWorkOrdersByProviderUseCase, updateWorkOrderUseCase, closeWorkOrderUseCase, deleteWorkOrderUseCase) {
        this.createWorkOrderUseCase = createWorkOrderUseCase;
        this.getWorkOrderUseCase = getWorkOrderUseCase;
        this.listWorkOrdersUseCase = listWorkOrdersUseCase;
        this.listWorkOrdersByProviderUseCase = listWorkOrdersByProviderUseCase;
        this.updateWorkOrderUseCase = updateWorkOrderUseCase;
        this.closeWorkOrderUseCase = closeWorkOrderUseCase;
        this.deleteWorkOrderUseCase = deleteWorkOrderUseCase;
    }
    async createWorkOrder(dto, req) {
        return this.createWorkOrderUseCase.execute(dto, req.user.sub);
    }
    async getWorkOrders(page, pageSize, consortiumId, status, priority, providerId) {
        const pageNum = page ? parseInt(page, 10) : 1;
        const pageSizeNum = pageSize ? parseInt(pageSize, 10) : 20;
        const filters = {
            ...(consortiumId && { consortiumId }),
            ...(status && { status }),
            ...(priority && { priority }),
            ...(providerId && { providerId }),
        };
        return this.listWorkOrdersUseCase.execute(pageNum, pageSizeNum, filters);
    }
    async getWorkOrder(id) {
        return this.getWorkOrderUseCase.execute(id);
    }
    async updateWorkOrder(id, dto, req) {
        return this.updateWorkOrderUseCase.execute(id, dto, req.user.sub);
    }
    async closeWorkOrder(id, dto, req) {
        return this.closeWorkOrderUseCase.execute(id, dto, req.user.sub);
    }
    async deleteWorkOrder(id, req) {
        return this.deleteWorkOrderUseCase.execute(id, req.user.sub);
    }
};
exports.WorkOrdersController = WorkOrdersController;
tslib_1.__decorate([
    (0, common_1.Post)(),
    (0, authz_1.Roles)(authz_1.UserRole.SUPERADMIN, authz_1.UserRole.ADMIN),
    tslib_1.__param(0, (0, common_1.Body)()),
    tslib_1.__param(1, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [typeof (_h = typeof work_orders_1.CreateWorkOrderDto !== "undefined" && work_orders_1.CreateWorkOrderDto) === "function" ? _h : Object, Object]),
    tslib_1.__metadata("design:returntype", typeof (_j = typeof Promise !== "undefined" && Promise) === "function" ? _j : Object)
], WorkOrdersController.prototype, "createWorkOrder", null);
tslib_1.__decorate([
    (0, common_1.Get)(),
    (0, authz_1.Roles)(authz_1.UserRole.SUPERADMIN, authz_1.UserRole.ADMIN, authz_1.UserRole.PROVIDER, authz_1.UserRole.EMPLOYEE),
    tslib_1.__param(0, (0, common_1.Query)('page')),
    tslib_1.__param(1, (0, common_1.Query)('pageSize')),
    tslib_1.__param(2, (0, common_1.Query)('consortiumId')),
    tslib_1.__param(3, (0, common_1.Query)('status')),
    tslib_1.__param(4, (0, common_1.Query)('priority')),
    tslib_1.__param(5, (0, common_1.Query)('providerId')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, String, String, typeof (_k = typeof work_orders_1.WorkOrderStatus !== "undefined" && work_orders_1.WorkOrderStatus) === "function" ? _k : Object, typeof (_l = typeof work_orders_1.WorkOrderPriority !== "undefined" && work_orders_1.WorkOrderPriority) === "function" ? _l : Object, String]),
    tslib_1.__metadata("design:returntype", typeof (_m = typeof Promise !== "undefined" && Promise) === "function" ? _m : Object)
], WorkOrdersController.prototype, "getWorkOrders", null);
tslib_1.__decorate([
    (0, common_1.Get)(':id'),
    (0, authz_1.Roles)(authz_1.UserRole.SUPERADMIN, authz_1.UserRole.ADMIN, authz_1.UserRole.PROVIDER, authz_1.UserRole.EMPLOYEE),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String]),
    tslib_1.__metadata("design:returntype", typeof (_o = typeof Promise !== "undefined" && Promise) === "function" ? _o : Object)
], WorkOrdersController.prototype, "getWorkOrder", null);
tslib_1.__decorate([
    (0, common_1.Patch)(':id'),
    (0, authz_1.Roles)(authz_1.UserRole.SUPERADMIN, authz_1.UserRole.ADMIN, authz_1.UserRole.PROVIDER, authz_1.UserRole.EMPLOYEE),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__param(1, (0, common_1.Body)()),
    tslib_1.__param(2, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, typeof (_p = typeof work_orders_1.UpdateWorkOrderDto !== "undefined" && work_orders_1.UpdateWorkOrderDto) === "function" ? _p : Object, Object]),
    tslib_1.__metadata("design:returntype", typeof (_q = typeof Promise !== "undefined" && Promise) === "function" ? _q : Object)
], WorkOrdersController.prototype, "updateWorkOrder", null);
tslib_1.__decorate([
    (0, common_1.Post)(':id/close'),
    (0, authz_1.Roles)(authz_1.UserRole.SUPERADMIN, authz_1.UserRole.ADMIN, authz_1.UserRole.PROVIDER, authz_1.UserRole.EMPLOYEE),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__param(1, (0, common_1.Body)()),
    tslib_1.__param(2, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, typeof (_r = typeof work_orders_1.CloseWorkOrderDto !== "undefined" && work_orders_1.CloseWorkOrderDto) === "function" ? _r : Object, Object]),
    tslib_1.__metadata("design:returntype", typeof (_s = typeof Promise !== "undefined" && Promise) === "function" ? _s : Object)
], WorkOrdersController.prototype, "closeWorkOrder", null);
tslib_1.__decorate([
    (0, common_1.Delete)(':id'),
    (0, authz_1.Roles)(authz_1.UserRole.SUPERADMIN, authz_1.UserRole.ADMIN),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__param(1, (0, common_1.Request)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, Object]),
    tslib_1.__metadata("design:returntype", typeof (_t = typeof Promise !== "undefined" && Promise) === "function" ? _t : Object)
], WorkOrdersController.prototype, "deleteWorkOrder", null);
exports.WorkOrdersController = WorkOrdersController = tslib_1.__decorate([
    (0, common_1.Controller)('work-orders'),
    (0, common_1.UseGuards)(authz_1.JwtAuthGuard, authz_1.RolesGuard),
    tslib_1.__metadata("design:paramtypes", [typeof (_a = typeof work_orders_1.CreateWorkOrderUseCase !== "undefined" && work_orders_1.CreateWorkOrderUseCase) === "function" ? _a : Object, typeof (_b = typeof work_orders_1.GetWorkOrderUseCase !== "undefined" && work_orders_1.GetWorkOrderUseCase) === "function" ? _b : Object, typeof (_c = typeof work_orders_1.ListWorkOrdersUseCase !== "undefined" && work_orders_1.ListWorkOrdersUseCase) === "function" ? _c : Object, typeof (_d = typeof work_orders_1.ListWorkOrdersByProviderUseCase !== "undefined" && work_orders_1.ListWorkOrdersByProviderUseCase) === "function" ? _d : Object, typeof (_e = typeof work_orders_1.UpdateWorkOrderUseCase !== "undefined" && work_orders_1.UpdateWorkOrderUseCase) === "function" ? _e : Object, typeof (_f = typeof work_orders_1.CloseWorkOrderUseCase !== "undefined" && work_orders_1.CloseWorkOrderUseCase) === "function" ? _f : Object, typeof (_g = typeof work_orders_1.DeleteWorkOrderUseCase !== "undefined" && work_orders_1.DeleteWorkOrderUseCase) === "function" ? _g : Object])
], WorkOrdersController);
let ProviderWorkOrdersController = class ProviderWorkOrdersController {
    constructor(listWorkOrdersByProviderUseCase) {
        this.listWorkOrdersByProviderUseCase = listWorkOrdersByProviderUseCase;
    }
    async getProviderWorkOrders(providerId) {
        return this.listWorkOrdersByProviderUseCase.execute(providerId);
    }
};
exports.ProviderWorkOrdersController = ProviderWorkOrdersController;
tslib_1.__decorate([
    (0, common_1.Get)(),
    tslib_1.__param(0, (0, common_1.Param)('providerId')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String]),
    tslib_1.__metadata("design:returntype", typeof (_v = typeof Promise !== "undefined" && Promise) === "function" ? _v : Object)
], ProviderWorkOrdersController.prototype, "getProviderWorkOrders", null);
exports.ProviderWorkOrdersController = ProviderWorkOrdersController = tslib_1.__decorate([
    (0, common_1.Controller)('work-orders/provider/:providerId'),
    (0, common_1.UseGuards)(authz_1.JwtAuthGuard, authz_1.RolesGuard),
    (0, authz_1.Roles)(authz_1.UserRole.SUPERADMIN, authz_1.UserRole.ADMIN, authz_1.UserRole.PROVIDER, authz_1.UserRole.EMPLOYEE),
    tslib_1.__metadata("design:paramtypes", [typeof (_u = typeof work_orders_1.ListWorkOrdersByProviderUseCase !== "undefined" && work_orders_1.ListWorkOrdersByProviderUseCase) === "function" ? _u : Object])
], ProviderWorkOrdersController);


/***/ })
/******/ 	]);
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
var exports = __webpack_exports__;

Object.defineProperty(exports, "__esModule", ({ value: true }));
const common_1 = __webpack_require__(1);
const core_1 = __webpack_require__(2);
const app_module_1 = __webpack_require__(3);
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    // CORS configuration
    app.enableCors({
        origin: ['http://localhost:4200', 'http://localhost:5173'],
        credentials: true,
    });
    // Global prefix
    const globalPrefix = 'api/v1';
    app.setGlobalPrefix(globalPrefix);
    // Global validation pipe
    app.useGlobalPipes(new common_1.ValidationPipe({
        transform: true,
        whitelist: true,
        forbidNonWhitelisted: true,
    }));
    const port = process.env.PORT || 3000;
    await app.listen(port);
    common_1.Logger.log(`🚀 Application is running on: http://localhost:${port}/${globalPrefix}`);
}
bootstrap();

})();

/******/ })()
;
//# sourceMappingURL=main.js.map