import { describe, expect, it } from 'vitest';

import { DomainError } from '@/modules/users/domain/errors/domain-error';

class TestDomainError extends DomainError {
    constructor(message: string) {
        super(message);
    }
}

describe('DomainError', () => {
    it('should create an error with the provided message', () => {
        const error = new TestDomainError('Test error');

        expect(error.message).toBe('Test error');
    });

    it('should use the class name as the error name', () => {
        const error = new TestDomainError('Test error');

        expect(error.name).toBe('TestDomainError');
    });

    it('should be an instance of Error', () => {
        const error = new TestDomainError('Test error');

        expect(error).toBeInstanceOf(Error);
    });

    it('should be an instance of DomainError', () => {
        const error = new TestDomainError('Test error');

        expect(error).toBeInstanceOf(DomainError);
    });
});
