import { Pool } from 'pg';
require('dotenv').config();

const pool = new Pool({
    'user': process.env.DB_USER || '',
    'password': process.env.DB_PASS || '',
    'host': process.env.DB_HOST || '',
    'port': Number(process.env.DB_PORT) || 5432,
    'database': 'swiftdb'
});

export default pool;