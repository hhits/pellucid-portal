import { onCLS, onFCP, onINP, onLCP, onTTFB } from "web-vitals";

const CWV_ENDPOINT = "/functions/v1/cwv-ingest";

interface VitalsMetric {
  name: string;
  value: number;
  rating: "good" | "needs-improvement" | "poor";
  delta: number;
  id: string;
  navigationType: string;
  url: string;
}

function sendMetric(metric: VitalsMetric) {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  if (!supabaseUrl) {
    console.warn("[CWV] VITE_SUPABASE_URL not set; skipping metric upload");
    return;
  }

  const body = {
    name: metric.name,
    value: metric.value,
    rating: metric.rating,
    delta: metric.delta,
    id: metric.id,
    navigationType: metric.navigationType,
    url: metric.url,
  };

  const blob = new Blob([JSON.stringify(body)], { type: "application/json" });
  const url = `${supabaseUrl}${CWV_ENDPOINT}`;

  if (navigator.sendBeacon) {
    navigator.sendBeacon(url, blob);
  } else {
    fetch(url, {
      method: "POST",
      body: JSON.stringify(body),
      headers: { "Content-Type": "application/json" },
      keepalive: true,
    }).catch(() => {});
  }
}

function reportWebVitals() {
  const opts = { reportAllChanges: false };
  onCLS((m) => sendMetric(m as unknown as VitalsMetric), opts);
  onINP((m) => sendMetric(m as unknown as VitalsMetric), opts);
  onLCP((m) => sendMetric(m as unknown as VitalsMetric), opts);
  onFCP((m) => sendMetric(m as unknown as VitalsMetric), opts);
  onTTFB((m) => sendMetric(m as unknown as VitalsMetric), opts);
}

export { reportWebVitals };
