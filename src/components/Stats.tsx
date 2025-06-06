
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
      className="py-24 bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden"
    >
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:20px_20px] animate-pulse"></div>
      
      {/* Floating elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-4 h-4 bg-blue-400/30 rounded-full animate-ping"></div>
        <div className="absolute top-32 right-20 w-6 h-6 bg-indigo-400/30 rounded-full animate-ping delay-1000"></div>
        <div className="absolute bottom-20 left-1/3 w-4 h-4 bg-cyan-400/30 rounded-full animate-ping delay-2000"></div>
        <div className="absolute bottom-40 right-1/3 w-5 h-5 bg-purple-400/30 rounded-full animate-ping delay-500"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Trusted by Security Leaders Worldwide
          </h2>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            Join thousands of organizations protecting their digital infrastructure with InfraWatch
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className={`text-center group transition-all duration-1000 delay-${index * 200} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 border border-white/20 hover:scale-105 hover:rotate-1 transform">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-300">
                  {isVisible ? (
                    <>
                      {formatNumber(counters[index], index)}
                      <span className="text-blue-300">{stat.suffix}</span>
                    </>
                  ) : (
                    `0${stat.suffix}`
                  )}
                </div>
                <div className="text-blue-200 font-semibold text-lg mb-1">
                  {stat.label}
                </div>
                <div className="text-blue-300 text-sm">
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
