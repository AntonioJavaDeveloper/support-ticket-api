import type { RequestHandler } from 'express';
import type { ParamsDictionary } from 'express-serve-static-core';

import type { CreateUserData } from '@/modules/users/application/dtos/create-user-data';
import { UsersController } from '@/modules/users/presentation/controllers/users.controller';

export class UsersHandler {
    constructor(private readonly usersController: UsersController) {}

    public create: RequestHandler<ParamsDictionary, unknown, CreateUserData> = async (
        req,
        res,
        next,
    ) => {
        try {
            const user = await this.usersController.create(req.body);

            res.status(201).json(user);
        } catch (error) {
            next(error);
        }
    };
}
