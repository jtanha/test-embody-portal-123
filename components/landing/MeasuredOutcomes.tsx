import { cn } from "@/lib/utils";
import Button from "@/components/Button";
import { Rocket, Target, Globe, Siren } from "lucide-react";

export default function MeasuredOutcomes({ className }: { className?: string }) {
  const outcomes = [
    { metric: "40%", description: "Faster device onboarding", icon: <Rocket size={36} className="text-sky" /> },
    { metric: "+32%", description: "Accuracy improvement in remote monitoring", icon: <Target size={36} className="text-sky" /> },
    { metric: "Global", description: "Equity of access for diverse learners", icon: <Globe size={36} className="text-sky" /> },
    { metric: "+28%", description: "Improvement in emergency preparedness", icon: <Siren size={36} className="text-sky" /> },
  ];

  return (
    <section
      className={cn(
        "flex flex-col items-center px-4 sm:px-10 py-16 bg-gradient-to-b from-fog/5 to-transparent",
        className
      )}
      aria-labelledby="outcomes-heading"
    >
      <div className="text-center mb-12 max-w-3xl">
        <h2
          id="outcomes-heading"
          className="gradient-abyss-sea bg-gradient-to-t bg-clip-text font-alexandria text-3xl sm:text-4xl font-bold text-transparent mb-4"
        >
          Measured Outcomes
        </h2>
        <p className="text-abyss text-base sm:text-lg leading-relaxed">
          Proven results that demonstrate the effectiveness of our immersive learning platform
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mb-10">
        {outcomes.map((outcome, index) => (
          <div
            key={index}
            className="group bg-gradient-to-br from-abyss/90 to-abyss/60 backdrop-blur-sm p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center border border-sky/20 hover:border-sky/40 focus-within:ring-2 focus-within:ring-sky/50"
            tabIndex={0}
            role="region"
            aria-label={outcome.description}
          >
            <div className="mb-4 group-hover:scale-105 transition-transform duration-300">
              {outcome.icon}
            </div>
            <h3 className="text-2xl font-semibold text-sky mb-2 group-hover:text-sky/80 transition-colors">
              {outcome.metric}
            </h3>
            <p className="text-fog/90 text-sm leading-relaxed">
              {outcome.description}
            </p>
          </div>
        ))}
      </div>

      <div>
        <a href="/partner" className="group inline-block">
          <Button className="gradient-abyss-sea h-12 px-6 text-base font-semibold hover:scale-105 transition-transform duration-300 shadow-md hover:shadow-lg focus:ring-2 focus:ring-sky/50">
            <span className="mr-2">Partner With Us</span>
            <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </Button>
        </a>
      </div>
    </section>
  );
}
