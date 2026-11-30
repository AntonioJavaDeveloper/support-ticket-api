import { beforeEach, describe, expect, it, vi } from 'vitest';

import { CreateUser } from '@/modules/users/application/use-cases/create-user';
import { CreateUserDataBuilder } from '../builders/create-user-data.builder';
import { UserAlreadyExistsError } from '@/modules/users/domain/errors/user-already-exists-error';
import type { UsersRepository } from '@/modules/users/domain/repositories/users-repository';

describe('CreateUser', () => {
    let createUserData: ReturnType<CreateUserDataBuilder['build']>;

    const passwordHash = 'hashed-password';

    const passwordHasher = {
        hash: vi.fn<(password: string) => Promise<string>>(),
    };

    const usersRepository = {
        create: vi.fn<UsersRepository['create']>(),
        existsByEmail: vi.fn<UsersRepository['existsByEmail']>(),
    };

    beforeEach(() => {
        vi.clearAllMocks();

        CreateUserDataBuilder.reset();

        createUserData = CreateUserDataBuilder.create().build();
    });

    it('should hash the password and save a new user', async () => {
        passwordHasher.hash.mockResolvedValue(passwordHash);

        createUserData.email = '  Contact@Example.com  ';

        const normalizedEmail = 'contact@example.com';

        usersRepository.create.mockResolvedValue({
            id: 1,
            name: createUserData.name,
            email: normalizedEmail,
            passwordHash,
            role: 'user',
            isActive: true,
            createdAt: new Date('2026-01-01T00:00:00.000Z'),
        });

        usersRepository.existsByEmail.mockResolvedValue(false);

        const createUser = new CreateUser(usersRepository, passwordHasher);

        const result = await createUser.execute(createUserData);

        expect(usersRepository.existsByEmail).toHaveBeenCalledWith(normalizedEmail);

        expect(passwordHasher.hash).toHaveBeenCalledWith(createUserData.password);

        expect(usersRepository.create).toHaveBeenCalledWith({
            name: createUserData.name,
            email: normalizedEmail,
            passwordHash,
            role: 'user',
            isActive: true,
        });

        expect(result).toEqual({
            id: 1,
            name: createUserData.name,
            email: normalizedEmail,
            passwordHash,
            role: 'user',
            isActive: true,
            createdAt: new Date('2026-01-01T00:00:00.000Z'),
        });
    });

    it('should reject a user with an existing email', async () => {
        usersRepository.existsByEmail.mockResolvedValue(true);

        const createUser = new CreateUser(usersRepository, passwordHasher);

        await expect(createUser.execute(createUserData)).rejects.toBeInstanceOf(
            UserAlreadyExistsError,
        );

        expect(passwordHasher.hash).not.toHaveBeenCalled();
        expect(usersRepository.create).not.toHaveBeenCalled();
    });
});
