import { DomainError } from './domain-error';

export class UserAlreadyExistsError extends DomainError {
    constructor(message = 'User already exists') {
        super(message);
    }
}
