import { describe, expect, it, vi } from 'vitest';

import type { Repository } from 'typeorm';
import type { UserEntity } from '@/modules/users/infrastructure/database/typeorm/entities/user.entity';
import type { CreateUserRepositoryData } from '@/modules/users/domain/repositories/users-repository';

import { UsersRepository } from '@/modules/users/infrastructure/database/typeorm/repositories/users.repository';
import { User } from '@/modules/users/domain/entities/user';

describe('UsersRepository', () => {
    describe('existsByEmail', () => {
        it('should return false when the email does not exist', async () => {
            const email = 'john.doe@example.com';

            const typeormRepository = {
                exists: vi
                    .fn<(options: { where: { email: string } }) => Promise<boolean>>()
                    .mockResolvedValue(false),
            };

            const usersRepository = new UsersRepository(
                typeormRepository as unknown as Repository<UserEntity>,
            );

            const result = await usersRepository.existsByEmail(email);

            expect(result).toBe(false);
            expect(typeormRepository.exists).toHaveBeenCalledWith({
                where: { email },
            });
        });

        it('should return true when the email already exists', async () => {
            const email = 'john.doe@example.com';

            const typeormRepository = {
                exists: vi
                    .fn<(options: { where: { email: string } }) => Promise<boolean>>()
                    .mockResolvedValue(true),
            };

            const usersRepository = new UsersRepository(
                typeormRepository as unknown as Repository<UserEntity>,
            );

            const result = await usersRepository.existsByEmail(email);

            expect(result).toBe(true);
            expect(typeormRepository.exists).toHaveBeenCalledWith({
                where: { email },
            });
        });
    });

    describe('create', () => {
        it('should create and save a user and return a domain user', async () => {
            const userData: CreateUserRepositoryData = {
                name: 'John Doe',
                email: 'john.doe@example.com',
                passwordHash: 'hashed-password',
                role: 'user',
                isActive: true,
            };

            const createdUserEntity = {
                ...userData,
            };

            const savedUserEntity = {
                ...createdUserEntity,
                id: 1,
                createdAt: new Date('2026-01-01T10:00:00.000Z'),
            };

            const typeormRepository = {
                create: vi.fn().mockReturnValue(createdUserEntity),
                save: vi.fn().mockResolvedValue(savedUserEntity),
            };

            const usersRepository = new UsersRepository(
                typeormRepository as unknown as Repository<UserEntity>,
            );

            const result = await usersRepository.create(userData);

            expect(typeormRepository.create).toHaveBeenCalledWith(userData);
            expect(typeormRepository.save).toHaveBeenCalledWith(createdUserEntity);

            expect(result).toBeInstanceOf(User);
            expect(result).toEqual(new User(savedUserEntity));
            expect(result.id).toBe(savedUserEntity.id);
            expect(result.createdAt).toEqual(savedUserEntity.createdAt);
        });
    });
});
