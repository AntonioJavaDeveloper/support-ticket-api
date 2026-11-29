import { beforeEach, describe, expect, it, vi } from 'vitest';

import { CreateUser } from '@/modules/users/application/use-cases/create-user';
import { CreateUserDataBuilder } from '../builders/create-user-data.builder';
import type { UsersRepository } from '@/modules/users/domain/repositories/users-repository';

describe('CreateUser', () => {
    let createUserData: ReturnType<CreateUserDataBuilder['build']>;

    const passwordHash = 'hashed-password';

    const passwordHasher = {
        hash: vi.fn<(password: string) => Promise<string>>(),
    };

    const usersRepository = {
        create: vi.fn<UsersRepository['create']>(),
    };

    beforeEach(() => {
        vi.clearAllMocks();

        CreateUserDataBuilder.reset();

        createUserData = CreateUserDataBuilder.create().build();
    });

    it('should hash the password and save a new user', async () => {
        passwordHasher.hash.mockResolvedValue(passwordHash);

        usersRepository.create.mockResolvedValue({
            id: 1,
            name: createUserData.name,
            email: createUserData.email,
            passwordHash,
            role: 'user',
            isActive: true,
            createdAt: new Date('2026-01-01T00:00:00.000Z'),
        });

        const createUser = new CreateUser(usersRepository, passwordHasher);

        const result = await createUser.execute(createUserData);

        expect(passwordHasher.hash).toHaveBeenCalledWith(createUserData.password);

        expect(usersRepository.create).toHaveBeenCalledWith({
            name: createUserData.name,
            email: createUserData.email,
            passwordHash,
            role: 'user',
            isActive: true,
        });

        expect(result).toEqual({
            id: 1,
            name: createUserData.name,
            email: createUserData.email,
            passwordHash,
            role: 'user',
            isActive: true,
            createdAt: new Date('2026-01-01T00:00:00.000Z'),
        });
    });
});
