import { randomUUID } from 'node:crypto';

import { In } from 'typeorm';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

import { AppDataSource } from '@/database/data-source';
import { User } from '@/modules/users/domain/entities/user';
import { UserEntity } from '@/modules/users/infrastructure/database/typeorm/entities/user.entity';
import { UsersRepository } from '@/modules/users/infrastructure/database/typeorm/repositories/users.repository';

describe('UsersRepository integration', () => {
    let usersRepository: UsersRepository;
    let initializedDataSourceHere = false;

    const createdEmails = new Set<string>();

    beforeAll(async () => {
        if (!AppDataSource.isInitialized) {
            await AppDataSource.initialize();
            initializedDataSourceHere = true;
        }

        const userEntityRepository = AppDataSource.getRepository(UserEntity);

        usersRepository = new UsersRepository(userEntityRepository);
    });

    afterEach(async () => {
        if (createdEmails.size === 0) {
            return;
        }

        const emailsToDelete = [...createdEmails];

        await AppDataSource.getRepository(UserEntity).delete({
            email: In(emailsToDelete),
        });

        createdEmails.clear();
    });

    afterAll(async () => {
        if (initializedDataSourceHere && AppDataSource.isInitialized) {
            await AppDataSource.destroy();
        }
    });

    it('should return false when the email does not exist', async () => {
        const email = `repository-integration-${randomUUID()}@example.com`;

        expect(await usersRepository.existsByEmail(email)).toBe(false);
    });

    it('should return true when the email exists', async () => {
        const email = `repository-integration-${randomUUID()}@example.com`;

        createdEmails.add(email);

        await usersRepository.create({
            name: 'Integration Test User',
            email,
            passwordHash: 'integration-test-password-hash',
            role: 'user',
            isActive: true,
        });

        expect(await usersRepository.existsByEmail(email)).toBe(true);
    });

    it('should persist a user and return the domain entity', async () => {
        const email = `repository-integration-${randomUUID()}@example.com`;

        createdEmails.add(email);

        const user = await usersRepository.create({
            name: 'Integration Test User',
            email,
            passwordHash: 'integration-test-password-hash',
            role: 'user',
            isActive: true,
        });

        expect(user).toBeInstanceOf(User);
        expect(user.id).toEqual(expect.any(Number));
        expect(user.createdAt).toBeInstanceOf(Date);
        expect(user.email).toBe(email);

        const persistedUser = await AppDataSource.getRepository(UserEntity).findOneBy({
            id: user.id,
        });

        expect(persistedUser).not.toBeNull();
        expect(persistedUser?.email).toBe(email);
        expect(persistedUser?.passwordHash).toBe('integration-test-password-hash');
    });
});
