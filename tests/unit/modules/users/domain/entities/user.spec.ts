import { beforeEach, describe, expect, it } from 'vitest';
import { User, type UserData } from '@/modules/users/domain/entities/user';
import { UserBuilder } from './builders/user-builder';

describe('User', () => {
    beforeEach(() => {
        UserBuilder.reset();
    });

    // 1. ID

    it('should create a user with valid data', () => {
        // Arrange
        const userData = new UserBuilder().build();

        // Act
        const user = new User(userData);

        // Assert
        expect(user).toEqual(userData);
    });

    it('should reject an ID of zero', () => {
        const userData = new UserBuilder().withId(0).build();

        expect(() => new User(userData)).toThrow('User ID must be a positive integer');
    });

    it('should reject a negative ID', () => {
        const userData = new UserBuilder().withId(-1).build();

        expect(() => new User(userData)).toThrow('User ID must be a positive integer');
    });

    it('should reject a decimal ID', () => {
        const userData = new UserBuilder().withId(1.5).build();

        expect(() => new User(userData)).toThrow('User ID must be a positive integer');
    });

    // 2. Name
    it('should reject an empty name', () => {
        const userData = new UserBuilder().withName('   ').build();

        expect(() => new User(userData)).toThrow('Name cannot be empty');
    });

    // 3. Email
    it('should reject an empty email', () => {
        const userData = new UserBuilder().withEmail('   ').build();

        expect(() => new User(userData)).toThrow('Email cannot be empty');
    });

    it('should reject an email without an at sign', () => {
        const userData = new UserBuilder().withEmail('contact.example.com').build();

        expect(() => new User(userData)).toThrow('Email format is invalid');
    });

    it('should reject an email without a domain extension', () => {
        const userData = new UserBuilder().withEmail('contact@example').build();

        expect(() => new User(userData)).toThrow('Email format is invalid');
    });

    it('should normalize the email address', () => {
        const userData = new UserBuilder().withEmail('  Contact@Example.com  ').build();

        const user = new User(userData);

        expect(user.email).toBe('contact@example.com');
    });

    // 4. Password hash
    it('should reject an empty password hash', () => {
        const userData = new UserBuilder().withPasswordHash('').build();

        expect(() => new User(userData)).toThrow('Password hash cannot be empty');
    });

    it('should reject a password hash containing only whitespace', () => {
        const userData = new UserBuilder().withPasswordHash('   ').build();

        expect(() => new User(userData)).toThrow('Password hash cannot be empty');
    });

    // 5. Active status
    it('should reject an invalid active status', () => {
        const userData = new UserBuilder().withActiveStatus('yes' as unknown as boolean).build();

        expect(() => new User(userData)).toThrow('User active status must be a boolean');
    });

    // 6. Role
    it('should reject an invalid role', () => {
        const userData = new UserBuilder().withRole('superadmin' as UserData['role']).build();

        expect(() => new User(userData)).toThrow('User role is invalid');
    });
});
