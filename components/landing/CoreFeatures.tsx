
import { cn } from "@/lib/utils";
import Button from "@/components/Button";
import { Stethoscope, MonitorSmartphone, Rocket, BarChart, Brain, Wrench, TrendingUp } from "lucide-react";

export default function CoreFeatures({ className }: { className?: string }) {
  const features = [
    {
      title: "Clinician-Built",
      description: "Developed with physicians, nurses, educators, and XR experts for clinical and pedagogical rigor.",
      icon: <Stethoscope size={36} className="text-sky" />,
    },
    {
      title: "Any Device",
      description: "Accessible on VR headsets, desktops, tablets, and mobile platforms for equitable access.",
      icon: <MonitorSmartphone size={36} className="text-sky" />,
    },
    {
      title: "Fast Launch",
      description: "Deploy programs in days using validated, research-informed templates.",
      icon: <Rocket size={36} className="text-sky" />,
    },
    {
      title: "LMS + XR Reporting",
      description: "SCORM/xAPI compatibility, API, SSO, and real-time analytics for accreditor-ready documentation.",
      icon: <BarChart size={36} className="text-sky" />,
    },
    {
      title: "AI Mentors",
      description: "Adaptive guidance with embedded assessments and just-in-time feedback.",
      icon: <Brain size={36} className="text-sky" />,
    },
    {
      title: "No-Code Builder",
      description: "Intuitive drag-and-drop scenario creation for easy program design.",
      icon: <Wrench size={36} className="text-sky" />,
    },
    {
      title: "Performance Tracking",
      description: "Multi-level analytics for learner, cohort, and organizational outcomes.",
      icon: <TrendingUp size={36} className="text-sky" />,
    },
  ];

  return (
    <section
      className={cn(
        "flex flex-col items-center px-4 sm:px-10 py-16 bg-gradient-to-b from-fog/5 to-transparent",
        className
      )}
      aria-labelledby="core-features-heading"
    >
      <div className="text-center mb-12 max-w-3xl">
        <h2
          id="core-features-heading"
          className="gradient-abyss-sea bg-gradient-to-t bg-clip-text font-alexandria text-3xl sm:text-4xl font-bold text-transparent mb-4"
        >
          Core Features
        </h2>
        <p className="text-abyss text-base sm:text-lg leading-relaxed">
          Powerful tools and capabilities designed to transform your educational experience
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl">
        {features.map((feature, index) => (
          <div
            key={index}
            className="group bg-gradient-to-br from-abyss/90 to-abyss/60 backdrop-blur-sm p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-sky/20 hover:border-sky/40 focus-within:ring-2 focus-within:ring-sky/50"
            tabIndex={0}
            role="region"
            aria-label={feature.title}
          >
            <div className="mb-4 group-hover:scale-105 transition-transform duration-300">
              {feature.icon}
            </div>
            <h3 className="text-lg font-semibold text-sky mb-2 group-hover:text-sky/80 transition-colors">
              {feature.title}
            </h3>
            <p className="text-fog/90 text-sm leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <a href="/features" className="group inline-block">
          <Button className="gradient-abyss-sea h-12 px-6 text-base font-semibold hover:scale-105 transition-transform duration-300 shadow-md hover:shadow-lg focus:ring-2 focus:ring-sky/50">
            <span className="mr-2">View Features (Videos)</span>
            <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </Button>
        </a>
      </div>
    </section>
  );
}
