import type { DataSource } from 'typeorm';

import { CreateUser } from '@/modules/users/application/use-cases/create-user';
import { UserEntity } from '@/modules/users/infrastructure/database/typeorm/entities/user.entity';
import { UsersRepository } from '@/modules/users/infrastructure/database/typeorm/repositories/users.repository';
import { BcryptPasswordHasher } from '@/modules/users/infrastructure/security/bcrypt-password-hasher';
import { UsersController } from '@/modules/users/presentation/controllers/users.controller';
import { UsersHandler } from '@/modules/users/presentation/handlers/users.handler';
import { createUsersRoutes } from '@/modules/users/presentation/routes/users.routes';

export function createUsersModule(dataSource: DataSource) {
    const userEntityRepository = dataSource.getRepository(UserEntity);

    const usersRepository = new UsersRepository(userEntityRepository);
    const passwordHasher = new BcryptPasswordHasher();

    const createUser = new CreateUser(usersRepository, passwordHasher);
    const usersController = new UsersController(createUser);
    const usersHandler = new UsersHandler(usersController);

    return createUsersRoutes(usersHandler);
}
