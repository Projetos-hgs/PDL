import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    const webhookUrl = process.env.WEBHOOK_URL
    if (!webhookUrl) {
      return NextResponse.json({ error: "Webhook URL not configured" }, { status: 500 })
    }

    const payload = {
      timestamp: new Date().toISOString(),
      source: "pdl-landing-page",
      // Lead fields
      nome: body.nome ?? "",
      empresa: body.empresa ?? "",
      cargo: body.cargo ?? "",
      whatsapp: body.whatsapp ?? "",
      email: body.email ?? "",
      // UTM & tracking
      utm_source: body.utm_source ?? null,
      utm_medium: body.utm_medium ?? null,
      utm_campaign: body.utm_campaign ?? null,
      utm_term: body.utm_term ?? null,
      utm_content: body.utm_content ?? null,
      page_url: body.page_url ?? null,
      page_path: body.page_path ?? null,
      referrer: body.referrer ?? null,
    }

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      return NextResponse.json({ error: "Webhook delivery failed" }, { status: 502 })
    }

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
