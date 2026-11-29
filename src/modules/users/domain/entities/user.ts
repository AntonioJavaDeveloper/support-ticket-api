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
            throw new Error('User ID must be a positive integer');
        }

        if (data.name.trim().length === 0) {
            throw new Error('Name cannot be empty');
        }

        if (data.email.trim().length === 0) {
            throw new Error('Email cannot be empty');
        }

        if (data.passwordHash.trim().length === 0) {
            throw new Error('Password hash cannot be empty');
        }

        if (typeof data.isActive !== 'boolean') {
            throw new Error('User active status must be a boolean');
        }

        if (!['user', 'agent', 'admin'].includes(data.role)) {
            throw new Error('User role is invalid');
        }

        this.id = data.id;
        this.name = data.name;
        this.email = data.email;
        this.passwordHash = data.passwordHash;
        this.role = data.role;
        this.isActive = data.isActive;
        this.createdAt = data.createdAt;
    }
}
