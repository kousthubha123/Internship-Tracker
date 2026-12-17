import mongoose from 'mongoose';
import app from './app.js';

const { MONGO_URI, PORT = 5000 } = process.env;
if (!MONGO_URI) {
  console.error('MONGO_URI is missing. Copy .env.example to .env');
  process.exit(1);
}
try {
  await mongoose.connect(MONGO_URI);
  app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
} catch (err) {
  console.error('Could not connect to MongoDB:', err.message);
  process.exit(1);
}