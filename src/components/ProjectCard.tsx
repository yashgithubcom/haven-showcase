import { Link } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      viewport={{ once: true }}
      className="group"
    >
      <Link to={`/project/${project.id}`} className="block">
        <div className="relative rounded-2xl overflow-hidden bg-card shadow-lg hover:shadow-2xl transition-shadow duration-500">
          {/* Image */}
          <div className="image-hover aspect-[4/3]">
            <img
              src={project.image}
              alt={project.name}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
          </div>

          {/* Status Badge */}
          <div className="absolute top-4 left-4">
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase ${
                project.status === "Completed"
                  ? "bg-green-500/90 text-primary-foreground"
                  : project.status === "Ongoing"
                  ? "bg-gold/90 text-foreground"
                  : "bg-primary/90 text-primary-foreground"
              }`}
            >
              {project.status}
            </span>
          </div>

          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <h3 className="text-2xl font-display font-bold text-primary-foreground mb-1">
              {project.name}
            </h3>
            <div className="flex items-center gap-1.5 text-primary-foreground/80 mb-3">
              <MapPin className="w-4 h-4 text-gold" />
              <span className="text-sm">{project.location}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-primary-foreground/70">
                {project.flatTypes.join(" • ")}
              </span>
              <span className="inline-flex items-center gap-1 text-gold text-sm font-medium group-hover:gap-2 transition-all duration-300">
                View Project
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProjectCard;
