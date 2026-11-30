import { UserAlreadyExistsError } from '@/modules/users/domain/errors/user-already-exists-error';

import type { CreateUserData } from '@/modules/users/application/dtos/create-user-data';
import type { PasswordHasher } from '@/modules/users/application/providers/password-hasher';
import type { User } from '@/modules/users/domain/entities/user';
import type { UsersRepository } from '@/modules/users/domain/repositories/users-repository';

export class CreateUser {
    constructor(
        private readonly usersRepository: UsersRepository,
        private readonly passwordHasher: PasswordHasher,
    ) {}

    public async execute(data: CreateUserData): Promise<User> {
        const emailAlreadyExists = await this.usersRepository.existsByEmail(data.email);

        if (emailAlreadyExists) {
            throw new UserAlreadyExistsError('User with this email already exists');
        }

        const passwordHash = await this.passwordHasher.hash(data.password);

        return this.usersRepository.create({
            name: data.name,
            email: data.email,
            passwordHash,
            role: 'user',
            isActive: true,
        });
    }
}
