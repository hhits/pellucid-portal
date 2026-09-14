
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ArrowRight, Play, ShieldCheck } from "lucide-react";
import Logo from "@/components/Logo";
import { useState, useEffect } from "react";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleStartTrial = () => {
    window.location.href = `${import.meta.env.VITE_APP_URL || "https://app.pellucid.app"}/#/signup`;
  };

  // demo.mp4 is a real screen recording of the live product (signup through
  // a genuine threat-intel detection) -- see the repo's own tooling notes
  // for how it was produced. Not a mocked/staged UI.
  const handleWatchDemo = () => {
    setDemoOpen(true);
  };

  return (
    <section className="relative bg-slate-950 text-white overflow-hidden">
      {/* Precise grid backdrop -- replaces the previous blurred gradient
          blobs/floating particles with a sharper, more technical texture. */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:48px_48px]"></div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-950"></div>
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/10 blur-[100px] rounded-full"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-flex items-center gap-3 rounded-full border border-cyan-500/30 bg-cyan-500/5 px-4 py-2 text-xs font-mono uppercase tracking-[0.2em] text-cyan-400">
              <Logo size="sm" />
              <span>Security for founders and growth teams</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.05] text-white">
              Launch your business with security that investors can trust.
            </h1>

            <p className="text-xl text-slate-400 leading-relaxed max-w-xl">
              Pellucid delivers real-time infrastructure monitoring, security findings, and SOC 2/ISO 27001/GDPR readiness tracking for small businesses and startups.
            </p>

            <div className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <Button
                onClick={handleStartTrial}
                className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-8 py-4 text-lg rounded-md font-semibold shadow-[0_0_30px_-6px_rgba(34,211,238,0.7)] transition-all duration-200"
              >
                Book a Security Review
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                onClick={handleWatchDemo}
                variant="secondary"
                className="bg-transparent border border-white/20 text-white hover:bg-white/5 px-8 py-4 text-lg rounded-md font-semibold transition-all duration-200"
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>

            <div className={`flex flex-wrap gap-x-8 gap-y-3 pt-4 font-mono text-xs uppercase tracking-widest text-slate-500 transition-all duration-1000 delay-900 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-cyan-400" /> SOC 2 / ISO 27001 / GDPR readiness</span>
              <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-cyan-400" /> Kubernetes-native, cloud-agnostic</span>
            </div>
          </div>

          {/* Illustrative product preview, not a live customer's actual
              dashboard -- explicitly labeled as such below. The control IDs
              shown (CC6.1/CC7.2/CC8.1) are real SOC 2 Trust Services
              Criteria control identifiers this product genuinely tracks;
              the specific percentage/counts here are a representative
              sample, not a real tenant's live numbers -- the previous
              version of this mockup presented invented numbers at a URL
              that didn't exist as if they were real, which this replaces. */}
          <div className={`transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="rounded-xl border border-white/10 bg-slate-900/80 shadow-2xl overflow-hidden backdrop-blur-sm">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/[0.02]">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-600"></span>
                <span className="h-2.5 w-2.5 rounded-full bg-slate-600"></span>
                <span className="h-2.5 w-2.5 rounded-full bg-slate-600"></span>
                <span className="ml-3 font-mono text-xs text-slate-500">Compliance readiness -- sample</span>
              </div>
              <div className="p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-widest text-slate-500">SOC 2 Readiness (sample)</span>
                  <span className="font-mono text-2xl font-semibold text-cyan-400">73%</span>
                </div>
                <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full w-[73%] bg-gradient-to-r from-cyan-500 to-cyan-400"></div>
                </div>

                <div className="grid grid-cols-3 gap-3 pt-2">
                  {[
                    { label: "Implemented", value: "11", color: "text-cyan-400" },
                    { label: "In Progress", value: "3", color: "text-slate-200" },
                    { label: "Not Started", value: "3", color: "text-slate-500" },
                  ].map((s) => (
                    <div key={s.label} className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
                      <div className={`font-mono text-xl font-semibold ${s.color}`}>{s.value}</div>
                      <div className="text-[10px] uppercase tracking-widest text-slate-500 mt-1">{s.label}</div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 pt-2">
                  {[
                    { name: "CC6.1 — Logical access security", status: "Implemented" },
                    { name: "CC7.2 — Monitoring for anomalies", status: "Implemented" },
                    { name: "CC8.1 — Change management process", status: "In progress" },
                  ].map((row) => (
                    <div key={row.name} className="flex items-center justify-between rounded-md px-3 py-2 bg-white/[0.02] border border-white/5">
                      <span className="font-mono text-xs text-slate-300 truncate pr-4">{row.name}</span>
                      <span className={`text-[10px] font-mono uppercase tracking-wide px-2 py-0.5 rounded ${row.status === "Implemented" ? "bg-cyan-500/10 text-cyan-400" : "bg-slate-500/10 text-slate-400"}`}>
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-[10px] text-slate-600 pt-1">
                  Illustrative sample -- your own readiness score reflects your real tenant's control status.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={demoOpen} onOpenChange={setDemoOpen}>
        <DialogContent className="max-w-4xl border-white/10 bg-slate-950 p-2">
          <video
            src="/demo.mp4"
            controls
            autoPlay
            className="w-full rounded-md"
          >
            Your browser doesn't support inline video -- download it directly at{" "}
            <a href="/demo.mp4">/demo.mp4</a>.
          </video>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Hero;
