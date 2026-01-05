"use client";

import { motion } from "framer-motion";
import { Building2, Hotel, GraduationCap, Landmark, CheckCircle2 } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: Building2,
    title: "Commercial Spaces",
    description:
      "Professional commercial spaces services delivered with expertise, innovation, and attention to detail that defines Vasant Kunj Planning Consultants.",
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Space planning and optimization",
      "Regulatory compliance management",
    ],
  },
  {
    icon: Hotel,
    title: "Hospitality Design",
    description:
      "Professional hospitality design services delivered with expertise, innovation, and attention to detail that defines Vasant Kunj Planning Consultants.",
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Guest experience optimization",
      "Brand identity integration",
    ],
  },
  {
    icon: GraduationCap,
    title: "Educational Spaces",
    description:
      "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Vasant Kunj Planning Consultants.",
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Learning environment design",
      "Flexible space planning",
    ],
  },
  {
    icon: Landmark,
    title: "Heritage Conservation",
    description:
      "Professional heritage conservation services delivered with expertise, innovation, and attention to detail that defines Vasant Kunj Planning Consultants.",
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Historical research and analysis",
      "Restoration planning",
    ],
  },
];

export default function Services() {
  return (
    <>
      {/* Grain overlay */}
      <div className="grain-overlay" />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-oxblood-950 via-burgundy-900 to-oxblood-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-heading text-5xl md:text-7xl font-black text-white mb-6">
              Our Services
            </h1>
            <p className="font-body text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
              Comprehensive architectural services tailored to meet your unique
              requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`grid md:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div
                  className={`${
                    index % 2 === 1 ? "md:order-2" : ""
                  }`}
                >
                  <div className="mb-6">
                    <div className="inline-flex p-4 bg-oxblood-900">
                      <service.icon size={48} className="text-white" />
                    </div>
                  </div>
                  <h2 className="font-heading text-4xl md:text-5xl font-black text-oxblood-900 mb-6">
                    {service.title}
                  </h2>
                  <p className="font-body text-lg text-gray-700 mb-8 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="space-y-3">
                    <h3 className="font-heading text-xl font-bold text-oxblood-900 mb-4">
                      What We Deliver
                    </h3>
                    {service.deliverables.map((item) => (
                      <div key={item} className="flex items-start gap-3">
                        <CheckCircle2
                          size={24}
                          className="text-oxblood-900 flex-shrink-0 mt-0.5"
                        />
                        <span className="font-body text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className={`${
                    index % 2 === 1 ? "md:order-1" : ""
                  }`}
                >
                  <div className="aspect-[4/3] bg-gradient-to-br from-burgundy-200 to-oxblood-300 border-8 border-oxblood-900 shadow-2xl overflow-hidden">
                    <div className="w-full h-full flex items-center justify-center text-oxblood-900 font-heading text-2xl font-bold">
                      [{service.title} Image]
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-oxblood-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-black mb-4">
              Our Process
            </h2>
            <p className="font-body text-lg text-white/80">
              A systematic approach to bringing your vision to life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Discovery",
                description: "Understanding your vision, needs, and project requirements",
              },
              {
                step: "02",
                title: "Design",
                description: "Creating innovative solutions tailored to your goals",
              },
              {
                step: "03",
                title: "Development",
                description: "Detailed planning and technical documentation",
              },
              {
                step: "04",
                title: "Delivery",
                description: "Project execution and ongoing support",
              },
            ].map((phase, index) => (
              <motion.div
                key={phase.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="font-heading text-6xl font-black text-burgundy-300 mb-4">
                  {phase.step}
                </div>
                <h3 className="font-heading text-2xl font-bold mb-3">{phase.title}</h3>
                <p className="font-body text-white/80">{phase.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-heading text-4xl md:text-5xl font-black text-oxblood-900 mb-6"
          >
            Start Your Project Today
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-body text-xl text-gray-700 mb-12"
          >
            Contact us to discuss your requirements and get a free consultation.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link
              href="/contact"
              className="inline-block px-12 py-5 bg-oxblood-900 text-white font-body font-bold text-lg uppercase tracking-wider hover:bg-oxblood-800 transition-all duration-300"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
