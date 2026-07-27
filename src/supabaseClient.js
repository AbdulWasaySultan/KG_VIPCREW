import { createClient } from '@supabase/supabase-js';

// NOTE: You MUST replace these placeholder values with your actual Supabase credentials.
// This is the configuration file the components are trying to import.
const supabaseUrl = 'YOUR_SUPABASE_URL'; 
const supabaseKey = 'YOUR_SUPABASE_ANON_KEY'; 

if (supabaseUrl === 'YOUR_SUPABASE_URL' || supabaseKey === 'YOUR_SUPABASE_ANON_KEY') {
  console.error("FATAL ERROR: Supabase credentials are not set. Please update src/supabaseClient.js with your URL and Key.");
}

export const supabase = createClient(supabaseUrl, supabaseKey);