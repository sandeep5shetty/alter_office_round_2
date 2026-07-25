import 'dotenv/config';
import { readFileSync } from 'fs';
import pool from './db.js';

const sql = readFileSync('./schema.sql', 'utf-8');

try {
    await pool.query(sql);
    console.log('Schema applied successfully');
} catch (err) {
    console.error('Failed to apply schema:', err.message);
} finally {
    await pool.end();
}