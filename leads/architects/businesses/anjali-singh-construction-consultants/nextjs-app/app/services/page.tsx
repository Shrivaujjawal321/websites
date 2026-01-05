"use client";

import { motion } from "framer-motion";
import { Building2, Trees, Leaf, Heart, Check } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: Building2,
    title: "Hospitality Design",
    description: "Professional hospitality design services delivered with expertise, innovation, and attention to detail that defines Anjali Singh Construction Consultants.",
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Interior and exterior design integration",
    ],
  },
  {
    icon: Trees,
    title: "Landscape Architecture",
    description: "Professional landscape architecture services delivered with expertise, innovation, and attention to detail that defines Anjali Singh Construction Consultants.",
    deliverables: [
      "Site analysis and master planning",
      "Sustainable landscape design",
      "Native plant selection",
      "Outdoor living space design",
    ],
  },
  {
    icon: Leaf,
    title: "Sustainable Architecture",
    description: "Professional sustainable architecture services delivered with expertise, innovation, and attention to detail that defines Anjali Singh Construction Consultants.",
    deliverables: [
      "Energy-efficient design solutions",
      "Green building certifications",
      "Passive design strategies",
      "Renewable energy integration",
    ],
  },
  {
    icon: Heart,
    title: "Healthcare Architecture",
    description: "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Anjali Singh Construction Consultants.",
    deliverables: [
      "Patient-centered design",
      "Medical facility planning",
      "Infection control compliance",
      "Healing environment creation",
    ],
  },
];

export default function Services() {
  return (
    <div className="pt-20">
      <section className="py-20 bg-gradient-to-b from-sky-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 mb-6">
              Our Services
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="grid md:grid-cols-2 gap-8 items-center"
              >
                <div className={index % 2 === 1 ? "md:order-2" : ""}>
                  <div className="w-16 h-16 bg-sky-100 rounded-xl flex items-center justify-center mb-6">
                    <service.icon className="w-8 h-8 text-sky-600" />
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <h3 className="text-xl font-semibold text-slate-900 mb-4">
                    What We Deliver
                  </h3>
                  <ul className="space-y-3">
                    {service.deliverables.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className="w-6 h-6 text-sky-600 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-600">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`bg-gradient-to-br ${
                  index % 4 === 0 ? "from-sky-100 to-sky-200" :
                  index % 4 === 1 ? "from-sky-200 to-sky-300" :
                  index % 4 === 2 ? "from-sky-300 to-sky-400" :
                  "from-sky-400 to-sky-500"
                } rounded-2xl h-80 flex items-center justify-center ${index % 2 === 1 ? "md:order-1" : ""}`}>
                  <service.icon className="w-32 h-32 text-white/30" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-sky-500 to-sky-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Start Your Project Today
            </h2>
            <p className="text-xl text-sky-100 mb-8 max-w-2xl mx-auto">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Link
              href="/contact"
              className="bg-white text-sky-600 px-8 py-4 rounded-full hover:bg-sky-50 transition-colors font-medium text-lg inline-block"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
