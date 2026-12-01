import express from 'express';

import { AppDataSource } from '@/database/data-source';
import { createUsersModule } from '@/modules/users/users.module';

const app = express();

app.use(express.json());

app.get('/', (_req, res) => {
    res.status(200).json({
        message: 'My first API with Express 5 and TypeScript 6!',
    });
});

app.use('/users', createUsersModule(AppDataSource));

export { app };
