// Registro de jugadores con usuario y contraseña (2026-12-09, petición de Nacho).
// Supabase solo admite correo + contraseña y su alta normal rechaza correos de dominios inventados,
// así que esta función crea la cuenta desde el servidor (clave de servicio) con un correo interno
// «usuario@jugadores.erebo.invalid», ya confirmado. El jugador nunca ve ese correo.
// Después, la web entra con sb.auth.signInWithPassword (nube.js).
// verify_jwt = false: es un alta pública (como el signUp normal) y la web usa la clave publicable, que no es un JWT.
import { createClient } from "npm:@supabase/supabase-js@2";

const DOM = "jugadores.erebo.invalid";
const USU = /^[a-z0-9._-]{3,20}$/;
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const res = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return res(405, { error: "metodo" });
  let usuario = "", clave = "";
  try {
    const b = await req.json();
    usuario = String(b.usuario ?? "").trim().toLowerCase();
    clave = String(b.clave ?? "");
  } catch {
    return res(400, { error: "formato" });
  }
  if (!USU.test(usuario)) return res(400, { error: "usuario" });
  if (clave.length < 6 || clave.length > 72) return res(400, { error: "clave" });

  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { error } = await admin.auth.admin.createUser({
    email: `${usuario}@${DOM}`,
    password: clave,
    email_confirm: true,
    user_metadata: { usuario },
  });
  if (error) {
    if (/already|registered|exists/i.test(error.message)) return res(409, { error: "existe" });
    console.error("registro:", error.message);
    return res(500, { error: "servidor" });
  }
  return res(200, { ok: true });
});
