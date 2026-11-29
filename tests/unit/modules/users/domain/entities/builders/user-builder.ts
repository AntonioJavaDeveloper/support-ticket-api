import type { UserData } from '@/modules/users/domain/entities/user';

export class UserBuilder {
    private static nextId = 1;
    private static nextEmailId = 1;

    private static readonly usedIds = new Set<number>();
    private static readonly usedEmails = new Set<string>();

    private id: number | undefined;
    private email: string | undefined;

    private name = 'John Doe';
    private passwordHash = 'hashed-password';
    private role: UserData['role'] = 'user';
    private isActive = true;
    private createdAt = new Date('2026-01-01T00:00:00.000Z');

    static reset(): void {
        UserBuilder.nextId = 1;
        UserBuilder.nextEmailId = 1;
        UserBuilder.usedIds.clear();
        UserBuilder.usedEmails.clear();
    }

    withId(id: number): this {
        this.id = id;
        return this;
    }

    withName(name: string): this {
        this.name = name;
        return this;
    }

    withEmail(email: string): this {
        this.email = email;
        return this;
    }

    withPasswordHash(passwordHash: string): this {
        this.passwordHash = passwordHash;
        return this;
    }

    withRole(role: UserData['role']): this {
        this.role = role;
        return this;
    }

    withActiveStatus(isActive: boolean): this {
        this.isActive = isActive;
        return this;
    }

    withCreatedAt(createdAt: Date): this {
        this.createdAt = createdAt;
        return this;
    }

    private generateUniqueId(): number {
        while (UserBuilder.usedIds.has(UserBuilder.nextId)) {
            UserBuilder.nextId++;
        }

        const id = UserBuilder.nextId++;

        UserBuilder.usedIds.add(id);

        return id;
    }

    private generateUniqueEmail(): string {
        let email = `user-${UserBuilder.nextEmailId}@example.com`;

        while (UserBuilder.usedEmails.has(email)) {
            UserBuilder.nextEmailId++;
            email = `user-${UserBuilder.nextEmailId}@example.com`;
        }

        UserBuilder.nextEmailId++;

        UserBuilder.usedEmails.add(email);

        return email;
    }

    build(): UserData {
        const id = this.id ?? this.generateUniqueId();
        const email = this.email ?? this.generateUniqueEmail();

        UserBuilder.usedIds.add(id);
        UserBuilder.usedEmails.add(email);

        return {
            id,
            name: this.name,
            email,
            passwordHash: this.passwordHash,
            role: this.role,
            isActive: this.isActive,
            createdAt: this.createdAt,
        };
    }
}
