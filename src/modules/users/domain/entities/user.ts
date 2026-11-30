import { InvalidUserError } from '@/modules/users/domain/errors/invalid-user-error';
import { EmailValidator } from '@/modules/users/domain/validators/email-validator';
import { EmailNormalizer } from '@/modules/users/domain/normalizers/email-normalizer';

export type UserRole = 'user' | 'agent' | 'admin';

export interface UserData {
    id: number;
    name: string;
    email: string;
    passwordHash: string;
    role: UserRole;
    isActive: boolean;
    createdAt: Date;
}

export class User {
    public readonly id: number;
    public readonly name: string;
    public readonly email: string;
    public readonly passwordHash: string;
    public readonly role: UserRole;
    public readonly isActive: boolean;
    public readonly createdAt: Date;

    constructor(data: UserData) {
        if (!Number.isInteger(data.id) || data.id <= 0) {
            throw new InvalidUserError('User ID must be a positive integer');
        }

        if (data.name.trim().length === 0) {
            throw new InvalidUserError('Name cannot be empty');
        }

        if (data.email.trim().length === 0) {
            throw new InvalidUserError('Email cannot be empty');
        }

        const email = EmailNormalizer.normalize(data.email);
        if (!EmailValidator.isValid(email)) {
            throw new InvalidUserError('Email format is invalid');
        }

        if (data.passwordHash.trim().length === 0) {
            throw new InvalidUserError('Password hash cannot be empty');
        }

        if (typeof data.isActive !== 'boolean') {
            throw new InvalidUserError('User active status must be a boolean');
        }

        if (!['user', 'agent', 'admin'].includes(data.role)) {
            throw new InvalidUserError('User role is invalid');
        }

        this.id = data.id;
        this.name = data.name;
        this.email = email;
        this.passwordHash = data.passwordHash;
        this.role = data.role;
        this.isActive = data.isActive;
        this.createdAt = data.createdAt;
    }
}
