import { serve } from "https://deno.land/std/http/server.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js"

serve(async () => {
  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
  )

  const dados = {
    concurso: 3476,
    dezenas: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
    data: "2025-08-22"
  }

  await supabase.from("lotofacil").upsert(dados, { onConflict: ["concurso"] })

  return new Response("✅ Atualização feita com sucesso!")
})
