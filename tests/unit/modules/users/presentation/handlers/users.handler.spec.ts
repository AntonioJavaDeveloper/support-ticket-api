import { describe, expect, it, vi, beforeEach } from 'vitest';
import type { Request, Response, NextFunction } from 'express';

import { UsersController } from '@/modules/users/presentation/controllers/users.controller';
import { UsersHandler } from '@/modules/users/presentation/handlers/users.handler';
import type { CreateUserData } from '@/modules/users/application/dtos/create-user-data';
import type { UserResponse } from '@/modules/users/presentation/dtos/user-response';
import { CreateUserDataBuilder } from '../../application/builders/create-user-data.builder';

describe('UsersHandler', () => {
    const userData = CreateUserDataBuilder.create().build();

    const userResponse: UserResponse = {
        id: 1,
        name: userData.name,
        email: userData.email,
        role: 'user',
        isActive: true,
        createdAt: new Date('2026-01-01T00:00:00.000Z'),
    };

    const usersController = {
        create: vi.fn<(data: CreateUserData) => Promise<UserResponse>>(),
    };

    const handler = new UsersHandler(usersController as unknown as UsersController);

    const req = {
        body: userData,
    } as Request;

    const responseStatus = vi.fn().mockReturnThis();
    const responseJson = vi.fn();

    const res = {
        status: responseStatus,
        json: responseJson,
    } as unknown as Response;

    const next = vi.fn() as NextFunction;

    beforeEach(() => {
        vi.clearAllMocks();
        CreateUserDataBuilder.reset();
    });

    it('should pass request body to the controller', async () => {
        usersController.create.mockResolvedValue(userResponse);

        await handler.create(req, res, next);

        expect(usersController.create).toHaveBeenCalledOnce();
        expect(usersController.create).toHaveBeenCalledWith(userData);
    });

    it('should return 201 with the created user as JSON', async () => {
        usersController.create.mockResolvedValue(userResponse);

        await handler.create(req, res, next);

        expect(responseStatus).toHaveBeenCalledWith(201);
        expect(responseJson).toHaveBeenCalledWith(userResponse);
    });

    it('should forward controller errors to the next middleware', async () => {
        const error = new Error('Unexpected error');

        usersController.create.mockRejectedValue(error);

        await handler.create(req, res, next);

        expect(next).toHaveBeenCalledOnce();
        expect(next).toHaveBeenCalledWith(error);
        expect(responseStatus).not.toHaveBeenCalled();
        expect(responseJson).not.toHaveBeenCalled();
    });
});
