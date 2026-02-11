const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  user: process.env.DB_USER,
});

pool
  .connect()
  .then(() => {
    console.log('Postgres connected');
  })
  .catch((error) => {
    console.error('Postgres connection failed', error);
    process.exit(1);
  });

module.exports = pool;
