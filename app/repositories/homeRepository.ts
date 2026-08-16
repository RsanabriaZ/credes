import { supabase } from "@/services/supabase"

import type { Database } from "../../types/database"

type Profile = Pick<
  Database["public"]["Tables"]["perfiles"]["Row"],
  "nombre_completo" | "usuario_id"
>

export async function getCurrentProfile(): Promise<Profile | null> {
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  const { data, error } = await supabase
    .from("perfiles")
    .select("usuario_id, nombre_completo")
    .eq("usuario_id", user.id)
    .maybeSingle()

  if (error) throw error

  return data
}
