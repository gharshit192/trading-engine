import fs from 'fs';
import path from 'path';
import pkg from 'pg';
import dotenv from 'dotenv';

const { Pool } = pkg;

// Load environment variables
dotenv.config({ path: '.env' });

/**
 * Initialize PostgreSQL Database
 * Reads schema.sql and creates all tables
 *
 * Usage: npm run db:init
 */

async function initializeDatabase() {
  const pool = new Pool({
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME || 'trading_engine',
  });

  try {
    console.log('🔄 Initializing Trading Engine Database...');
    console.log(`📍 Connecting to ${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}`);

    // Read schema file
    const schemaPath = path.join(import.meta.url.replace('file://', ''), '../..', 'database/schema.sql');
    const schemaPath2 = path.join(process.cwd(), 'database/schema.sql');

    let schema;
    try {
      schema = fs.readFileSync(schemaPath2, 'utf8');
    } catch {
      console.error('❌ Could not find database/schema.sql');
      process.exit(1);
    }

    // Execute schema
    console.log('📝 Executing schema.sql...');
    await pool.query(schema);

    console.log('✅ Database initialized successfully!');
    console.log('');
    console.log('📊 Tables created:');
    console.log('  ✓ stocks');
    console.log('  ✓ candles');
    console.log('  ✓ indicators');
    console.log('  ✓ watchlist');
    console.log('  ✓ watchlist_items');
    console.log('  ✓ alerts');
    console.log('  ✓ trades');
    console.log('  ✓ screener_filters');
    console.log('  ✓ backtest_results');

    // Verify tables
    const result = await pool.query(`
      SELECT table_name FROM information_schema.tables
      WHERE table_schema = 'public'
      ORDER BY table_name;
    `);

    console.log('');
    console.log(`📈 Total tables: ${result.rows.length}`);

    await pool.end();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error initializing database:');
    console.error(error);
    process.exit(1);
  }
}

initializeDatabase();
