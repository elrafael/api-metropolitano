import 'dotenv/config'
import express, { type Express, type Request, type Response } from 'express';
import apiRoutes from './routes/index.ts';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.use(apiRoutes);

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});