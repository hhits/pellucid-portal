
import { useState, useEffect, useRef } from "react";

const Stats = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counters, setCounters] = useState([0, 0, 0, 0]);
  const sectionRef = useRef<HTMLElement>(null);

  const stats = [
    { number: "99.9", suffix: "%", label: "Uptime Guarantee", description: "Industry-leading reliability" },
    { number: "10", suffix: "M+", label: "Assets Protected", description: "Across global enterprises" },
    { number: "24", suffix: "/7", label: "Security Operations", description: "Always-on monitoring" },
    { number: "1", suffix: "min", label: "Alert Response", description: "Lightning-fast detection" }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          startCounters();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const startCounters = () => {
    const targets = [99.9, 10, 24, 1];
    const durations = [2000, 2500, 1500, 1000];

    targets.forEach((target, index) => {
      let start = 0;
      const increment = target / (durations[index] / 50);

      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          start = target;
          clearInterval(timer);
        }
        setCounters(prev => {
          const newCounters = [...prev];
          newCounters[index] = start;
          return newCounters;
        });
      }, 50);
    });
  };

  const formatNumber = (num: number, index: number) => {
    switch(index) {
      case 0: return num.toFixed(1);
      case 1: return Math.floor(num).toString();
      case 2: return Math.floor(num).toString();
      case 3: return Math.floor(num).toString();
      default: return num.toString();
    }
  };

  return (
    <section
      ref={sectionRef}
      className="py-24 bg-slate-950 relative overflow-hidden border-y border-white/10"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:48px_48px]"></div>
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-cyan-500/5 blur-[100px] rounded-full"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Built for teams that need to move fast and stay secure
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            The same platform we run our own infrastructure on.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`text-center group transition-all duration-1000 delay-${index * 200} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            >
              <div className="rounded-xl p-8 bg-white/[0.03] hover:bg-white/[0.06] transition-all duration-300 border border-white/10 hover:border-cyan-500/30">
                <div className="font-mono text-4xl md:text-5xl font-bold text-white mb-2">
                  {isVisible ? (
                    <>
                      {formatNumber(counters[index], index)}
                      <span className="text-cyan-400">{stat.suffix}</span>
                    </>
                  ) : (
                    `0${stat.suffix}`
                  )}
                </div>
                <div className="text-slate-200 font-semibold text-lg mb-1">
                  {stat.label}
                </div>
                <div className="text-slate-500 text-sm">
                  {stat.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
