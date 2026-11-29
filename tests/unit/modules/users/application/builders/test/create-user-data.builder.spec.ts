import { beforeEach, describe, expect, it } from 'vitest';
import { CreateUserDataBuilder } from '../create-user-data.builder';

describe('CreateUserDataBuilder', () => {
    beforeEach(() => {
        CreateUserDataBuilder.reset();
    });

    it('should build data with default values', () => {
        const data = CreateUserDataBuilder.create().build();

        expect(data).toEqual({
            name: 'John Doe',
            email: 'user1@example.com',
            password: 'StrongPassword123!',
        });
    });

    it('should use explicitly provided values', () => {
        const data = CreateUserDataBuilder.create()
            .withName('Jane Doe')
            .withEmail('jane@example.com')
            .withPassword('AnotherPassword123!')
            .build();

        expect(data).toEqual({
            name: 'Jane Doe',
            email: 'jane@example.com',
            password: 'AnotherPassword123!',
        });
    });

    it('should generate different emails for successive builds', () => {
        const firstData = CreateUserDataBuilder.create().build();
        const secondData = CreateUserDataBuilder.create().build();

        expect(firstData.email).not.toBe(secondData.email);
    });

    it('should return a copy of the internal data', () => {
        const builder = CreateUserDataBuilder.create();

        const firstData = builder.build();
        firstData.name = 'Modified Name';

        const secondData = builder.build();

        expect(secondData.name).toBe('John Doe');
    });
});
