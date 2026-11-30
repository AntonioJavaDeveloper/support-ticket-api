import { describe, expect, it } from 'vitest';

import { DomainError } from '@/modules/users/domain/errors/domain-error';
import { UserAlreadyExistsError } from '@/modules/users/domain/errors/user-already-exists-error';

describe('UserAlreadyExistsError', () => {
    it('should use the default message when no message is provided', () => {
        const error = new UserAlreadyExistsError();

        expect(error.message).toBe('User already exists');
    });

    it('should use the provided message when available', () => {
        const error = new UserAlreadyExistsError('Email is already registered');

        expect(error.message).toBe('Email is already registered');
    });

    it('should use the class name as the error name', () => {
        const error = new UserAlreadyExistsError();

        expect(error.name).toBe('UserAlreadyExistsError');
    });

    it('should be an instance of Error', () => {
        const error = new UserAlreadyExistsError();

        expect(error).toBeInstanceOf(Error);
    });

    it('should be an instance of DomainError', () => {
        const error = new UserAlreadyExistsError();

        expect(error).toBeInstanceOf(DomainError);
    });
});
