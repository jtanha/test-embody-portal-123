
import { cn } from "@/lib/utils";
import { HeartPulse, GraduationCap } from "lucide-react";

export default function Library({ className }: { className?: string }) {
  return (
    <section
      className={cn(
        "flex flex-col items-center px-4 sm:px-10 py-16",
        className
      )}
      aria-labelledby="library-heading"
    >
      <div className="text-center mb-12 max-w-4xl">
        <h2
          id="library-heading"
          className="gradient-abyss-sea bg-gradient-to-t bg-clip-text font-alexandria text-3xl sm:text-4xl font-bold text-transparent mb-6"
        >
          Expanding Access to Immersive Learning
        </h2>
        <p className="text-abyss text-base sm:text-lg leading-relaxed">
          Our open-access XR library extends experiential training opportunities beyond traditional institutions, 
          democratizing access to advanced simulation-based education.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl">
        <div
          className="group bg-gradient-to-br from-abyss/90 to-abyss/60 backdrop-blur-sm p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-sky/20 focus-within:ring-2 focus-within:ring-sky/50"
          tabIndex={0}
          role="region"
          aria-label="Healthcare Library"
        >
          <div className="mb-6 group-hover:scale-105 transition-transform duration-300">
            <HeartPulse size={48} className="text-sky" />
          </div>
          <h3 className="text-xl font-semibold text-sky mb-4">Healthcare</h3>
          <p className="text-fog/90 text-sm leading-relaxed">
            CME, clinical skills, nurse education, device onboarding, and remote monitoring modules.
          </p>
        </div>

        <div
          className="group bg-gradient-to-br from-abyss/90 to-abyss/60 backdrop-blur-sm p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-sky/20 focus-within:ring-2 focus-within:ring-sky/50"
          tabIndex={0}
          role="region"
          aria-label="Higher Education Library"
        >
          <div className="mb-6 group-hover:scale-105 transition-transform duration-300">
            <GraduationCap size={48} className="text-sky" />
          </div>
          <h3 className="text-xl font-semibold text-sky mb-4">Higher Education</h3>
          <p className="text-fog/90 text-sm leading-relaxed">
            MBA courses, engineering prototypes, and collaborative design critiques.
          </p>
        </div>
      </div>
    </section>
  );
}
