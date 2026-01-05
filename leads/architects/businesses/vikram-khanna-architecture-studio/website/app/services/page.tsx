"use client";

import { motion } from "framer-motion";
import { Building2, CheckCircle, ArrowRight } from "lucide-react";
import { DottedSurface } from "@/components/ui/dotted-surface";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Services() {
  const services = [
    {
      title: "Educational Spaces",
      description: "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Vikram Khanna Architecture Studio.",
      icon: Building2,
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Sustainable design integration",
        "Regulatory compliance assurance",
      ],
    },
    {
      title: "Healthcare Architecture",
      description: "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Vikram Khanna Architecture Studio.",
      icon: Building2,
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Patient-centered design approach",
        "Medical facility optimization",
      ],
    },
  ];

  return (
    <div className="pt-20 relative">
      <DottedSurface />

      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto relative z-10"
          >
            <h1 className="font-heading text-5xl md:text-7xl font-bold text-cordovan-600 mb-6">
              Our Services
            </h1>
            <p className="font-body text-xl md:text-2xl text-burgundy-800">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-white to-burgundy-50 p-10 rounded-3xl shadow-xl border border-cordovan-100 hover:shadow-2xl transition-all duration-300"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-cordovan-600 to-burgundy-700 rounded-2xl flex items-center justify-center mb-6">
                  <service.icon className="text-white" size={40} />
                </div>

                <h2 className="font-heading text-3xl font-bold text-cordovan-600 mb-4">
                  {service.title}
                </h2>

                <p className="font-body text-lg text-burgundy-800 mb-8">
                  {service.description}
                </p>

                <div className="mb-8">
                  <h3 className="font-heading text-xl font-bold text-cordovan-600 mb-4">
                    What We Deliver
                  </h3>
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle className="text-cordovan-600 flex-shrink-0 mt-0.5" size={20} />
                        <span className="font-body text-burgundy-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button asChild variant="outline" className="w-full">
                  <Link href="/contact">
                    Get Started
                    <ArrowRight className="ml-2" size={18} />
                  </Link>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-gradient-to-br from-burgundy-50 via-white to-cordovan-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-cordovan-600 mb-4">
              Our Process
            </h2>
            <p className="font-body text-lg text-burgundy-800 max-w-2xl mx-auto">
              A systematic approach ensuring excellence at every stage
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              {
                step: "01",
                title: "Consultation",
                description: "Understanding your vision, requirements, and project goals",
              },
              {
                step: "02",
                title: "Design",
                description: "Creating innovative concepts and detailed architectural plans",
              },
              {
                step: "03",
                title: "Development",
                description: "Refining designs with 3D visualizations and documentation",
              },
              {
                step: "04",
                title: "Execution",
                description: "Overseeing construction to ensure quality and precision",
              },
            ].map((phase, index) => (
              <motion.div
                key={phase.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg border border-cordovan-100 hover:border-cordovan-300 transition-all"
              >
                <div className="text-6xl font-heading font-bold text-cordovan-200 mb-4">
                  {phase.step}
                </div>
                <h3 className="font-heading text-xl font-bold text-cordovan-600 mb-3">
                  {phase.title}
                </h3>
                <p className="font-body text-burgundy-700">
                  {phase.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-gradient-to-br from-cordovan-600 via-burgundy-800 to-wine-900 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Why Choose Us
            </h2>
            <p className="font-body text-lg text-burgundy-100 max-w-2xl mx-auto">
              Experience the difference of working with seasoned professionals
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "18 Years Experience",
                description: "Nearly two decades of architectural excellence and innovation",
              },
              {
                title: "74+ Projects",
                description: "A proven track record of successful project delivery",
              },
              {
                title: "95% Satisfaction",
                description: "Exceptional client satisfaction and long-term relationships",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20 text-center"
              >
                <h3 className="font-heading text-2xl font-bold mb-4">
                  {item.title}
                </h3>
                <p className="font-body text-burgundy-100">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-cordovan-600 mb-6">
              Start Your Project Today
            </h2>
            <p className="font-body text-xl text-burgundy-800 mb-8">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Button asChild size="lg">
              <Link href="/contact">
                Contact Us
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
