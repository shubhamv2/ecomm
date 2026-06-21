import pg from 'pg';
import { env } from './env';
const {Pool} = pg;

export const pool = new Pool({
    port:env.dbPort,
    user:env.dbUser,
    host:env.dbHost,
    database:env.dbName,
    password:env.dbPassword,
});