"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Vortex } from "@/components/ui/vortex";
import { ArrowRight, Building2, Users, Award, Sparkles } from "lucide-react";

const services = [
  {
    title: "Sustainable Architecture",
    description: "Eco-conscious designs that harmonize with nature while meeting modern needs",
    icon: Building2,
  },
  {
    title: "Interior Architecture",
    description: "Thoughtful spatial design creating functional and beautiful living environments",
    icon: Sparkles,
  },
  {
    title: "Urban Planning",
    description: "Comprehensive planning solutions for sustainable urban development",
    icon: Users,
  },
];

const stats = [
  { value: "116+", label: "Projects Completed" },
  { value: "23", label: "Years Experience" },
  { value: "3", label: "Team Members" },
  { value: "100%", label: "Client Satisfaction" },
];

const projects = [
  {
    title: "Modern Family Residence",
    category: "Residential",
    image: "/images/project-1.png",
  },
  {
    title: "Corporate Headquarters",
    category: "Commercial",
    image: "/images/project-2.png",
  },
  {
    title: "Boutique Office",
    category: "Commercial",
    image: "/images/project-3.png",
  },
];

export default function Home() {
  return (
    <main>
      <section className="relative h-screen w-full overflow-hidden">
        <Vortex
          backgroundColor="hsl(var(--background))"
          rangeY={800}
          particleCount={500}
          baseHue={84}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-primary font-medium text-sm md:text-base mb-4 tracking-wider uppercase"
            >
              Preet Vihar, Delhi NCR
            </motion.p>

            <h1 className="text-4xl md:text-7xl font-display font-bold mb-6 leading-tight">
              Anita Menon
              <br />
              <span className="text-primary">Design Workshop</span>
            </h1>

            <p className="text-lg md:text-xl text-foreground/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              Sustainable design that respects environment and culture.
              23 years of architectural excellence.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/portfolio"
                className="px-8 py-4 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-all flex items-center gap-2 group"
              >
                View Our Work
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 border-2 border-primary text-foreground rounded-md font-medium hover:bg-primary hover:text-primary-foreground transition-all"
              >
                Start a Project
              </Link>
            </div>
          </motion.div>
        </Vortex>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              Our Services
            </h2>
            <p className="text-foreground/70 max-w-2xl mx-auto text-lg">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group p-8 border border-border rounded-lg hover:border-primary transition-all hover:shadow-lg"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all">
                  <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground" />
                </div>
                <h3 className="text-xl font-display font-semibold mb-3">
                  {service.title}
                </h3>
                <p className="text-foreground/70 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
            >
              Explore All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-6xl font-display font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-secondary-foreground/70 uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              Featured Projects
            </h2>
            <p className="text-foreground/70 max-w-2xl mx-auto text-lg">
              Explore our portfolio of thoughtfully designed spaces
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-lg aspect-[4/5] bg-muted"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <p className="text-sm text-primary mb-2">{project.category}</p>
                    <h3 className="text-xl font-display font-semibold">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-all"
            >
              View All Projects <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-10">
              Let's collaborate to bring your architectural vision to life
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground rounded-md font-medium hover:bg-secondary/90 transition-all"
            >
              Get in Touch <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
