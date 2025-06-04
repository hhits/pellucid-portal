
const Stats = () => {
  const stats = [
    { number: "99.9%", label: "Uptime Guarantee", description: "Industry-leading reliability" },
    { number: "10M+", label: "Assets Protected", description: "Across global enterprises" },
    { number: "24/7", label: "Security Operations", description: "Always-on monitoring" },
    { number: "< 1min", label: "Alert Response", description: "Lightning-fast detection" }
  ];

  return (
    <section className="py-24 bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:20px_20px]"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Trusted by Security Leaders Worldwide
          </h2>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            Join thousands of organizations protecting their digital infrastructure with InfraWatch
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 border border-white/20">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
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
