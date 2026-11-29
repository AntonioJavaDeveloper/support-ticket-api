import type { CreateUserData } from '@/modules/users/application/dtos/create-user-data';

export class CreateUserDataBuilder {
    private static nextEmailId = 1;

    private data: CreateUserData;

    private constructor() {
        const emailId = CreateUserDataBuilder.nextEmailId++;

        this.data = {
            name: 'John Doe',
            email: `user${emailId}@example.com`,
            password: 'StrongPassword123!',
        };
    }

    public static create(): CreateUserDataBuilder {
        return new CreateUserDataBuilder();
    }

    public static reset(): void {
        CreateUserDataBuilder.nextEmailId = 1;
    }

    public withName(name: string): this {
        this.data.name = name;
        return this;
    }

    public withEmail(email: string): this {
        this.data.email = email;
        return this;
    }

    public withPassword(password: string): this {
        this.data.password = password;
        return this;
    }

    public build(): CreateUserData {
        return { ...this.data };
    }
}
