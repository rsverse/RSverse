import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = "https://ypopsziycicftqwoaflu.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_aWPJ9nCTFRx_DFdKEkNzBw_1mvfLDAf";

const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

async function createAdmin() {
  console.log("Attempting to create admin account...");
  const { data, error } = await supabase.auth.signUp({
    email: 'ratanprajapati1242@gmail.com',
    password: 'Google@123456@',
    options: {
      data: {
        full_name: 'Admin Ratan'
      }
    }
  });

  if (error) {
    console.error("Error creating account:", error.message);
  } else {
    console.log("Account created successfully!");
    console.log("User ID:", data.user?.id);
    console.log("\nNext step: Run this SQL in your Supabase SQL Editor to make them an admin:");
    console.log(`INSERT INTO public.user_roles (user_id, role) VALUES ('${data.user?.id}', 'admin') ON CONFLICT (user_id, role) DO NOTHING;`);
  }
}

createAdmin();
