import { motion } from "framer-motion";
import { Building2, Award, Users, TrendingUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import HeroCarousel from "@/components/HeroCarousel";
import ProjectCard from "@/components/ProjectCard";
import Footer from "@/components/Footer";
import { projects } from "@/data/projects";

const stats = [
  { icon: Building2, value: "50+", label: "Projects Delivered" },
  { icon: Award, value: "28", label: "Years of Excellence" },
  { icon: Users, value: "10,000+", label: "Happy Families" },
  { icon: TrendingUp, value: "₹5000 Cr", label: "Assets Delivered" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Carousel */}
      <HeroCarousel />

      {/* Stats Section */}
      <section className="section-padding py-16 bg-secondary">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="w-7 h-7 text-primary" />
                </div>
                <p className="text-3xl font-display font-bold text-foreground">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section-padding py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase">
              Our Portfolio
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-3 mb-4">
              Featured Projects
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Discover our collection of thoughtfully designed residential communities that redefine modern living.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding py-20 bg-cream">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase">
                About Us
              </span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-3 mb-6">
                Building Trust,<br />
                <span className="text-gold-gradient">Crafting Homes</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                For nearly three decades, Prestige Builders has been at the forefront of redefining residential living in India. We believe that a home is more than just four walls — it's a sanctuary, a statement, and a legacy.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our commitment to quality construction, innovative design, and customer satisfaction has earned us the trust of over 10,000 families. Every project we undertake reflects our passion for excellence and our dedication to creating spaces where memories are made.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="image-hover rounded-2xl overflow-hidden aspect-[3/4]">
                <img
                  src={projects[0].image}
                  alt="Prestige Project"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="image-hover rounded-2xl overflow-hidden aspect-[3/4] mt-8">
                <img
                  src={projects[1].image}
                  alt="Prestige Project"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact" className="section-padding py-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="navy-gradient rounded-3xl p-10 md:p-16 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-4">
              Ready to Find Your Dream Home?
            </h2>
            <p className="text-primary-foreground/70 text-lg mb-8 max-w-xl mx-auto">
              Schedule a site visit today and experience the Prestige difference firsthand.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="tel:+919876543210"
                className="gold-gradient text-foreground px-8 py-4 rounded-lg font-semibold hover:scale-105 transition-transform duration-300 shadow-xl"
              >
                Schedule a Visit
              </a>
              <a
                href="mailto:info@prestigebuilders.com"
                className="border border-primary-foreground/30 text-primary-foreground px-8 py-4 rounded-lg font-medium hover:bg-primary-foreground/10 transition-colors duration-300"
              >
                Send an Enquiry
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
