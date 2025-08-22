import { cn } from "@/lib/utils";
import { HeartPulse, GraduationCap, Briefcase, Cog, Palette } from "lucide-react";

export default function Programs({ className }: { className?: string }) {
  const programs = [
    {
      name: "Healthcare",
      description: "CME/CNE, patient encounters, nurse training, and device onboarding.",
      gradient: "from-emerald-500/20 to-teal-600/20",
      icon: <HeartPulse size={36} className="text-sky" />,
    },
    {
      name: "Education",
      description: "Classroom management, inclusive teaching, and higher education laboratories.",
      gradient: "from-blue-500/20 to-indigo-600/20",
      icon: <GraduationCap size={36} className="text-sky" />,
    },
    {
      name: "Business",
      description: "Leadership development, organizational strategy, and negotiations.",
      gradient: "from-purple-500/20 to-violet-600/20",
      icon: <Briefcase size={36} className="text-sky" />,
    },
    {
      name: "Engineering",
      description: "Digital twins, troubleshooting workflows, and safety-critical training.",
      gradient: "from-orange-500/20 to-red-600/20",
      icon: <Cog size={36} className="text-sky" />,
    },
    {
      name: "Product Design",
      description: "Rapid prototyping, UX evaluation, and iterative design reviews.",
      gradient: "from-pink-500/20 to-rose-600/20",
      icon: <Palette size={36} className="text-sky" />,
    },
  ];

  return (
    <section
      className={cn(
        "flex flex-col items-center px-4 sm:px-10 py-16 bg-gradient-to-b from-fog/5 to-transparent",
        className
      )}
      aria-labelledby="programs-heading"
    >
      <div className="text-center mb-12 max-w-3xl">
        <h2
          id="programs-heading"
          className="gradient-abyss-sea bg-gradient-to-t bg-clip-text font-alexandria text-3xl sm:text-4xl font-bold text-transparent mb-4"
        >
          Our Programs
        </h2>
        <p className="text-abyss text-base sm:text-lg leading-relaxed">
          Comprehensive solutions across multiple industries and use cases
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
        {programs.map((program, index) => (
          <div
            key={index}
            className={cn(
              "group relative bg-gradient-to-br",
              program.gradient,
              "backdrop-blur-sm p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-sky/10 hover:border-sky/30 focus-within:ring-2 focus-within:ring-sky/50"
            )}
            tabIndex={0}
            role="region"
            aria-label={program.name}
          >
            <div className="absolute inset-0 bg-abyss/80 backdrop-blur-sm rounded-2xl"></div>
            <div className="relative z-10">
              <div className="mb-4 group-hover:scale-105 transition-transform duration-300">
                {program.icon}
              </div>
              <h3 className="text-lg font-semibold text-sky mb-2 group-hover:text-sky/80 transition-colors">
                {program.name}
              </h3>
              <p className="text-fog/90 text-sm leading-relaxed">
                {program.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}