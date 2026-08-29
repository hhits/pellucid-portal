import { ShieldCheck, Sparkles, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const FounderTrust = () => {
  const badges = [
    "Seed-stage SaaS",
    "FinTech growth",
    "Cloud-native scaleups",
    "Healthtech innovators"
  ];

  return (
    <section className="py-24 bg-slate-950 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 xl:grid-cols-[1.2fr_0.8fr] items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 rounded-full border border-cyan-500/30 bg-cyan-500/5 px-4 py-2 text-xs font-mono uppercase tracking-[0.24em] text-cyan-400">
              <ShieldCheck className="h-5 w-5" />
              Trusted by growth-stage founders
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Founders trust Pellucid to protect their launch, growth, and investor narrative.
              </h2>
              <p className="mt-6 text-lg text-slate-300 max-w-3xl leading-relaxed">
                From early product market fit to scaling across cloud environments, Pellucid gives startups the confidence to move fast while keeping investor-grade security controls in place.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {badges.map((badge) => (
                <div key={badge} className="rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-center text-sm text-slate-200">
                  {badge}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-10 shadow-2xl shadow-slate-950/50">
            <div className="flex items-center gap-4 mb-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                <Users className="h-7 w-7" />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Founder testimonial</p>
                <p className="text-base font-semibold text-white">CEO, Series A cybersecurity startup</p>
              </div>
            </div>
            <p className="text-slate-300 leading-relaxed text-lg">
              "Pellucid helped us move from zero visibility to investor-ready security reporting in under a week. Their automated protection and compliance insights have been a game changer for our board conversations."
            </p>
            <div className="mt-8">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Key outcomes</p>
              <ul className="mt-4 space-y-3 text-slate-300">
                <li className="flex items-center gap-3">
                  <Sparkles className="h-4 w-4 text-cyan-400" />
                  Reduced security onboarding from weeks to days
                </li>
                <li className="flex items-center gap-3">
                  <Sparkles className="h-4 w-4 text-cyan-400" />
                  Clear risk metrics for investors and partners
                </li>
                <li className="flex items-center gap-3">
                  <Sparkles className="h-4 w-4 text-cyan-400" />
                  Continuous cloud monitoring with no extra headcount
                </li>
              </ul>
            </div>
            <Button
              onClick={() => window.location.href = '/#contact'}
              className="mt-10 w-full inline-flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-6 py-4 text-base font-semibold rounded-md shadow-[0_0_30px_-8px_rgba(34,211,238,0.6)] transition-all duration-200"
            >
              Talk to our startup security team
              <ArrowRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderTrust;
