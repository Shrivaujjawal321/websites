"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { AnimatePresence } from "framer-motion";
import { ArrowRight, Award, Users, Building2 } from "lucide-react";
import { useState } from "react";

export default function Home() {
  return (
    <>
      {/* Hero Section with Background Paths */}
      <section className="pt-20">
        <BackgroundPaths title="Vikram Iyer Design Build">
          <motion.p
            className="font-mulish text-xl md:text-2xl text-primary/80 mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            Timeless architecture rooted in contextual sensitivity
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <Link
              href="/portfolio"
              className="group px-8 py-4 bg-primary text-primary-foreground font-mulish font-semibold rounded-none hover:bg-primary/90 transition-all shadow-[6px_6px_0px_0px_#FDEE00] hover:shadow-[3px_3px_0px_0px_#FDEE00] hover:translate-x-[3px] hover:translate-y-[3px] flex items-center justify-center gap-2"
            >
              View Projects
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 bg-transparent text-primary font-mulish font-semibold rounded-none border-2 border-primary hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center gap-2"
            >
              Get in Touch
            </Link>
          </motion.div>
        </BackgroundPaths>
      </section>

      {/* Services Section with Canvas Reveal */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-prata text-4xl md:text-5xl font-bold mb-4">
              Our Services
            </h2>
            <p className="font-mulish text-lg text-foreground/70 max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ServiceCard
              title="Heritage Conservation"
              description="Expert heritage conservation solutions preserving cultural legacy"
              index={0}
            />
            <ServiceCard
              title="Landscape Architecture"
              description="Innovative landscape design harmonizing nature and built form"
              index={1}
            />
            <ServiceCard
              title="Educational Spaces"
              description="Inspiring learning environments fostering growth and creativity"
              index={2}
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCard number="119+" label="Projects Completed" />
            <StatCard number="21" label="Years Experience" />
            <StatCard number="7" label="Team Members" />
            <StatCard number="100%" label="Client Satisfaction" />
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-prata text-4xl md:text-5xl font-bold mb-4">
              Featured Projects
            </h2>
            <p className="font-mulish text-lg text-foreground/70 max-w-2xl mx-auto">
              Explore our portfolio of award-winning architectural designs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Modern Family Residence",
                category: "Residential",
                location: "Civil Lines",
                image: "/assets/images/project-1.png",
              },
              {
                title: "Corporate Headquarters",
                category: "Commercial",
                location: "Delhi",
                image: "/assets/images/project-2.png",
              },
              {
                title: "Boutique Office",
                category: "Commercial",
                location: "Gurgaon",
                image: "/assets/images/project-3.png",
              },
            ].map((project, index) => (
              <ProjectCard key={index} {...project} index={index} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mt-12"
          >
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-mulish font-semibold rounded-none hover:bg-primary/90 transition-all shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[3px] hover:translate-y-[3px]"
            >
              View All Projects
              <ArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-prata text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="font-mulish text-xl mb-12 max-w-2xl mx-auto opacity-90">
              Let's collaborate to bring your architectural vision to life.
              Contact us today for a free consultation.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground font-mulish font-semibold rounded-none hover:bg-secondary/90 transition-all shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[3px] hover:translate-y-[3px]"
            >
              Schedule Consultation
              <ArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}

function ServiceCard({
  title,
  description,
  index,
}: {
  title: string;
  description: string;
  index: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative border-2 border-foreground h-[400px] overflow-hidden group cursor-pointer"
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0"
          >
            <CanvasRevealEffect
              animationSpeed={3}
              containerClassName="bg-primary"
              colors={[[253, 238, 0]]}
              dotSize={2}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 p-8 h-full flex flex-col justify-center items-center text-center">
        <h3 className="font-prata text-2xl font-bold mb-4 group-hover:text-primary-foreground transition-colors">
          {title}
        </h3>
        <p className="font-mulish text-foreground/70 group-hover:text-primary-foreground/90 transition-colors">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

function StatCard({ number, label }: { number: string; label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center"
    >
      <div className="font-prata text-5xl md:text-6xl font-bold mb-2">
        {number}
      </div>
      <div className="font-mulish text-sm md:text-base opacity-80">
        {label}
      </div>
    </motion.div>
  );
}

function ProjectCard({
  title,
  category,
  location,
  image,
  index,
}: {
  title: string;
  category: string;
  location: string;
  image: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="group relative overflow-hidden border-2 border-foreground hover:border-primary transition-colors"
    >
      <div className="relative h-80 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-6 text-background">
        <h3 className="font-prata text-2xl font-bold mb-2">{title}</h3>
        <p className="font-mulish text-sm">
          {category} • {location}
        </p>
      </div>
    </motion.div>
  );
}
