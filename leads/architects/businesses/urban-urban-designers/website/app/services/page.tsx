"use client";
import React from "react";
import { motion } from "framer-motion";
import { Building2, Landmark, Store, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Services() {
  const services = [
    {
      icon: Building2,
      title: "Landscape Architecture",
      description: "Professional landscape architecture services delivered with expertise, innovation, and attention to detail that defines Urban Urban Designers.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Sustainable landscape solutions",
        "Native plant integration",
        "Water-efficient design systems",
      ],
      color: "from-pacific-500 to-pacific-600",
    },
    {
      icon: Landmark,
      title: "Heritage Conservation",
      description: "Professional heritage conservation services delivered with expertise, innovation, and attention to detail that defines Urban Urban Designers.",
      features: [
        "Historical structure assessment",
        "Conservation strategy development",
        "Restoration project management",
        "Compliance with heritage regulations",
        "Archival research and documentation",
        "Adaptive reuse planning",
      ],
      color: "from-pacific-600 to-pacific-700",
    },
    {
      icon: Store,
      title: "Commercial Spaces",
      description: "Professional commercial spaces services delivered with expertise, innovation, and attention to detail that defines Urban Urban Designers.",
      features: [
        "Retail and office design",
        "Brand identity integration",
        "Space optimization strategies",
        "Customer flow analysis",
        "Energy-efficient systems",
        "Turnkey project delivery",
      ],
      color: "from-pacific-700 to-pacific-800",
    },
  ];

  return (
    <div className="page-transition">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-pacific-900 via-pacific-800 to-pacific-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-grain"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 font-cinzel">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-pacific-100 max-w-3xl mx-auto font-raleway">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Content */}
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-pacific-500 to-pacific-600 mb-6">
                    <service.icon className="w-10 h-10 text-white" />
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-cinzel">
                    {service.title}
                  </h2>
                  <p className="text-lg text-gray-700 mb-8 font-raleway leading-relaxed">
                    {service.description}
                  </p>

                  <h3 className="text-2xl font-bold text-gray-900 mb-4 font-cinzel">
                    What We Deliver
                  </h3>
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-pacific-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 font-raleway">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Visual Card */}
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className={`relative rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br ${service.color} p-12 min-h-[400px] flex items-center justify-center`}>
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute inset-0 bg-grain"></div>
                    </div>
                    <service.icon className="w-48 h-48 text-white/20 absolute" />
                    <div className="relative z-10 text-center text-white">
                      <h3 className="text-3xl font-bold mb-4 font-cinzel">
                        {service.title}
                      </h3>
                      <p className="text-xl opacity-90 font-raleway">
                        Professional Excellence
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gradient-to-br from-pacific-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-cinzel">
              Our Process
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-raleway">
              A proven methodology for exceptional results
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Discovery",
                description: "Understanding your vision, requirements, and project goals through detailed consultation.",
              },
              {
                step: "02",
                title: "Design",
                description: "Creating innovative concepts with 3D visualizations and comprehensive documentation.",
              },
              {
                step: "03",
                title: "Development",
                description: "Refining designs, managing approvals, and coordinating with stakeholders.",
              },
              {
                step: "04",
                title: "Delivery",
                description: "Executing the project with precision, supervision, and quality assurance.",
              },
            ].map((process, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-pacific-100 h-full">
                  <div className="text-6xl font-bold text-pacific-200 mb-4 font-cinzel">
                    {process.step}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 font-cinzel">
                    {process.title}
                  </h3>
                  <p className="text-gray-600 font-raleway">
                    {process.description}
                  </p>
                </div>
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="w-8 h-8 text-pacific-300" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 animated-gradient">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-cinzel">
              Start Your Project Today
            </h2>
            <p className="text-xl text-white/90 mb-10 font-raleway">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Link
              href="/contact"
              className="inline-block bg-white text-pacific-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl font-raleway"
            >
              Get in Touch
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
