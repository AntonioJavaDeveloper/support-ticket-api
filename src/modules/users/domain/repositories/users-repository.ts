import type { User } from '@/modules/users/domain/entities/user';

export interface CreateUserRepositoryData {
    name: string;
    email: string;
    passwordHash: string;
    role: User['role'];
    isActive: boolean;
}

export interface UsersRepository {
    create(userData: CreateUserRepositoryData): Promise<User>;
    existsByEmail(email: string): Promise<boolean>;
}
