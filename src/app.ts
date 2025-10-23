import Fastify from 'fastify';
import type { FastifyInstance } from 'fastify';
import dotenv from 'dotenv';
import dbPlugin from './plugins/db.ts';
import indexRoutes from './routes/index.ts';
import usersRoutes from './routes/users.ts';

dotenv.config();

const app: FastifyInstance = Fastify({ logger: true });

app.register(dbPlugin);
app.register(indexRoutes);
app.register(usersRoutes, { prefix: '/users' });

export default app;
