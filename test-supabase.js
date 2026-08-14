import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = "https://ypopsziycicftqwoaflu.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_aWPJ9nCTFRx_DFdKEkNzBw_1mvfLDAf";

const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

async function test() {
  console.log("Testing auth...");
  const { data, error } = await supabase.auth.signUp({
    email: 'test1234567@gmail.com',
    password: 'Password123!'
  });
  console.log("Result:", data);
  console.log("Error:", error);
}

test();
