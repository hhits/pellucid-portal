import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, BarChart3, ShieldCheck, Sparkles } from "lucide-react";

const PitchDeck = () => {
  const highlights = [
    {
      icon: ShieldCheck,
      title: "Founder-Ready Security",
      description: "Instant security posture for startups and SMBs without the enterprise overhead.",
      accent: "from-blue-500 to-indigo-600"
    },
    {
      icon: BarChart3,
      title: "Investable Infrastructure",
      description: "Build investor confidence with documented protection, compliance, and risk visibility.",
      accent: "from-cyan-500 to-slate-600"
    },
    {
      icon: Sparkles,
      title: "Growth-Grade Operations",
      description: "Automated monitoring, threat detection, and response designed for scaling teams.",
      accent: "from-emerald-500 to-teal-600"
    }
  ];

  return (
    <section id="pitch" className="py-24 bg-slate-950 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.2),_transparent_45%)]" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-slate-950 to-transparent" />
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 text-blue-200 text-sm font-semibold tracking-wide uppercase mb-4">
            Pitch-ready cybersecurity for ambitious businesses
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            The cybersecurity pitch deck your investors want to see.
          </h2>
          <p className="text-lg text-slate-300 sm:text-xl">
            InfraWatch turns security into a business advantage with clear risk insights, rapid deployment, and growth-stage operations.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {highlights.map((highlight) => (
            <Card key={highlight.title} className="border border-white/10 bg-slate-900/90 shadow-xl">
              <CardHeader className="space-y-4 text-center pt-8">
                <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br ${highlight.accent}`}>
                  <highlight.icon className="h-8 w-8 text-white" />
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
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-xl hover:shadow-2xl transition-all duration-200"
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
