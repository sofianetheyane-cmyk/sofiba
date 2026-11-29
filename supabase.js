// supabase.js — Initialisation sécurisée du client Supabase
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://urqvdxzwwjlvejaozepq.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_UWquSdiM0Sr5kC84bcxBeg__ls3DNb0';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
