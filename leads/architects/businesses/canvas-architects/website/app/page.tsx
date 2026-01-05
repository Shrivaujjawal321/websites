"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { AnimatedGrid } from "@/components/ui/animated-grid";
import { ArrowRight, CheckCircle } from "lucide-react";

const ServiceCard = ({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
}) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="border border-forest-200 group/canvas-card flex items-center justify-center max-w-sm w-full mx-auto p-8 relative h-[25rem] rounded-lg overflow-hidden"
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full w-full absolute inset-0"
          >
            <CanvasRevealEffect
              animationSpeed={3}
              containerClassName="bg-forest-600"
              colors={[[61, 139, 100], [45, 111, 79]]}
              dotSize={2}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20">
        <div className="text-center group-hover/canvas-card:-translate-y-4 group-hover/canvas-card:opacity-0 transition duration-200 w-full mx-auto flex flex-col items-center justify-center">
          <div className="text-forest-600 mb-4">{icon}</div>
          <h3 className="font-serif text-xl font-bold text-forest-900">{title}</h3>
        </div>
        <p className="text-forest-100 text-center opacity-0 group-hover/canvas-card:opacity-100 relative z-10 mt-4 font-sans group-hover/canvas-card:-translate-y-2 transition duration-200">
          {description}
        </p>
      </div>
    </div>
  );
};

export default function HomePage() {
  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-forest-950">
        <AnimatedGrid className="opacity-20" />

        <div className="absolute inset-0 w-full h-full bg-forest-950 z-10 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />

        <div className="relative z-20 container-custom text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-5xl md:text-7xl font-bold mb-6 text-white"
          >
            Canvas Architects
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-xl md:text-2xl mb-8 text-forest-100"
          >
            Designing Spaces That Inspire
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 bg-forest-600 text-white px-8 py-3 rounded-lg font-sans font-semibold hover:bg-forest-700 transition-colors"
            >
              View Portfolio
              <ArrowRight size={20} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-forest-900 px-8 py-3 rounded-lg font-sans font-semibold hover:bg-forest-50 transition-colors"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-serif text-4xl font-bold mb-6 text-forest-900">
                About Canvas Architects
              </h2>
              <p className="font-sans text-lg text-forest-700 mb-6 leading-relaxed">
                With 11 years of architectural excellence in Dwarka, we transform visions into iconic structures.
                Specializing in Sustainable Architecture, Landscape Architecture, and Healthcare Architecture,
                we create spaces that inspire, function flawlessly, and stand the test of time.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-forest-600 font-sans font-semibold hover:text-forest-700 transition-colors"
              >
                Learn More
                <ArrowRight size={20} />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[400px] rounded-lg overflow-hidden"
            >
              <Image
                src="/images/about-hero.png"
                alt="About Canvas Architects"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-forest-50">
        <div className="container-custom">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl font-bold text-center mb-12 text-forest-900"
          >
            Featured Projects
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              { title: "Modern Residence", category: "Residential • Dwarka", image: "project-1.png" },
              { title: "Corporate Office", category: "Commercial • Delhi", image: "project-2.png" },
              { title: "Luxury Villa", category: "Residential • Gurgaon", image: "project-3.png" },
            ].map((project, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative h-64 mb-4 rounded-lg overflow-hidden">
                  <Image
                    src={`/images/${project.image}`}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-serif text-xl font-bold mb-2 text-forest-900">
                  {project.title}
                </h3>
                <p className="font-sans text-forest-600">{project.category}</p>
              </motion.article>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 bg-forest-600 text-white px-8 py-3 rounded-lg font-sans font-semibold hover:bg-forest-700 transition-colors"
            >
              View All Projects
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl font-bold text-center mb-12 text-forest-900"
          >
            Our Services
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <ServiceCard
              title="Sustainable Architecture"
              description="Professional sustainable architecture services delivered with expertise and innovation."
              icon={<CheckCircle size={48} />}
            />
            <ServiceCard
              title="Landscape Architecture"
              description="Professional landscape architecture services with attention to detail."
              icon={<CheckCircle size={48} />}
            />
            <ServiceCard
              title="Healthcare Architecture"
              description="Professional healthcare architecture services for modern facilities."
              icon={<CheckCircle size={48} />}
            />
            <ServiceCard
              title="Residential Design"
              description="Professional residential design services for exceptional living spaces."
              icon={<CheckCircle size={48} />}
            />
          </div>

          <div className="text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-forest-600 text-white px-8 py-3 rounded-lg font-sans font-semibold hover:bg-forest-700 transition-colors"
            >
              All Services
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-forest-900 text-white">
        <div className="container-custom text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl font-bold mb-6"
          >
            Ready to Start Your Project?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-sans text-xl mb-8 text-forest-100"
          >
            Let&apos;s discuss your vision and bring it to life with exceptional architecture.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-forest-900 px-8 py-3 rounded-lg font-sans font-semibold hover:bg-forest-50 transition-colors"
            >
              Get in Touch
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
