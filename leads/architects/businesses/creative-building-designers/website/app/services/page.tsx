"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { motion } from "framer-motion";
import {
  Building2,
  Trees,
  Hospital,
  Home,
  Ruler,
  Pencil,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    id: "healthcare",
    icon: Hospital,
    title: "Healthcare Architecture",
    description:
      "Specialized design for medical facilities that prioritize patient wellbeing, operational efficiency, and healing environments.",
    features: [
      "Patient-centered design principles",
      "Infection control and safety protocols",
      "Efficient workflow optimization",
      "Healing environment integration",
      "Medical equipment planning",
    ],
  },
  {
    id: "landscape",
    icon: Trees,
    title: "Landscape Architecture",
    description:
      "Sustainable outdoor spaces that enhance urban environments while respecting natural ecosystems and local culture.",
    features: [
      "Sustainable site planning",
      "Native plant integration",
      "Water management systems",
      "Public space design",
      "Ecological restoration",
    ],
  },
  {
    id: "commercial",
    icon: Building2,
    title: "Commercial Design",
    description:
      "Industrial chic spaces that blend functionality with aesthetic appeal for modern business environments.",
    features: [
      "Office and workspace design",
      "Retail environment planning",
      "Mixed-use developments",
      "Adaptive reuse projects",
      "Brand-aligned interiors",
    ],
  },
  {
    id: "residential",
    icon: Home,
    title: "Residential Projects",
    description:
      "Custom homes and residential complexes that reflect your lifestyle while incorporating sustainable practices.",
    features: [
      "Custom home design",
      "Multi-family housing",
      "Sustainable living spaces",
      "Interior architecture",
      "Outdoor living integration",
    ],
  },
  {
    id: "planning",
    icon: Ruler,
    title: "Master Planning",
    description:
      "Comprehensive planning services for large-scale developments with focus on sustainability and community.",
    features: [
      "Site analysis and feasibility",
      "Zoning and regulations",
      "Infrastructure planning",
      "Community engagement",
      "Phased development strategies",
    ],
  },
  {
    id: "consultation",
    icon: Pencil,
    title: "Design Consultation",
    description:
      "Expert guidance for your architectural projects from concept to completion, ensuring design excellence.",
    features: [
      "Design review and critique",
      "Material selection guidance",
      "Sustainability consulting",
      "Code compliance review",
      "Project management support",
    ],
  },
];

const process = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We begin by understanding your vision, needs, and the unique context of your project.",
  },
  {
    step: "02",
    title: "Concept Design",
    description:
      "Our team develops initial concepts that align with your goals and site requirements.",
  },
  {
    step: "03",
    title: "Development",
    description:
      "We refine the design through detailed drawings, 3D visualizations, and material selections.",
  },
  {
    step: "04",
    title: "Documentation",
    description:
      "Complete construction documents ensure your project is built to exact specifications.",
  },
  {
    step: "05",
    title: "Realization",
    description:
      "We oversee construction to ensure the final result matches our shared vision.",
  },
];

export default function Services() {
  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-ocean text-white overflow-hidden">
        <BackgroundPaths pathColor="#ffffff" className="opacity-10" />
        <div className="container-custom relative z-10 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="font-heading text-6xl md:text-7xl font-bold mb-6">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-ocean-100">
              Comprehensive architectural solutions for every vision
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-gradient-to-br from-sand-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-sand-100 card-hover"
              >
                <div className="w-16 h-16 bg-gradient-ocean rounded-xl flex items-center justify-center mb-6">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-heading text-3xl font-bold mb-4 text-sand-900">
                  {service.title}
                </h3>
                <p className="text-sand-700 text-lg mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sand-600"
                    >
                      <div className="w-1.5 h-1.5 bg-ocean-500 rounded-full mt-2 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-sand-50 relative overflow-hidden">
        <BackgroundPaths className="opacity-20" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-5xl md:text-6xl font-bold mb-4 text-sand-900">
              Our Process
            </h2>
            <p className="text-xl text-sand-600 max-w-2xl mx-auto">
              A proven approach to bringing your vision to life
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-8">
            {process.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="flex gap-6 items-start bg-white p-8 rounded-2xl shadow-lg"
              >
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-ocean rounded-xl flex items-center justify-center">
                  <span className="font-heading text-2xl font-bold text-white">
                    {item.step}
                  </span>
                </div>
                <div>
                  <h3 className="font-heading text-2xl font-bold mb-2 text-sand-900">
                    {item.title}
                  </h3>
                  <p className="text-sand-600 text-lg leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="bg-gradient-ocean rounded-3xl p-12 md:p-16 text-center text-white shadow-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                Let's Discuss Your Project
              </h2>
              <p className="text-xl text-ocean-100 mb-8 max-w-2xl mx-auto">
                Schedule a consultation to explore how we can bring your vision to
                life
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-ocean-600 hover:bg-ocean-50 px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
              >
                Get Started <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
