import { describe, expect, it } from 'vitest';

import { User } from '@/modules/users/domain/entities/user';
import { UserResponseMapper } from '@/modules/users/presentation/mappers/user-response-mapper';

describe('UserResponseMapper', () => {
    const createdAt = new Date('2026-01-01T00:00:00.000Z');

    const createUser = (id: number, name: string): User =>
        new User({
            id,
            name,
            email: `${name.toLowerCase().replaceAll(' ', '.')}@example.com`,
            passwordHash: 'hashed-password',
            role: 'user',
            isActive: true,
            createdAt,
        });

    describe('toResponse', () => {
        it('should map a user to public response data', () => {
            const user = createUser(1, 'John Doe');

            const response = UserResponseMapper.toResponse(user);

            expect(response).toEqual({
                id: 1,
                name: 'John Doe',
                email: 'john.doe@example.com',
                role: 'user',
                isActive: true,
                createdAt,
            });

            expect(response).not.toHaveProperty('passwordHash');
        });
    });

    describe('toResponseList', () => {
        it('should map a list of users to public response data', () => {
            const users = [createUser(1, 'John Doe'), createUser(2, 'Jane Doe')];

            const response = UserResponseMapper.toResponseList(users);

            expect(response).toEqual([
                {
                    id: 1,
                    name: 'John Doe',
                    email: 'john.doe@example.com',
                    role: 'user',
                    isActive: true,
                    createdAt,
                },
                {
                    id: 2,
                    name: 'Jane Doe',
                    email: 'jane.doe@example.com',
                    role: 'user',
                    isActive: true,
                    createdAt,
                },
            ]);

            for (const userResponse of response) {
                expect(userResponse).not.toHaveProperty('passwordHash');
            }
        });

        it('should return an empty array when the user list is empty', () => {
            expect(UserResponseMapper.toResponseList([])).toEqual([]);
        });
    });
});
