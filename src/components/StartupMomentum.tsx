import { ArrowRight, Sparkles, TrendingUp, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

const StartupMomentum = () => {
  const cards = [
    {
      icon: ShieldCheck,
      title: "Founder-First Security",
      description: "Launch faster with built-in visibility, automated remediation, and board-ready reporting that speaks startup language.",
    },
    {
      icon: TrendingUp,
      title: "Investor Confidence",
      description: "Demonstrate real security maturity with risk dashboards, compliance alignment, and measurable infrastructure assurance.",
    },
    {
      icon: Sparkles,
      title: "Scale Securely",
      description: "Move from MVP to market with security operations that grow with your product, cloud, and team.",
    }
  ];

  return (
    <section className="py-24 bg-slate-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 text-sm font-semibold tracking-[0.2em] uppercase mb-4">
            Built for startups and growth-stage teams
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Security that fuels your product, your pitch, and your next fundraise.
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            InfraWatch blends startup speed with enterprise-grade protection, so your team can focus on scaling while your infrastructure stays secure.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <div key={card.title} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg hover:-translate-y-2 transition-transform duration-300">
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-slate-900 to-blue-700 text-white mb-6">
                <card.icon className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">{card.title}</h3>
              <p className="text-slate-600 leading-relaxed">{card.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button
            onClick={() => window.location.href = '/#contact'}
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-xl hover:shadow-2xl transition-all duration-200"
          >
            Start your founder-ready review
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default StartupMomentum;
