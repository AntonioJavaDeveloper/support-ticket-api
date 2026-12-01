import type { UserRole } from '@/modules/users/domain/entities/user';

export interface UserResponse {
    id: number;
    name: string;
    email: string;
    role: UserRole;
    isActive: boolean;
    createdAt: Date;
}
