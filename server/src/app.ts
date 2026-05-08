import express from 'express';
import cors from 'cors';
import { json } from 'body-parser';
import routes from './routes';

const app = express();

app.use(cors());
app.use(json());

app.use('/api', routes);

app.get('/', (req, res) => {
    res.send('Subscription Management System API is running');
});

export default app;
