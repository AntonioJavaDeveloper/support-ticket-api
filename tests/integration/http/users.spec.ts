import { randomUUID } from 'node:crypto';

import { In } from 'typeorm';
import bcrypt from 'bcrypt';
import request from 'supertest';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

import { app } from '@/app';
import { AppDataSource } from '@/database/data-source';
import { UserEntity } from '@/modules/users/infrastructure/database/typeorm/entities/user.entity';

describe('POST /users', () => {
    let initializedDataSourceHere = false;

    const createdEmails = new Set<string>();

    beforeAll(async () => {
        if (!AppDataSource.isInitialized) {
            await AppDataSource.initialize();
            initializedDataSourceHere = true;
        }
    });

    afterEach(async () => {
        if (createdEmails.size === 0) {
            return;
        }

        await AppDataSource.getRepository(UserEntity).delete({
            email: In([...createdEmails]),
        });

        createdEmails.clear();
    });

    afterAll(async () => {
        if (initializedDataSourceHere && AppDataSource.isInitialized) {
            await AppDataSource.destroy();
        }
    });

    it('should create and persist a user through HTTP', async () => {
        const password = 'StrongPassword123!';
        const email = `http-integration-${randomUUID()}@example.com`;

        createdEmails.add(email);

        const response = await request(app).post('/users').send({
            name: 'HTTP Integration User',
            email,
            password,
        });

        expect(response.status).toBe(201);

        const responseBody: unknown = response.body;

        expect(responseBody).toEqual(
            expect.objectContaining({
                name: 'HTTP Integration User',
                email,
                role: 'user',
                isActive: true,
            }),
        );

        if (typeof responseBody !== 'object' || responseBody === null) {
            throw new Error('Expected the response body to be an object.');
        }

        const userResponse = responseBody as Record<string, unknown>;

        expect('id' in userResponse).toBe(true);
        expect(typeof userResponse.id).toBe('number');
        expect(typeof userResponse.createdAt).toBe('string');

        expect(userResponse).not.toHaveProperty('passwordHash');

        const persistedUser = await AppDataSource.getRepository(UserEntity).findOneBy({
            email,
        });

        if (!persistedUser) {
            throw new Error('The created user was not persisted.');
        }

        expect(persistedUser.passwordHash).not.toBe(password);
        expect(await bcrypt.compare(password, persistedUser.passwordHash)).toBe(true);
    });
});
