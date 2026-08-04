import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3";

const CWV_THRESHOLDS: Record<string, { poor: number; needsImprovement: number }> = {
  LCP: { poor: 4000, needsImprovement: 2500 },
  INP: { poor: 500, needsImprovement: 200 },
  FID: { poor: 300, needsImprovement: 100 },
  CLS: { poor: 0.25, needsImprovement: 0.1 },
  FCP: { poor: 3000, needsImprovement: 1800 },
  TTFB: { poor: 1800, needsImprovement: 800 },
};

const GATEWAY_URL = "https://connector-gateway.lovable.dev/resend";

const MetricSchema = z.object({
  name: z.enum(["CLS", "FCP", "FID", "INP", "LCP", "TTFB"]),
  value: z.number(),
  rating: z.enum(["good", "needs-improvement", "poor"]),
  delta: z.number().default(0),
  id: z.string().default(""),
  navigationType: z.string().default("navigate"),
  url: z.string().url().max(2048),
});

function getAlertRecipients(): string[] {
  const env = Deno.env.get("CWV_ALERT_RECIPIENTS");
  if (!env) return [];
  return env.split(",").map((e) => e.trim()).filter(Boolean);
}

async function sendAlertEmail(metric: z.infer<typeof MetricSchema>, recipients: string[]) {
  const lovableApiKey = Deno.env.get("LOVABLE_API_KEY");
  const resendKey = Deno.env.get("RESEND_API_KEY");
  const fromEmail = Deno.env.get("CWV_ALERT_FROM_EMAIL");

  if (!lovableApiKey || !resendKey || !fromEmail || recipients.length === 0) {
    console.warn("[CWV] Email alerting not configured; skipping alert");
    return;
  }

  const subject = `InfraWatch CWV alert: ${metric.name} is ${metric.rating}`;
  const body = `
A Core Web Vitals threshold was crossed on InfraWatch.

Metric: ${metric.name}
Rating: ${metric.rating}
Value: ${metric.value}
URL: ${metric.url}
Navigation type: ${metric.navigationType}
Time: ${new Date().toISOString()}

Thresholds:
  Good: ≤ ${CWV_THRESHOLDS[metric.name].needsImprovement}
  Poor: > ${CWV_THRESHOLDS[metric.name].poor}
`.trim();

  const response = await fetch(`${GATEWAY_URL}/emails`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${lovableApiKey}`,
      "X-Connection-Api-Key": resendKey,
    },
    body: JSON.stringify({
      from: `InfraWatch Alerts <${fromEmail}>`,
      to: recipients,
      subject,
      text: body,
      tags: ["cwv", metric.name, metric.rating],
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    console.error(`[CWV] Resend alert failed [${response.status}]: ${text}`);
  }
}

export default async function handler(req: Request) {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? Deno.env.get("VITE_SUPABASE_URL");
  const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !supabaseServiceKey) {
    return new Response(JSON.stringify({ error: "Server configuration missing" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON" }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  const parsed = MetricSchema.safeParse(body);
  if (!parsed.success) {
    return new Response(JSON.stringify({ error: parsed.error.flatten() }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  const metric = parsed.data;
  const supabase = createClient(supabaseUrl, supabaseServiceKey);

  const { error: insertError } = await supabase.from("cwv_metrics").insert({
    url: metric.url,
    metric_name: metric.name,
    value: metric.value,
    rating: metric.rating,
    delta: metric.delta,
    navigation_type: metric.navigationType,
  });

  if (insertError) {
    console.error("[CWV] Insert failed:", insertError);
    return new Response(JSON.stringify({ error: "Failed to store metric" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  // Send email alert for poor or needs-improvement ratings.
  if (metric.rating !== "good") {
    const recipients = getAlertRecipients();
    if (recipients.length > 0) {
      await sendAlertEmail(metric, recipients);
    }
  }

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}
