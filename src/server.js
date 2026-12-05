import express from 'express';
import './common/db/connection.js';
import mongoose from 'mongoose';
import { errorHandler } from './middleware/error.meddleware.js';
import { userRouter } from './app/user/user.route.js';
import { authRouter } from './app/auth/auth.route.js';
import { messageRouter } from './app/message/message.route.js';
const app = express();
app.use(express.json());


app.use('/api/user', userRouter);
app.use('/api/auth', authRouter);
app.use('/api/message', messageRouter);
app.use(errorHandler);

app.listen(3000, () => {
  console.log(`

server is running on port 3000`)
});
