import express from 'express';
import logger from 'morgan';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import router from './routes.js';

dotenv.config();
await connectDB();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(logger('dev'));
app.use(express.json());

app.use('/', router);

app.listen(PORT, () => {
  console.log(`Express running → http://localhost:${PORT}`);
});