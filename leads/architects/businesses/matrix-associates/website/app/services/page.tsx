"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { Building2, Palette, Landmark, Home, CheckCircle2 } from "lucide-react";

const services = [
  {
    title: "Interior Architecture",
    icon: <Palette size={40} />,
    description: "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Matrix Associates.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Space planning and optimization",
      "Material selection and specification",
      "Project coordination and supervision",
      "Sustainable design solutions",
    ],
    colors: [[75, 0, 130], [106, 90, 205]] as [number, number, number][],
  },
  {
    title: "Hospitality Design",
    icon: <Building2 size={40} />,
    description: "Professional hospitality design services delivered with expertise, innovation, and attention to detail that defines Matrix Associates.",
    features: [
      "Restaurant and cafe design",
      "Hotel and resort planning",
      "Guest experience optimization",
      "Brand identity integration",
      "Lighting and acoustic design",
      "Operational efficiency planning",
    ],
    colors: [[139, 92, 246], [168, 85, 247]] as [number, number, number][],
  },
  {
    title: "Heritage Conservation",
    icon: <Landmark size={40} />,
    description: "Expert heritage conservation solutions that preserve historical integrity while adapting spaces for contemporary use.",
    features: [
      "Historical research and analysis",
      "Conservation planning",
      "Restoration documentation",
      "Modern adaptation strategies",
      "Compliance with heritage guidelines",
      "Sustainable preservation methods",
    ],
    colors: [[79, 70, 229], [99, 102, 241]] as [number, number, number][],
  },
  {
    title: "Residential Design",
    icon: <Home size={40} />,
    description: "Expert residential design solutions that transform houses into homes, reflecting your lifestyle and aspirations.",
    features: [
      "Custom home design",
      "Renovation and remodeling",
      "Interior design and styling",
      "Landscape integration",
      "Smart home technology",
      "Energy-efficient solutions",
    ],
    colors: [[124, 58, 237], [147, 51, 234]] as [number, number, number][],
  },
];

function ServiceCard({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children?: React.ReactNode;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="border border-indigo-200 group/canvas-card flex items-center justify-center max-w-sm w-full mx-auto p-6 relative h-[400px] rounded-lg bg-white shadow-lg hover:shadow-2xl transition-all duration-300"
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full w-full absolute inset-0 rounded-lg"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20 text-center">
        <div className="text-center group-hover/canvas-card:-translate-y-4 group-hover/canvas-card:opacity-0 transition duration-200 w-full mx-auto flex flex-col items-center justify-center">
          <div className="text-indigo mb-4">
            {icon}
          </div>
          <h3 className="text-2xl font-bold text-indigo-950">
            {title}
          </h3>
        </div>
        <p className="text-base opacity-0 group-hover/canvas-card:opacity-100 relative z-10 text-white mt-4 font-semibold group-hover/canvas-card:-translate-y-2 transition duration-200 text-center">
          Hover to explore
        </p>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-indigo-950 via-indigo-900 to-indigo-800 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-indigo-200">
              Comprehensive architectural solutions tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Cards with Canvas Reveal */}
      <section className="py-20 bg-indigo-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ServiceCard title={service.title} icon={service.icon}>
                  <CanvasRevealEffect
                    animationSpeed={3}
                    containerClassName="bg-transparent"
                    colors={service.colors}
                    dotSize={2}
                    opacities={[0.3, 0.3, 0.3, 0.5, 0.5, 0.5, 0.8, 0.8, 0.8, 1]}
                  />
                  <div className="absolute inset-0 [mask-image:radial-gradient(400px_at_center,white,transparent)] bg-black/50" />
                </ServiceCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto space-y-16">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:grid-flow-dense" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                  <div className="text-indigo mb-4">
                    {service.icon}
                  </div>
                  <h2 className="text-4xl font-bold text-indigo-950 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-indigo-800 mb-6">
                    {service.description}
                  </p>
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-indigo-950 mb-4">
                      What We Deliver
                    </h3>
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-3">
                        <CheckCircle2 className="text-indigo flex-shrink-0 mt-1" size={20} />
                        <span className="text-indigo-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className={`relative h-[400px] rounded-lg overflow-hidden shadow-2xl ${
                  index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""
                }`}>
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                    {service.title}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-indigo-950 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Start Your Project Today
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-indigo-200 mb-8 max-w-2xl mx-auto"
          >
            Contact us to discuss your requirements and get a free consultation
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-white text-indigo-950 rounded-lg hover:bg-indigo-100 transition-all duration-300 text-lg font-semibold"
            >
              Contact Us
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
