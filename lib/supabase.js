import { createClient } from '@supabase/supabase-js';
const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
// null si Supabase n'est pas configuré : le site utilise alors lib/data.js
export const supabase = url && key ? createClient(url, key) : null;
