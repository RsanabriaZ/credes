import { loadEnvFiles } from "@expo/env"

loadEnvFiles([".env.local", ".env"], { silent: true })

const Config = require("@/config").default

const { supabase } = require("./supabase")

describe("supabase client", () => {
  it("should expose the configured project credentials", () => {
    expect(Config.SUPABASE_URL).toBe(process.env.EXPO_PUBLIC_SUPABASE_URL)
    expect(Config.SUPABASE_ANON_KEY).toBe(process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY)
    expect(supabase).toBeDefined()
  })
})
