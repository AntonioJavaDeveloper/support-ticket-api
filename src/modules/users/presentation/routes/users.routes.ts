import { Router } from 'express';

import { UsersHandler } from '@/modules/users/presentation/handlers/users.handler';

export function createUsersRoutes(usersHandler: UsersHandler) {
    const router = Router();

    router.post('/', usersHandler.create);

    return router;
}
