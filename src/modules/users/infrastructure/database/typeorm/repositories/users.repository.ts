import type { Repository } from 'typeorm';

import type { UserEntity } from '@/modules/users/infrastructure/database/typeorm/entities/user.entity';
import type { CreateUserRepositoryData } from '@/modules/users/domain/repositories/users-repository';

import { User } from '@/modules/users/domain/entities/user';

export class UsersRepository {
    constructor(private readonly repository: Repository<UserEntity>) {}

    async existsByEmail(email: string): Promise<boolean> {
        return this.repository.exists({
            where: { email },
        });
    }

    async create(userData: CreateUserRepositoryData): Promise<User> {
        const userEntity = this.repository.create(userData);
        const savedUserEntity = await this.repository.save(userEntity);

        return new User(savedUserEntity);
    }
}
