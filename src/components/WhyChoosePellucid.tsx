import { BadgeCheck, Sparkles, Clock3, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const WhyChoosePellucid = () => {
  const points = [
    {
      icon: Sparkles,
      title: "Founder-Friendly Deployment",
      description: "Go from evaluation to protection in days with low-friction onboarding and no heavy security operations team required.",
    },
    {
      icon: BadgeCheck,
      title: "Investor-Ready Compliance",
      description: "Present clear security metrics, compliance context, and risk posture data in every pitch and board review.",
    },
    {
      icon: Clock3,
      title: "Operational Confidence",
      description: "Continuous monitoring, scoped automated response, and a full audit trail on every action -- that scales with your product.",
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-center">
          <div>
            <p className="inline-flex items-center rounded-full bg-cyan-50 px-4 py-2 text-sm font-mono uppercase tracking-[0.24em] text-cyan-700 mb-6">
              Why Pellucid?
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight mb-6">
              Built to help startups move fast without sacrificing security credibility.
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
              Pellucid turns security from a checklist into a competitive advantage for early-stage companies, founders, and growth teams.
              Secure infrastructure, strengthen investor confidence, and scale with confidence.
            </p>
          </div>

          <div className="grid gap-6">
            {points.map((point) => (
              <div key={point.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-8 shadow-sm hover:shadow-lg hover:border-cyan-300 transition-all duration-300">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-slate-900 text-cyan-400 mb-5">
                  <point.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{point.title}</h3>
                <p className="text-slate-600 leading-relaxed">{point.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <Button
            onClick={() => window.location.href = '/#contact'}
            className="inline-flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-8 py-4 text-lg font-semibold rounded-md shadow-[0_0_30px_-8px_rgba(34,211,238,0.6)] transition-all duration-200"
          >
            Secure your investor-ready roadmap
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default WhyChoosePellucid;
