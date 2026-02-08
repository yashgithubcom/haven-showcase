import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  MapPin,
  Building2,
  Layers,
  Calendar,
  Home,
  Ruler,
  Download,
  Lock,
  Check,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PhotoGallery from "@/components/PhotoGallery";
import PanoramaViewer from "@/components/PanoramaViewer";
import FacilitiesList from "@/components/FacilitiesList";
import PricingModal from "@/components/PricingModal";
import { projects } from "@/data/projects";

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);
  const [pricingModal, setPricingModal] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-4xl font-display font-bold text-foreground mb-4">
            Project Not Found
          </h1>
          <Link to="/" className="text-primary hover:underline">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-foreground/10" />
        <div className="absolute inset-0 flex items-end section-padding pb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground text-sm mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Projects
            </Link>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 bg-gold/10 mb-4">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              <span className="text-sm font-medium text-gold-light tracking-wide">
                {project.status}
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-primary-foreground mb-2">
              {project.name}
            </h1>
            <p className="text-xl font-display italic text-gold-light mb-3">
              {project.tagline}
            </p>
            <div className="flex items-center gap-2 text-primary-foreground/80">
              <MapPin className="w-5 h-5 text-gold" />
              <span className="text-lg">{project.location}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="section-padding -mt-16 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Building2, label: "Floors", value: `${project.floors} Storeys` },
              { icon: Layers, label: "Total Units", value: `${project.totalUnits} Units` },
              { icon: Calendar, label: "Possession", value: project.possession },
              { icon: Ruler, label: "Carpet Area", value: project.carpetArea },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="glass-card rounded-xl p-5 text-center"
              >
                <stat.icon className="w-6 h-6 text-gold mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="font-semibold text-foreground mt-1">{stat.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="section-padding py-16">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase">
                Overview
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-2 mb-6">
                About This Project
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                {project.description}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="flex items-center gap-3 text-foreground"
                  >
                    <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3.5 h-3.5 text-gold-dark" />
                    </div>
                    <span className="text-sm">{highlight}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-4"
            >
              <div className="image-hover rounded-2xl overflow-hidden">
                <img
                  src={project.gallery[0]?.images[0]?.src || project.image}
                  alt="Project View"
                  className="w-full h-48 object-cover"
                />
              </div>
              <div className="image-hover rounded-2xl overflow-hidden">
                <img
                  src={project.gallery[1]?.images[0]?.src || project.image}
                  alt="Interior View"
                  className="w-full h-48 object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 360° View */}
      <section className="section-padding py-16 bg-secondary">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase">
              Immersive Experience
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-2 mb-8">
              360° Site View
            </h2>
            <PanoramaViewer flatTypes={project.flatTypes} />
          </motion.div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="section-padding py-16">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase">
              Visual Tour
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-2 mb-8">
              Photo Gallery
            </h2>
            <PhotoGallery gallery={project.gallery} />
          </motion.div>
        </div>
      </section>

      {/* Facilities */}
      <section className="section-padding py-16 bg-secondary">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase">
              Connectivity
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-2 mb-8">
              Nearby Facilities
            </h2>
            <FacilitiesList
              facilities={project.facilities}
              projectName={project.name}
            />
          </motion.div>
        </div>
      </section>

      {/* Pricing CTA / Unlocked Content */}
      <section className="section-padding py-16">
        <div className="max-w-5xl mx-auto">
          {!isUnlocked ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="navy-gradient rounded-3xl p-10 md:p-16 text-center"
            >
              <Lock className="w-12 h-12 text-gold mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-4">
                Know More About Pricing
              </h2>
              <p className="text-primary-foreground/70 text-lg mb-8 max-w-xl mx-auto">
                Get detailed pricing, specifications, and download the project brochure.
              </p>
              <button
                onClick={() => setPricingModal(true)}
                className="gold-gradient text-foreground px-10 py-4 rounded-lg font-semibold text-lg hover:scale-105 transition-transform duration-300 shadow-xl"
              >
                Unlock Pricing Details
              </button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase">
                Exclusive Access
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-2 mb-8">
                Pricing & Specifications
              </h2>

              {/* Pricing Table */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div className="bg-card rounded-2xl border border-border p-6">
                  <h3 className="text-xl font-display font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Home className="w-5 h-5 text-gold" />
                    Flat Types & Pricing
                  </h3>
                  <div className="space-y-4">
                    {project.flatTypes.map((type) => (
                      <div
                        key={type}
                        className="flex items-center justify-between p-4 bg-secondary rounded-xl"
                      >
                        <div>
                          <p className="font-semibold text-foreground">{type}</p>
                          <p className="text-sm text-muted-foreground">
                            {project.carpetArea}
                          </p>
                        </div>
                        <p className="font-display font-bold text-primary text-lg">
                          {project.priceRange}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-card rounded-2xl border border-border p-6">
                  <h3 className="text-xl font-display font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Ruler className="w-5 h-5 text-gold" />
                    Materials & Specifications
                  </h3>
                  <div className="space-y-3">
                    {project.specs.map((spec) => (
                      <div key={spec.label} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-gold mt-2 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-foreground">{spec.label}</p>
                          <p className="text-sm text-muted-foreground">{spec.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Download Brochure */}
              <div className="flex justify-center">
                <button className="inline-flex items-center gap-3 gold-gradient text-foreground px-8 py-4 rounded-lg font-semibold hover:scale-105 transition-transform duration-300 shadow-xl">
                  <Download className="w-5 h-5" />
                  Download Project Brochure
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      <PricingModal
        isOpen={pricingModal}
        onClose={() => setPricingModal(false)}
        onSuccess={() => {
          setPricingModal(false);
          setIsUnlocked(true);
        }}
        projectName={project.name}
      />

      <Footer />
    </div>
  );
};

export default ProjectDetail;
