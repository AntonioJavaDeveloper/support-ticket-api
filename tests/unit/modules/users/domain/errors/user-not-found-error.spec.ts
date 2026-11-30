import { describe, expect, it } from 'vitest';

import { DomainError } from '@/modules/users/domain/errors/domain-error';
import { UserNotFoundError } from '@/modules/users/domain/errors/user-not-found-error';

describe('UserNotFoundError', () => {
    it('should use the default message when no message is provided', () => {
        const error = new UserNotFoundError();

        expect(error.message).toBe('User not found');
    });

    it('should use the provided message when available', () => {
        const error = new UserNotFoundError('User with ID 10 was not found');

        expect(error.message).toBe('User with ID 10 was not found');
    });

    it('should use the class name as the error name', () => {
        const error = new UserNotFoundError();

        expect(error.name).toBe('UserNotFoundError');
    });

    it('should be an instance of Error', () => {
        const error = new UserNotFoundError();

        expect(error).toBeInstanceOf(Error);
    });

    it('should be an instance of DomainError', () => {
        const error = new UserNotFoundError();

        expect(error).toBeInstanceOf(DomainError);
    });
});
