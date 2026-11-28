// supabase.js
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const SUPABASE_URL = 'https://urqvdxzwwjlvejaozepq.supabase.co'
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_UWquSdiM0Sr5kC84bcxBeg__ls3DNb0'

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
