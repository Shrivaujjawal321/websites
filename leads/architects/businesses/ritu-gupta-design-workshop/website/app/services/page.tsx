"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { Building2, Hotel, TreePine, Leaf, CheckCircle2, ArrowRight } from "lucide-react";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";

export default function Services() {
  const services = [
    {
      icon: <Building2 className="w-16 h-16" />,
      title: "Residential Design",
      description: "Professional residential design services delivered with expertise, innovation, and attention to detail that defines Ritu Gupta Design Workshop.",
      features: [
        "Custom home design and planning",
        "Interior space optimization",
        "3D visualizations and renderings",
        "Comprehensive design documentation",
        "Project coordination and supervision",
      ],
      colors: [[100, 84, 82], [138, 117, 115]],
    },
    {
      icon: <Hotel className="w-16 h-16" />,
      title: "Hospitality Design",
      description: "Professional hospitality design services delivered with expertise, innovation, and attention to detail that defines Ritu Gupta Design Workshop.",
      features: [
        "Hotel and resort design",
        "Restaurant and cafe layouts",
        "Guest experience optimization",
        "Brand-aligned aesthetics",
        "Functional space planning",
      ],
      colors: [[61, 51, 50], [100, 84, 82]],
    },
    {
      icon: <TreePine className="w-16 h-16" />,
      title: "Landscape Architecture",
      description: "Professional landscape architecture services delivered with expertise, innovation, and attention to detail that defines Ritu Gupta Design Workshop.",
      features: [
        "Garden and outdoor design",
        "Sustainable landscape planning",
        "Hardscape and softscape integration",
        "Water feature design",
        "Environmental conservation",
      ],
      colors: [[138, 117, 115], [100, 84, 82]],
    },
    {
      icon: <Leaf className="w-16 h-16" />,
      title: "Sustainable Architecture",
      description: "Professional sustainable architecture services delivered with expertise, innovation, and attention to detail that defines Ritu Gupta Design Workshop.",
      features: [
        "Energy-efficient building design",
        "Green building certifications",
        "Renewable energy integration",
        "Eco-friendly material selection",
        "Climate-responsive architecture",
      ],
      colors: [[100, 84, 82], [61, 51, 50]],
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-wenge-dark via-wenge to-wenge-light overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.2}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12 fill-wenge-light/20 stroke-wenge-light/20"
          )}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-heading font-bold text-white mb-6"
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-200 max-w-3xl mx-auto"
          >
            Comprehensive architectural services tailored to meet your unique requirements
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <ServiceDetailCard key={index} {...service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-wenge-dark mb-4">
              Our Process
            </h2>
            <p className="text-lg text-wenge max-w-2xl mx-auto">
              A streamlined approach to bringing your vision to life
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Consultation", description: "Understanding your vision and requirements" },
              { step: "02", title: "Design", description: "Creating detailed plans and visualizations" },
              { step: "03", title: "Development", description: "Coordinating construction and execution" },
              { step: "04", title: "Delivery", description: "Final touches and project handover" },
            ].map((process, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="text-6xl font-heading font-bold text-wenge/10 mb-4">
                  {process.step}
                </div>
                <h3 className="text-2xl font-heading font-bold text-wenge-dark mb-3">
                  {process.title}
                </h3>
                <p className="text-wenge">{process.description}</p>
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-wenge to-transparent"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-wenge-dark text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-wenge-dark font-semibold rounded-md hover:bg-gray-100 transition-colors duration-300"
            >
              Get in Touch
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function ServiceDetailCard({
  icon,
  title,
  description,
  features,
  colors,
  index,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  colors: number[][];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative border-2 border-wenge/20 rounded-lg overflow-hidden group"
    >
      {/* Canvas Reveal Background */}
      <div className="absolute inset-0 h-48">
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
                containerClassName="bg-wenge-dark"
                colors={colors}
                dotSize={2}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Content */}
      <div className="relative z-10 p-8">
        <div className="mb-6 h-48 flex flex-col items-center justify-center text-center">
          <div className="text-wenge group-hover:text-white transition-colors duration-300 mb-4">
            {icon}
          </div>
          <h3 className="text-2xl font-heading font-bold text-wenge-dark group-hover:text-white transition-colors duration-300">
            {title}
          </h3>
        </div>

        <p className="text-wenge mb-6">{description}</p>

        <div className="space-y-3">
          <h4 className="font-heading font-bold text-wenge-dark mb-3">What We Deliver:</h4>
          {features.map((feature, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-wenge flex-shrink-0 mt-0.5" />
              <span className="text-wenge">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
