import type { CreateUserData } from '@/modules/users/application/dtos/create-user-data';
import { CreateUser } from '@/modules/users/application/use-cases/create-user';
import type { UserResponse } from '@/modules/users/presentation/dtos/user-response';
import { UserResponseMapper } from '@/modules/users/presentation/mappers/user-response-mapper';

export class UsersController {
    constructor(private readonly createUser: CreateUser) {}

    public async create(data: CreateUserData): Promise<UserResponse> {
        const user = await this.createUser.execute(data);

        return UserResponseMapper.toResponse(user);
    }
}
