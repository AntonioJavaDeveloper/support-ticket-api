import { beforeEach, describe, expect, it, vi } from 'vitest';

import { CreateUser } from '@/modules/users/application/use-cases/create-user';
import { CreateUserDataBuilder } from '../../application/builders/create-user-data.builder';
import { UsersController } from '@/modules/users/presentation/controllers/users.controller';
import type { UsersRepository } from '@/modules/users/domain/repositories/users-repository';
import type { PasswordHasher } from '@/modules/users/application/providers/password-hasher';

describe('UsersController', () => {
    const passwordHasher: PasswordHasher = {
        hash: vi.fn<PasswordHasher['hash']>(),
    };

    const usersRepository: UsersRepository = {
        create: vi.fn<UsersRepository['create']>(),
        existsByEmail: vi.fn<UsersRepository['existsByEmail']>(),
    };

    beforeEach(() => {
        vi.clearAllMocks();
        CreateUserDataBuilder.reset();
    });

    it('should return public user data when creating a user', async () => {
        const userData = CreateUserDataBuilder.create().build();

        usersRepository.existsByEmail = vi.fn().mockResolvedValue(false);
        passwordHasher.hash = vi.fn().mockResolvedValue('hashed-password');

        usersRepository.create = vi.fn().mockResolvedValue({
            id: 1,
            name: userData.name,
            email: userData.email,
            passwordHash: 'hashed-password',
            role: 'user',
            isActive: true,
            createdAt: new Date('2026-01-01T00:00:00.000Z'),
        });

        const createUser = new CreateUser(usersRepository, passwordHasher);
        const controller = new UsersController(createUser);

        const response = await controller.create(userData);

        expect(response).toEqual({
            id: 1,
            name: userData.name,
            email: userData.email,
            role: 'user',
            isActive: true,
            createdAt: new Date('2026-01-01T00:00:00.000Z'),
        });

        expect(response).not.toHaveProperty('passwordHash');
    });
});
