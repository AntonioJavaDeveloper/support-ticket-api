import { beforeEach, describe, expect, it } from 'vitest';
import { UserBuilder } from '../user-builder';

describe('UserBuilder', () => {
    beforeEach(() => {
        UserBuilder.reset();
    });

    it('should generate unique IDs and emails for successive builds', () => {
        const builder = new UserBuilder();

        const firstUser = builder.build();
        const secondUser = builder.build();

        expect(firstUser.id).not.toBe(secondUser.id);
        expect(firstUser.email).not.toBe(secondUser.email);
    });

    it('should use the explicitly provided ID and email', () => {
        const userData = new UserBuilder().withId(100).withEmail('custom@example.com').build();

        expect(userData.id).toBe(100);
        expect(userData.email).toBe('custom@example.com');
    });

    it('should avoid IDs and emails already assigned explicitly', () => {
        const firstUser = new UserBuilder().withId(1).withEmail('user-1@example.com').build();

        const secondUser = new UserBuilder().build();

        expect(secondUser.id).not.toBe(firstUser.id);
        expect(secondUser.email).not.toBe(firstUser.email);
    });
});
