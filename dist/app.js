import 'dotenv/config';
import express from 'express';
import apiRoutes from './routes/index.js';
const app = express();
app.get('/', (req, res) => {
    res.send('Hello World!');
});
app.use(apiRoutes);
app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
