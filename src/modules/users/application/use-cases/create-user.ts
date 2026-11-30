import { UserAlreadyExistsError } from '@/modules/users/domain/errors/user-already-exists-error';
import { EmailNormalizer } from '@/modules/users/domain/normalizers/email-normalizer';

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
        const email = EmailNormalizer.normalize(data.email);
        const emailAlreadyExists = await this.usersRepository.existsByEmail(email);

        if (emailAlreadyExists) {
            throw new UserAlreadyExistsError('User with this email already exists');
        }

        const passwordHash = await this.passwordHasher.hash(data.password);

        return this.usersRepository.create({
            name: data.name,
            email,
            passwordHash,
            role: 'user',
            isActive: true,
        });
    }
}
