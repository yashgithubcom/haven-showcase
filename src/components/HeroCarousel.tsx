import { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { projects } from "@/data/projects";

const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startAutoPlay = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % projects.length);
    }, 5000);
  };

  useEffect(() => {
    if (isAutoPlaying) startAutoPlay();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isAutoPlaying]);

  const goTo = (index: number) => {
    setCurrent(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const prev = () => goTo((current - 1 + projects.length) % projects.length);
  const next = () => goTo((current + 1) % projects.length);

  const project = projects[current];

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Images */}
      {projects.map((p, i) => (
        <div
          key={p.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={p.image}
            alt={p.name}
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-foreground/20" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 h-full flex items-center section-padding">
        <div className="max-w-2xl">
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 bg-gold/10 mb-6">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              <span className="text-sm font-medium text-gold-light tracking-wide">
                {project.status}
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-display font-bold text-primary-foreground mb-4 leading-tight">
              {project.name}
            </h1>

            <p className="text-xl md:text-2xl font-display italic text-gold-light mb-4">
              {project.tagline}
            </p>

            <div className="flex items-center gap-2 text-primary-foreground/80 mb-8">
              <MapPin className="w-5 h-5 text-gold" />
              <span className="text-lg">{project.location}</span>
            </div>

            <div className="flex items-center gap-4">
              <Link
                to={`/project/${project.id}`}
                className="inline-flex items-center gap-3 gold-gradient text-foreground px-8 py-4 rounded-lg font-semibold text-base hover:scale-105 transition-transform duration-300 shadow-xl"
              >
                View Project
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="tel:+919876543210"
                className="inline-flex items-center gap-2 border border-primary-foreground/30 text-primary-foreground px-8 py-4 rounded-lg font-medium text-base hover:bg-primary-foreground/10 transition-colors duration-300"
              >
                Enquire Now
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute bottom-1/2 translate-y-1/2 left-4 z-20">
        <button
          onClick={prev}
          className="p-3 rounded-full bg-background/20 backdrop-blur-sm text-primary-foreground hover:bg-background/40 transition-colors"
          aria-label="Previous project"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      </div>
      <div className="absolute bottom-1/2 translate-y-1/2 right-4 z-20">
        <button
          onClick={next}
          className="p-3 rounded-full bg-background/20 backdrop-blur-sm text-primary-foreground hover:bg-background/40 transition-colors"
          aria-label="Next project"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
        {projects.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`transition-all duration-500 rounded-full ${
              i === current
                ? "w-12 h-3 bg-gold"
                : "w-3 h-3 bg-primary-foreground/40 hover:bg-primary-foreground/60"
            }`}
            aria-label={`Go to project ${i + 1}`}
          />
        ))}
      </div>

      {/* Project Counter */}
      <div className="absolute bottom-8 right-8 z-20 text-primary-foreground/60 font-display text-lg">
        <span className="text-gold font-bold text-2xl">{String(current + 1).padStart(2, "0")}</span>
        <span className="mx-2">/</span>
        <span>{String(projects.length).padStart(2, "0")}</span>
      </div>
    </section>
  );
};

export default HeroCarousel;
