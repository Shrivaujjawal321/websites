"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      title: "Heritage Conservation",
      description:
        "Professional heritage conservation services delivered with expertise, innovation, and attention to detail that defines Vikram Iyer Design & Build.",
      features: [
        "Historical building restoration",
        "Adaptive reuse strategies",
        "Conservation documentation",
        "Heritage impact assessment",
      ],
    },
    {
      title: "Landscape Architecture",
      description:
        "Professional landscape architecture services delivered with expertise, innovation, and attention to detail that defines Vikram Iyer Design & Build.",
      features: [
        "Site planning and analysis",
        "Sustainable landscape design",
        "Hardscape and softscape integration",
        "Urban green space design",
      ],
    },
    {
      title: "Educational Spaces",
      description:
        "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Vikram Iyer Design & Build.",
      features: [
        "Learning environment design",
        "Flexible classroom layouts",
        "Educational facility planning",
        "Interactive learning spaces",
      ],
    },
  ];

  const process = [
    {
      step: "01",
      title: "Discovery & Consultation",
      description:
        "We begin by understanding your vision, requirements, and constraints through detailed consultations.",
    },
    {
      step: "02",
      title: "Concept Development",
      description:
        "Our team creates initial design concepts that align with your goals and site conditions.",
    },
    {
      step: "03",
      title: "Design Refinement",
      description:
        "Through collaborative feedback, we refine the design to perfection, ensuring every detail is considered.",
    },
    {
      step: "04",
      title: "Documentation & Execution",
      description:
        "We provide comprehensive design documentation and oversee the project execution to ensure quality.",
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="font-prata text-5xl md:text-7xl font-bold mb-6">
              Our Services
            </h1>
            <p className="font-mulish text-xl md:text-2xl opacity-90">
              Comprehensive architectural services tailored to meet your unique
              requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="border-2 border-foreground p-8 hover:border-primary hover:bg-primary/5 transition-all"
              >
                <h3 className="font-prata text-3xl font-bold mb-4">
                  {service.title}
                </h3>
                <p className="font-mulish text-foreground/70 mb-6">
                  {service.description}
                </p>
                <h4 className="font-mulish font-semibold mb-4 text-foreground">
                  What We Deliver:
                </h4>
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 font-mulish text-sm"
                    >
                      <Check
                        size={18}
                        className="text-primary mt-0.5 flex-shrink-0"
                      />
                      <span className="text-foreground/80">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-prata text-4xl md:text-5xl font-bold mb-4">
              Our Process
            </h2>
            <p className="font-mulish text-lg opacity-80 max-w-2xl mx-auto">
              A systematic approach to bringing your vision to life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="relative"
              >
                <div className="font-prata text-6xl font-bold text-primary mb-4 opacity-50">
                  {item.step}
                </div>
                <h3 className="font-prata text-2xl font-bold mb-3">
                  {item.title}
                </h3>
                <p className="font-mulish text-sm opacity-80">
                  {item.description}
                </p>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-12 -right-4 text-primary">
                    <ArrowRight size={24} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="font-prata text-4xl md:text-5xl font-bold mb-12 text-center">
              What You Receive
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                "Comprehensive design documentation",
                "3D visualizations and renderings",
                "Project coordination and supervision",
                "Detailed specifications and drawings",
                "Material selection guidance",
                "Cost estimation and budgeting",
                "Regulatory compliance support",
                "Post-completion support",
              ].map((deliverable, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  className="flex items-center gap-3 p-4 border-l-4 border-primary bg-primary/5"
                >
                  <Check size={20} className="text-primary flex-shrink-0" />
                  <span className="font-mulish text-foreground/90">
                    {deliverable}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-prata text-4xl md:text-5xl font-bold mb-6">
              Start Your Project Today
            </h2>
            <p className="font-mulish text-xl mb-12 max-w-2xl mx-auto opacity-90">
              Contact us to discuss your requirements and get a free
              consultation
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-secondary text-secondary-foreground font-mulish font-semibold rounded-none hover:bg-secondary/90 transition-all shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[3px] hover:translate-y-[3px]"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
