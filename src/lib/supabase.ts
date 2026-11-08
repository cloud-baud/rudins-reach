import { createClient } from '@supabase/supabase-js'

const supabaseUrl =
  import.meta.env.VITE_SYNOLIC_SUPABASE_HUB_URL ||
  import.meta.env.VITE_SUPABASE_URL ||
  'https://zsnkhfbhionarbrtgzth.supabase.co'

const supabaseKey =
  import.meta.env.VITE_SYNOLIC_SUPABASE_HUB_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'sb_publishable_hf8GugK70BYgwBf4-_we2Q__duyZHNK'

export const supabase = createClient(supabaseUrl, supabaseKey)
