import express from 'express';
import cors from 'cors';
import routes from './routes/router.js';
import dotenv from 'dotenv';


dotenv.config();



const app = express();
app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
    res.json({ message: 'INT161 Assignment API' });
});

app.use('/67130500098/api', routes);


export default app;