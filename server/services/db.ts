import postgres, { Sql } from 'postgres';
import dotenv from 'dotenv';

dotenv.config();

const connectionString: string = process.env.POSTGRES_URL || '';
const sql: Sql = postgres(connectionString);

export default sql;