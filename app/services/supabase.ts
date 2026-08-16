import { createClient } from "@supabase/supabase-js"

import Config from "@/config"

export const supabase = createClient(Config.SUPABASE_URL, Config.SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: false,
  },
})

export type { Session, User } from "@supabase/supabase-js"
