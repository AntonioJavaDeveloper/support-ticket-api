import type { User } from '@/modules/users/domain/entities/user';
import type { UserResponse } from '@/modules/users/presentation/dtos/user-response';

export class UserResponseMapper {
    public static toResponse(user: User): UserResponse {
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            isActive: user.isActive,
            createdAt: user.createdAt,
        };
    }

    public static toResponseList(users: User[]): UserResponse[] {
        return users.map((user) => this.toResponse(user));
    }
}
