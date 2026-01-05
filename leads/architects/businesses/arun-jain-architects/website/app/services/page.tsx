"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Building2, TreePine, Lightbulb, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: TreePine,
    title: "Landscape Architecture",
    description:
      "Professional landscape architecture services delivered with expertise, innovation, and attention to detail that defines Arun Jain Architects.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Site analysis and planning",
      "Sustainable landscape solutions",
      "Project coordination and supervision",
    ],
  },
  {
    icon: Lightbulb,
    title: "Sustainable Architecture",
    description:
      "Eco-friendly architectural designs that respect the environment and culture while creating beautiful, functional spaces.",
    features: [
      "Green building certifications",
      "Energy-efficient design",
      "Sustainable material selection",
      "Climate-responsive architecture",
      "LEED consultation",
    ],
  },
  {
    icon: Building2,
    title: "Urban Planning",
    description:
      "Comprehensive urban planning services that shape communities and create vibrant, livable spaces for future generations.",
    features: [
      "Master planning",
      "Zoning and land use analysis",
      "Community engagement",
      "Infrastructure planning",
      "Smart city solutions",
    ],
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 text-white">
              Our <span className="text-primary">Services</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto font-sans">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border-2 border-primary/30 mb-6">
                    <service.icon className="text-primary" size={32} />
                  </div>
                  <h2 className="text-4xl font-display font-bold mb-4 text-white">
                    {service.title}
                  </h2>
                  <p className="text-gray-400 mb-6 font-sans leading-relaxed text-lg">
                    {service.description}
                  </p>
                  <h3 className="text-xl font-display font-semibold text-white mb-4">
                    What We Deliver
                  </h3>
                  <ul className="space-y-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start space-x-3">
                        <CheckCircle2 className="text-primary flex-shrink-0 mt-1" size={20} />
                        <span className="text-gray-400 font-sans">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="relative aspect-square rounded-lg overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-gray-800"></div>
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#DC143C10_1px,transparent_1px),linear-gradient(to_bottom,#DC143C10_1px,transparent_1px)] bg-[size:2rem_2rem]"></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold mb-4 text-white">Our Process</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto font-sans">
              A systematic approach to delivering exceptional results
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Consultation",
                description: "Understanding your vision and requirements",
              },
              {
                step: "02",
                title: "Design",
                description: "Creating innovative and functional solutions",
              },
              {
                step: "03",
                title: "Development",
                description: "Detailed planning and documentation",
              },
              {
                step: "04",
                title: "Execution",
                description: "Bringing your project to life",
              },
            ].map((phase, index) => (
              <motion.div
                key={phase.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="text-6xl font-display font-bold text-primary/20 mb-4">
                  {phase.step}
                </div>
                <h3 className="text-2xl font-display font-semibold text-white mb-3">
                  {phase.title}
                </h3>
                <p className="text-gray-400 font-sans">{phase.description}</p>
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-full w-full">
                    <ArrowRight className="text-primary/30 mx-auto" size={32} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white">
              Start Your Project Today
            </h2>
            <p className="text-xl text-gray-400 mb-8 font-sans">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Link href="/contact">
              <Button size="lg" className="text-lg px-8 py-6">
                Get in Touch <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
