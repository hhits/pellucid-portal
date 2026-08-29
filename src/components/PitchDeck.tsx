import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, BarChart3, ShieldCheck, Sparkles } from "lucide-react";

const PitchDeck = () => {
  const highlights = [
    {
      icon: ShieldCheck,
      title: "Founder-Ready Security",
      description: "Instant security posture for startups and SMBs without the enterprise overhead.",
    },
    {
      icon: BarChart3,
      title: "Investable Infrastructure",
      description: "Build investor confidence with documented protection, compliance, and risk visibility.",
    },
    {
      icon: Sparkles,
      title: "Growth-Grade Operations",
      description: "Automated monitoring, threat detection, and response designed for scaling teams.",
    }
  ];

  return (
    <section id="pitch" className="py-24 bg-slate-950 text-white overflow-hidden relative">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:48px_48px]" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-slate-950 to-transparent" />
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <span className="inline-flex items-center px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-cyan-400 text-xs font-mono tracking-widest uppercase mb-4">
            Pitch-ready cybersecurity for ambitious businesses
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            The cybersecurity pitch deck your investors want to see.
          </h2>
          <p className="text-lg text-slate-300 sm:text-xl">
            Pellucid turns security into a business advantage with clear risk insights, rapid deployment, and growth-stage operations.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {highlights.map((highlight) => (
            <Card key={highlight.title} className="border border-white/10 bg-white/[0.03] shadow-xl hover:border-cyan-500/30 transition-colors">
              <CardHeader className="space-y-4 text-center pt-8">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 border border-cyan-500/20">
                  <highlight.icon className="h-8 w-8 text-cyan-400" />
                </div>
                <CardTitle className="text-xl font-semibold text-white">{highlight.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300 leading-relaxed">{highlight.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button
            onClick={() => window.location.href = '/#contact'}
            className="inline-flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-8 py-4 text-lg font-semibold rounded-md shadow-[0_0_30px_-8px_rgba(34,211,238,0.6)] transition-all duration-200"
          >
            Book a Live Security Review
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PitchDeck;
