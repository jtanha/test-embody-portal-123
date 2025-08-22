
import { cn } from "@/lib/utils";
import Button from "@/components/Button";
import { HeartPulse, GraduationCap, Cog } from "lucide-react";

export default function Impact({ className }: { className?: string }) {
  const impacts = [
    {
      metric: "+29% skill gains, +25% diagnostic accuracy",
      description: "Nursing and medical schools",
      icon: <HeartPulse size={36} className="text-sky" />,
      color: "from-emerald-500/20 to-teal-600/20",
    },
    {
      metric: "35% faster competency attainment, +42% performance scores",
      description: "Hospitals",
      icon: <HeartPulse size={36} className="text-sky" />,
      color: "from-blue-500/20 to-indigo-600/20",
    },
    {
      metric: "+42% post-test improvement, 95% learner satisfaction",
      description: "CME/CE providers",
      icon: <GraduationCap size={36} className="text-sky" />,
      color: "from-purple-500/20 to-violet-600/20",
    },
    {
      metric: "60% reduced onboarding time, 40% fewer support requests",
      description: "Device training",
      icon: <Cog size={36} className="text-sky" />,
      color: "from-orange-500/20 to-red-600/20",
    },
  ];

  return (
    <section
      className={cn(
        "flex flex-col items-center px-4 sm:px-10 py-16",
        className
      )}
      aria-labelledby="impact-heading"
    >
      <div className="text-center mb-12 max-w-3xl">
        <h2
          id="impact-heading"
          className="gradient-abyss-sea bg-gradient-to-t bg-clip-text font-alexandria text-3xl sm:text-4xl font-bold text-transparent mb-4"
        >
          Our Impact
        </h2>
        <p className="text-abyss text-base sm:text-lg leading-relaxed">
          Real-world results from organizations using the EmbodyXR platform
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mb-10">
        {impacts.map((impact, index) => (
          <div
            key={index}
            className={cn(
              "group relative bg-gradient-to-br",
              impact.color,
              "backdrop-blur-sm p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-sky/10 hover:border-sky/30 focus-within:ring-2 focus-within:ring-sky/50"
            )}
            tabIndex={0}
            role="region"
            aria-label={impact.description}
          >
            <div className="absolute inset-0 bg-abyss/80 backdrop-blur-sm rounded-2xl"></div>
            <div className="relative z-10">
              <div className="mb-4 group-hover:scale-105 transition-transform duration-300">
                {impact.icon}
              </div>
              <h3 className="text-base font-semibold text-sky mb-2 leading-tight">
                {impact.metric}
              </h3>
              <p className="text-fog/90 text-sm font-medium">
                {impact.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div>
        <a href="/demo" className="group inline-block">
          <Button className="gradient-abyss-sea h-12 px-6 text-base font-semibold hover:scale-105 transition-transform duration-300 shadow-md hover:shadow-lg focus:ring-2 focus:ring-sky/50">
            <span className="mr-2">Schedule Demo</span>
            <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </Button>
        </a>
      </div>
    </section>
  );
}
