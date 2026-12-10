import path from 'path';
import {config} from 'dotenv';

const env = process.env.NODE_ENV || 'development';
const envPath = env === 'development' ? path.resolve('.env.dev') : path.resolve('.env.prod');

config({ path: envPath });

export const MONGO_URI = process.env.MONGO_URI;
export const SENDER_MAIL = process.env.SENDER_MAIL;
export const EMAIL_PASSWORD = process.env.EMAIL_PASSWORD;
