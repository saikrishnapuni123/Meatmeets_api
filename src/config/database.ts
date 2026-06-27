import mongoose from 'mongoose';
import { env } from './env';
export async function connectDatabase() {
  await mongoose.connect(env.MONGO_URI);
  console.log('MongoDB connected');
}
