
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const SUPABASE_URL = "https://vcdjggzqomsuooprjrcp.supabase.co";

const SUPABASE_KEY = "sb_publishable_iLj-JjrGlEkFioG157vzlA_0edkZhDb";

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
