import dotenv from 'dotenv';
dotenv.config();

// Only these 3 values live here. Every other setting is in lib/allsettings.json
const config = {
  SESSION_ID:        process.env.SESSION_ID        || '',
  OWNER_NAME:        process.env.OWNER_NAME        || '©HansTz',
  OWNER_NUMBER:      process.env.OWNER_NUMBER      || '',
};

export default config;
