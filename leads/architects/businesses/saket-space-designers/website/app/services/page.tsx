"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { TreePine, Leaf, Building2, GraduationCap } from "lucide-react";

const services = [
  {
    title: "Landscape Architecture",
    icon: TreePine,
    description: "Professional landscape architecture services delivered with expertise, innovation, and attention to detail that defines Saket Space Designers.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Sustainable landscape solutions",
    ],
    colors: [[227, 38, 54], [240, 107, 118]],
  },
  {
    title: "Sustainable Architecture",
    icon: Leaf,
    description: "Professional sustainable architecture services delivered with expertise, innovation, and attention to detail that defines Saket Space Designers.",
    features: [
      "Energy-efficient design solutions",
      "Green building certifications",
      "Renewable energy integration",
      "Environmental impact assessment",
    ],
    colors: [[163, 28, 38], [227, 38, 54]],
  },
  {
    title: "Commercial Spaces",
    icon: Building2,
    description: "Professional commercial spaces services delivered with expertise, innovation, and attention to detail that defines Saket Space Designers.",
    features: [
      "Office and retail design",
      "Space optimization strategies",
      "Brand-aligned aesthetics",
      "Functional workspace planning",
    ],
    colors: [[227, 38, 54], [163, 28, 38]],
  },
  {
    title: "Educational Spaces",
    icon: GraduationCap,
    description: "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Saket Space Designers.",
    features: [
      "Learning environment design",
      "Safety-focused planning",
      "Flexible classroom layouts",
      "Campus master planning",
    ],
    colors: [[240, 107, 118], [227, 38, 54]],
  },
];

const Card = ({
  title,
  icon: Icon,
  children,
  description,
  features,
}: {
  title: string;
  icon: any;
  children?: React.ReactNode;
  description: string;
  features: string[];
}) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="border border-primary/20 group/canvas-card flex items-center justify-center hover:border-primary/40 max-w-sm w-full mx-auto p-4 relative h-[30rem] rounded-lg transition-all duration-300"
    >
      <Icon className="absolute h-10 w-10 -top-3 -left-3 text-primary z-10" />
      <Icon className="absolute h-10 w-10 -bottom-3 -left-3 text-primary z-10" />
      <Icon className="absolute h-10 w-10 -top-3 -right-3 text-primary z-10" />
      <Icon className="absolute h-10 w-10 -bottom-3 -right-3 text-primary z-10" />

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full w-full absolute inset-0"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20 text-center">
        <div className="text-center group-hover/canvas-card:-translate-y-4 group-hover/canvas-card:opacity-0 transition duration-200 w-full mx-auto flex items-center justify-center">
          <Icon className="h-20 w-20 text-primary" />
        </div>
        <h2 className="text-foreground text-xl opacity-0 group-hover/canvas-card:opacity-100 relative z-10 mt-4 font-bold group-hover/canvas-card:text-white group-hover/canvas-card:-translate-y-2 transition duration-200 text-center">
          {title}
        </h2>
        <p className="text-sm opacity-0 group-hover/canvas-card:opacity-100 relative z-10 mt-4 group-hover/canvas-card:text-white/90 text-center transition duration-200 px-4">
          {description}
        </p>
      </div>
    </div>
  );
};

export default function Services() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-b from-background via-primary/5 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6">
              Our <span className="text-primary">Services</span>
            </h1>
            <p className="text-xl text-foreground/70 leading-relaxed">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Cards with Canvas Reveal */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card
                  title={service.title}
                  icon={service.icon}
                  description={service.description}
                  features={service.features}
                >
                  <CanvasRevealEffect
                    animationSpeed={3}
                    containerClassName="bg-black"
                    colors={service.colors}
                    dotSize={2}
                  />
                  <div className="absolute inset-0 [mask-image:radial-gradient(400px_at_center,white,transparent)] bg-black/50" />
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-20 bg-gradient-to-b from-background to-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-8 bg-background rounded-lg border border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-xl"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
                    <service.icon className="text-primary" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">
                    {service.title}
                  </h3>
                </div>
                <p className="text-foreground/70 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <h4 className="text-lg font-semibold text-foreground mb-4">
                  What We Deliver
                </h4>
                <ul className="space-y-3">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-foreground/70">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Our <span className="text-primary">Process</span>
            </h2>
            <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
              A streamlined approach to bring your vision to life
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Consultation", desc: "Understanding your vision and requirements" },
              { step: "02", title: "Design", desc: "Creating innovative architectural solutions" },
              { step: "03", title: "Development", desc: "Detailed planning and documentation" },
              { step: "04", title: "Delivery", desc: "Executing and supervising construction" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-6xl font-bold text-primary/20 mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-foreground/70">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-background to-primary/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Start Your Project <span className="text-primary">Today</span>
            </h2>
            <p className="text-foreground/70 text-lg mb-8">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-primary hover:bg-primary-dark text-white font-semibold rounded-lg transition-colors duration-200 shadow-lg shadow-primary/30"
            >
              Contact Us
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
