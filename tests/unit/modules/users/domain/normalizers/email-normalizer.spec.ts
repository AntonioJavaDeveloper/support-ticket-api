import { describe, expect, it } from 'vitest';

import { EmailNormalizer } from '@/modules/users/domain/normalizers/email-normalizer';

describe('EmailNormalizer', () => {
    it('should convert the email address to lowercase', () => {
        expect(EmailNormalizer.normalize('Contact@Example.com')).toBe('contact@example.com');
    });

    it('should remove whitespace from the beginning and end', () => {
        expect(EmailNormalizer.normalize('  contact@example.com  ')).toBe('contact@example.com');
    });

    it('should trim whitespace and convert the email address to lowercase', () => {
        expect(EmailNormalizer.normalize('  Contact@Example.com  ')).toBe('contact@example.com');
    });
});
