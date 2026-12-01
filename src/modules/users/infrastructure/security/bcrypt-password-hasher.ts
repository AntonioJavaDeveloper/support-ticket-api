import bcrypt from 'bcrypt';

import type { PasswordHasher } from '@/modules/users/application/providers/password-hasher';

export class BcryptPasswordHasher implements PasswordHasher {
    hash(password: string): Promise<string> {
        return bcrypt.hash(password, 10);
    }
}
