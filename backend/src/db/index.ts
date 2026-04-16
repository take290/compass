import { connect } from '@tidbcloud/serverless';
import { drizzle } from 'drizzle-orm/tidb-serverless';
import * as schema from './schema';
import dotenv from 'dotenv';

dotenv.config();

// TiDB Connection
// expects DATABASE_URL in .env
// e.g. mysql://[user]:[password]@[host]/[database]?ssl={"rejectUnauthorized":true}
const connection = connect({
    url: process.env.DATABASE_URL || 'mysql://root:password@127.0.0.1:4000/compass',
});

export const db = drizzle(connection, { schema });
