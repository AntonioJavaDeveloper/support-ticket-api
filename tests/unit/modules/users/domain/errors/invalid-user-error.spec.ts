import { describe, expect, it } from 'vitest';

import { DomainError } from '@/modules/users/domain/errors/domain-error';
import { InvalidUserError } from '@/modules/users/domain/errors/invalid-user-error';

describe('InvalidUserError', () => {
    it('should create an error with the provided message', () => {
        const error = new InvalidUserError('User name cannot be empty');

        expect(error.message).toBe('User name cannot be empty');
    });

    it('should use the class name as the error name', () => {
        const error = new InvalidUserError('Invalid user');

        expect(error.name).toBe('InvalidUserError');
    });

    it('should be an instance of Error', () => {
        const error = new InvalidUserError('Invalid user');

        expect(error).toBeInstanceOf(Error);
    });

    it('should be an instance of DomainError', () => {
        const error = new InvalidUserError('Invalid user');

        expect(error).toBeInstanceOf(DomainError);
    });
});
