import { describe, expect, it } from 'vitest';
import bcrypt from 'bcrypt';

import { BcryptPasswordHasher } from '@/modules/users/infrastructure/security/bcrypt-password-hasher';

describe('BcryptPasswordHasher', () => {
    it('should hash the password and allow it to be verified', async () => {
        const passwordHasher = new BcryptPasswordHasher();

        const password = 'MyStrongPassword123!';

        const passwordHash = await passwordHasher.hash(password);

        expect(passwordHash).not.toBe(password);
        expect(await bcrypt.compare(password, passwordHash)).toBe(true);
    });
});
