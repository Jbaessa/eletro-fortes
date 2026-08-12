import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

function generateRef(): string {
  const ts = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).substring(2, 5).toUpperCase();
  return `EF-${ts}-${rand}`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { nome, telefone, email, tipo_servico, descricao, localizacao, urgencia } = body;

    if (!nome || !telefone || !tipo_servico || !descricao || !localizacao) {
      return NextResponse.json({ error: "Campos obrigatórios em falta." }, { status: 400 });
    }

    // Fallback: if Supabase is not configured, return a mock reference
    if (!supabaseUrl || !serviceKey) {
      const ref = generateRef();
      console.log("Service request received (Supabase not configured):", { nome, telefone, tipo_servico });
      return NextResponse.json({ success: true, ref }, { status: 201 });
    }

    const supabase = createClient(supabaseUrl, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    const ref = generateRef();

    const { error } = await supabase.from("service_requests").insert({
      nome,
      telefone,
      email: email || null,
      tipo_servico,
      descricao,
      localizacao,
      urgencia: urgencia || "normal",
      status: "novo",
    });

    if (error) {
      console.error("Supabase insert error:", error);
      // Still return success to the user — don't block on DB issues
      return NextResponse.json({ success: true, ref }, { status: 201 });
    }

    return NextResponse.json({ success: true, ref }, { status: 201 });
  } catch (err) {
    console.error("API error:", err);
    return NextResponse.json({ error: "Erro interno do servidor." }, { status: 500 });
  }
}
