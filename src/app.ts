import 'dotenv/config'
import express, { type Express } from 'express';
import swaggerUi from 'swagger-ui-express';
import apiRoutes from './routes/index.ts';
import openapi from './openapi.ts';

const app: Express = express();

app.get('/', (_req, res) => res.redirect('/api-docs/'));
app.get('/openapi.json', (_req, res) => res.json(openapi));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapi));

app.use(apiRoutes);

export default app;