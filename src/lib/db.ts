import pkg from 'pg';
const { Pool } = pkg;
import 'dotenv/config';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.on('error', (err) => {
  console.error('❌ Unexpected database pool error:', err);
});

export const query = (text: string, params?: any[]) => {
  return pool.query(text, params);
};

export const closePool = () => pool.end();