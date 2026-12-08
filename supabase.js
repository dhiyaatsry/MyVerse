
const SUPABASE_URL = "https://ciryyzggyxyveulxwtze.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_1rh2uNbarbipGmlDCb-XFA_eKpH4tBm";

const { createClient } = window.supabase;

window.supabaseClient = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

console.log("MYVERSE Supabase client initialized!");
