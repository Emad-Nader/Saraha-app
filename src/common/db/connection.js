import mongoose from 'mongoose';
import { MONGO_URI } from '../../config/config.js';

mongoose.connect(MONGO_URI);

mongoose.connection.on('connected', () => {
  console.log('Database connected successfully');
});
