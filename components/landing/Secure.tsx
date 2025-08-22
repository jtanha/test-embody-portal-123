
import { cn } from "@/lib/utils";
import { Shield, Lock, CheckCircle } from "lucide-react";

export default function Secure({ className }: { className?: string }) {
  const securityFeatures = [
    {
      title: "Compliance",
      detail: "HIPAA, FERPA, GDPR",
      icon: <Shield size={36} className="text-sky" />,
    },
    {
      title: "Data Security",
      detail: "AES-256 encryption",
      icon: <Lock size={36} className="text-sky" />,
    },
    {
      title: "Standards-Ready",
      detail: "Accreditor-aligned reporting (ACCME, ANCC, ACPE)",
      icon: <CheckCircle size={36} className="text-sky" />,
    },
  ];

  return (
    <section
      className={cn(
        "flex flex-col items-center px-4 sm:px-10 py-16 bg-gradient-to-b from-fog/5 to-transparent",
        className
      )}
      aria-labelledby="security-heading"
    >
      <div className="text-center mb-12 max-w-4xl">
        <h2
          id="security-heading"
          className="gradient-abyss-sea bg-gradient-to-t bg-clip-text font-alexandria text-3xl sm:text-4xl font-bold text-transparent mb-6"
        >
          Enterprise-Grade Security & Compliance
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl">
        {securityFeatures.map((feature, index) => (
          <div
            key={index}
            className="group bg-gradient-to-br from-abyss/90 to-abyss/60 backdrop-blur-sm p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center border border-sky/20 hover:border-sky/40 focus-within:ring-2 focus-within:ring-sky/50"
            tabIndex={0}
            role="region"
            aria-label={feature.title}
          >
            <div className="mb-4 group-hover:scale-105 transition-transform duration-300">
              {feature.icon}
            </div>
            <h3 className="text-lg font-semibold text-sky mb-2">
              {feature.title}
            </h3>
            <p className="text-fog/90 text-sm leading-relaxed">
              {feature.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
