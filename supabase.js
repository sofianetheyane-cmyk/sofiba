// supabase.js — Initialisation sécurisée du client Supabase
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://urqvdxzwwjlvejaozepq.supabase.co';
const SUPABASE_ANON_KEY = 'VOTRE_CLE_PUBLISHABLE'; // Remplace ici par ta véritable clé Publishable (anon)

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
