process.env.EXPO_PUBLIC_SUPABASE_URL = "https://ccqpjayenwgywnsdsybs.supabase.co"
process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY =
  "sb_publishable_QAm5j9KjosAW3zK4rCU-wA_IBKqxPoj"

const Config = require("@/config").default
const { supabase } = require("./supabase")

describe("supabase client", () => {
  it("should expose the configured project credentials", () => {
    expect(Config.SUPABASE_URL).toBe("https://ccqpjayenwgywnsdsybs.supabase.co")
    expect(Config.SUPABASE_ANON_KEY).toBe(
      "sb_publishable_QAm5j9KjosAW3zK4rCU-wA_IBKqxPoj",
    )
    expect(supabase).toBeDefined()
  })
})
