"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { Button } from "@/components/ui/button";
import { Building2, Home, CheckCircle2 } from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      icon: Building2,
      title: "Hospitality Design",
      description: "Professional hospitality design services delivered with expertise, innovation, and attention to detail that defines Vasant Kunj Planning Studio.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Material selection and sourcing",
        "Budget planning and management",
      ],
    },
    {
      icon: Home,
      title: "Residential Design",
      description: "Professional residential design services delivered with expertise, innovation, and attention to detail that defines Vasant Kunj Planning Studio.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Interior design integration",
        "Sustainable design solutions",
      ],
    },
  ];

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-sage-900 to-sage-800 text-white">
        <BackgroundPaths />

        <div className="container mx-auto px-4 py-32 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h1
              className="font-heading text-5xl md:text-7xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Our Services
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl text-sage-100"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Comprehensive architectural services tailored to meet your unique requirements
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <AnimatedGridPattern className="opacity-20" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="space-y-16 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                className="bg-gradient-to-br from-sage-50 to-white border-2 border-sage-200 rounded-3xl p-8 md:p-12 hover:border-primary hover:shadow-2xl transition-all duration-300"
              >
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
                  {/* Icon and Title */}
                  <div className="lg:col-span-2">
                    <service.icon className="w-20 h-20 text-primary mb-6" />
                    <h2 className="font-heading text-4xl md:text-5xl font-bold text-sage-900 mb-4">
                      {service.title}
                    </h2>
                    <p className="text-lg text-gray-700 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Deliverables */}
                  <div className="lg:col-span-3">
                    <h3 className="font-heading text-2xl font-bold text-sage-900 mb-6">
                      What We Deliver
                    </h3>
                    <ul className="space-y-4">
                      {service.deliverables.map((deliverable, idx) => (
                        <motion.li
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.1, duration: 0.5 }}
                          className="flex items-start space-x-3"
                        >
                          <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                          <span className="text-lg text-gray-700">
                            {deliverable}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-gradient-to-br from-sage-50 to-sage-100">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-sage-900 mb-4">
              Our Process
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A proven methodology that ensures exceptional results
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              { step: "01", title: "Consultation", description: "Understanding your vision and requirements" },
              { step: "02", title: "Concept Design", description: "Developing initial design concepts and ideas" },
              { step: "03", title: "Development", description: "Refining designs with detailed documentation" },
              { step: "04", title: "Execution", description: "Bringing the design to life with precision" },
            ].map((phase, index) => (
              <motion.div
                key={phase.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className="bg-white p-6 rounded-2xl shadow-lg text-center hover:shadow-xl transition-shadow"
              >
                <div className="text-5xl font-heading font-bold text-primary mb-4">
                  {phase.step}
                </div>
                <h3 className="font-heading text-2xl font-bold text-sage-900 mb-3">
                  {phase.title}
                </h3>
                <p className="text-gray-600">
                  {phase.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-sage-900 to-sage-800 text-white relative overflow-hidden">
        <BackgroundPaths />

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            Start Your Project Today
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-xl md:text-2xl mb-12 text-sage-100 max-w-3xl mx-auto"
          >
            Contact us to discuss your requirements and get a free consultation
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <Link href="/contact">
              <Button size="lg" className="text-lg px-8 py-6 h-auto bg-white text-sage-900 hover:bg-sage-100">
                Contact Us
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}
