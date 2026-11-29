// supabase.js — Initialisation sécurisée du client Supabase
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm'

// Remplace ces valeurs par ton URL et ta clé publique (anon) Supabase
const SUPABASE_URL = 'TON_URL_SUPABASE';
const SUPABASE_ANON_KEY = 'TA_CLE_PUBLIQUE_ANON';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
