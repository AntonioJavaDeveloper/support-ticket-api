import { describe, expect, it } from 'vitest';
import { EmailValidator } from '@/modules/users/domain/validators/email-validator';

describe('EmailValidator', () => {
    it('should accept a valid email address', () => {
        expect(EmailValidator.isValid('contact@example.com')).toBe(true);
    });

    it('should accept a valid email address with a subdomain', () => {
        expect(EmailValidator.isValid('contact@mail.example.com')).toBe(true);
    });

    it('should reject an email address without an at sign', () => {
        expect(EmailValidator.isValid('antcontactonio.example.com')).toBe(false);
    });

    it('should reject an email address without a local part', () => {
        expect(EmailValidator.isValid('@example.com')).toBe(false);
    });

    it('should reject an email address without a domain', () => {
        expect(EmailValidator.isValid('contact@')).toBe(false);
    });

    it('should reject an email address without a domain extension', () => {
        expect(EmailValidator.isValid('contact@example')).toBe(false);
    });

    it('should reject an email address containing whitespace', () => {
        expect(EmailValidator.isValid('contact @example.com')).toBe(false);
    });

    it('should reject an empty email address', () => {
        expect(EmailValidator.isValid('')).toBe(false);
    });

    it('should reject an email address containing only whitespace', () => {
        expect(EmailValidator.isValid('   ')).toBe(false);
    });

    it('should reject an email address starting with whitespace', () => {
        expect(EmailValidator.isValid(' contact@example.com')).toBe(false);
    });

    it('should reject an email address ending with whitespace', () => {
        expect(EmailValidator.isValid('contact@example.com ')).toBe(false);
    });
});
