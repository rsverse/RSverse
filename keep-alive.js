const { exec } = require('child_process');
require('dotenv').config(); // Load environment variables from .env

const SUPABASE_URL = process.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error("Missing Supabase credentials in .env file");
  process.exit(1);
}

// Function to ping the database
function pingSupabase() {
  console.log(`[${new Date().toISOString()}] Pinging Supabase...`);
  
  // Make a lightweight request to the profiles table
  const url = `${SUPABASE_URL}/rest/v1/profiles?select=id&limit=1`;
  const curlCmd = `curl -s -X GET "${url}" -H "apikey: ${SUPABASE_KEY}" -H "Authorization: Bearer ${SUPABASE_KEY}"`;

  exec(curlCmd, (error, stdout, stderr) => {
    if (error) {
      console.error(`Error pinging Supabase: ${error.message}`);
      return;
    }
    console.log(`Ping successful! Response: ${stdout}`);
  });
}

// Run immediately once
pingSupabase();

// Then run every 3 days (in milliseconds)
// 3 days = 3 * 24 * 60 * 60 * 1000 = 259,200,000 ms
const INTERVAL_MS = 259200000;
setInterval(pingSupabase, INTERVAL_MS);

console.log("Supabase Keep-Alive service started.");
console.log("It will run now, and then automatically every 3 days as long as this script is running.");
