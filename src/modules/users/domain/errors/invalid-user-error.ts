import { DomainError } from './domain-error';

export class InvalidUserError extends DomainError {
    constructor(message: string) {
        super(message);
    }
}
