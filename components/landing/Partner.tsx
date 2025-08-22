
import { cn } from "@/lib/utils";
import Button from "@/components/Button";

export default function Partner({ className }: { className?: string }) {
  return (
    <section
      className={cn(
        "flex flex-col items-center px-4 sm:px-10 py-16 text-center",
        className
      )}
      aria-labelledby="partner-heading"
    >
      <div className="max-w-4xl">
        <h2
          id="partner-heading"
          className="gradient-abyss-sea bg-gradient-to-t bg-clip-text font-alexandria text-3xl sm:text-4xl font-bold text-transparent mb-6"
        >
          Partner With Us
        </h2>
        <p className="text-abyss text-base sm:text-lg leading-relaxed mb-8">
          We co-design, launch, and rigorously measure immersive programs across global healthcare, 
          academic, and workforce settings. Join leading organizations already transforming their 
          educational outcomes.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="/demo" className="group inline-block">
            <Button className="gradient-abyss-sea h-12 px-6 text-base font-semibold hover:scale-105 transition-transform duration-300 shadow-md hover:shadow-lg focus:ring-2 focus:ring-sky/50">
              <span className="mr-2">Schedule Demo</span>
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </Button>
          </a>
          <a href="/contact" className="group inline-block">
            <Button className="bg-transparent border-2 border-sky text-sky hover:bg-sky hover:text-white h-12 px-6 text-base font-semibold transition-all duration-300 focus:ring-2 focus:ring-sky/50">
              Contact Us
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}