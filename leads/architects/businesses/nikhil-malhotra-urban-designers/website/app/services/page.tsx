"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Vortex } from "@/components/ui/vortex";
import { Building2, CheckCircle, FileText, Lightbulb, Users, ArrowRight } from "lucide-react";

const services = [
  {
    title: "Hospitality Design",
    description:
      "Professional hospitality design services delivered with expertise, innovation, and attention to detail that defines Nikhil Malhotra Urban Designers.",
    icon: Building2,
    features: [
      "Complete design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Space planning and optimization",
      "Material selection and sourcing",
      "Timeline management",
    ],
    benefits: [
      "Enhanced guest experience",
      "Optimized space utilization",
      "Brand identity integration",
      "Sustainable design solutions",
    ],
  },
  {
    title: "Heritage Conservation",
    description:
      "Professional heritage conservation services that preserve history while embracing modern functionality and meeting contemporary standards.",
    icon: Building2,
    features: [
      "Historical research and analysis",
      "Conservation planning",
      "Restoration techniques",
      "Documentation and archiving",
      "Compliance with heritage guidelines",
      "Adaptive reuse strategies",
    ],
    benefits: [
      "Preservation of cultural heritage",
      "Modern functionality integration",
      "Regulatory compliance",
      "Enhanced property value",
    ],
  },
];

const process = [
  {
    step: "01",
    title: "Consultation",
    description: "Initial meeting to understand your vision, requirements, and project goals.",
  },
  {
    step: "02",
    title: "Concept Development",
    description: "Creating initial design concepts and presenting creative solutions tailored to your needs.",
  },
  {
    step: "03",
    title: "Design & Planning",
    description: "Detailed design development with comprehensive documentation and 3D visualizations.",
  },
  {
    step: "04",
    title: "Execution",
    description: "Project coordination, supervision, and quality control throughout the construction phase.",
  },
  {
    step: "05",
    title: "Completion",
    description: "Final inspection, handover, and post-project support to ensure your satisfaction.",
  },
];

export default function Services() {
  return (
    <div className="pt-16 md:pt-20">
      {/* Hero Section with Vortex */}
      <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        <Vortex
          backgroundColor="transparent"
          rangeY={800}
          particleCount={500}
          baseHue={178}
          className="flex items-center justify-center px-4 md:px-10 py-4 w-full h-full"
          containerClassName="w-full h-full bg-gradient-to-br from-gray-900 to-gray-800"
        >
          <div className="text-center z-10">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 font-heading text-white"
            >
              Our Services
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto"
            >
              Comprehensive architectural solutions tailored to meet your unique requirements
            </motion.p>
          </div>
        </Vortex>
      </section>

      {/* Services Details */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`grid md:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "md:order-2" : ""}>
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <service.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">
                    {service.title}
                  </h2>
                  <p className="text-gray-600 text-lg leading-relaxed mb-8">
                    {service.description}
                  </p>

                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-bold mb-4 font-heading flex items-center">
                        <FileText className="w-5 h-5 mr-2 text-primary" />
                        What We Deliver
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {service.features.map((feature, i) => (
                          <li key={i} className="flex items-start space-x-2">
                            <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                            <span className="text-gray-600 text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold mb-4 font-heading flex items-center">
                        <Lightbulb className="w-5 h-5 mr-2 text-primary" />
                        Key Benefits
                      </h3>
                      <ul className="space-y-2">
                        {service.benefits.map((benefit, i) => (
                          <li key={i} className="flex items-start space-x-2">
                            <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                            <span className="text-gray-600 text-sm">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className={index % 2 === 1 ? "md:order-1" : ""}>
                  <div className="relative">
                    <div className="aspect-square bg-gradient-to-br from-primary/20 to-primary/40 rounded-lg flex items-center justify-center">
                      <service.icon className="w-32 h-32 text-primary opacity-50" />
                    </div>
                    <div className="absolute -bottom-6 -right-6 w-full h-full border-4 border-primary/30 rounded-lg -z-10" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-heading">
              Our Process
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              A streamlined approach to bringing your vision to life
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {process.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative flex items-start space-x-6 mb-12 last:mb-0"
              >
                {/* Step Number */}
                <div className="flex-shrink-0 w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl font-heading">
                  {item.step}
                </div>

                {/* Content */}
                <div className="flex-1 pt-2">
                  <h3 className="text-2xl font-bold mb-2 font-heading">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Connector Line */}
                {index < process.length - 1 && (
                  <div className="absolute left-8 top-16 w-0.5 h-12 bg-primary/30" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-heading">
              Why Choose Our Services
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Experience the difference of working with dedicated professionals
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Users,
                title: "Expert Team",
                description:
                  "Skilled professionals with 15 years of combined experience in architectural design.",
              },
              {
                icon: Lightbulb,
                title: "Innovative Solutions",
                description:
                  "Creative approaches that blend aesthetics with functionality for optimal results.",
              },
              {
                icon: CheckCircle,
                title: "Quality Assurance",
                description:
                  "Rigorous quality control at every stage ensures exceptional outcomes.",
              },
              {
                icon: FileText,
                title: "Detailed Documentation",
                description:
                  "Comprehensive project documentation for clarity and transparency.",
              },
              {
                icon: Building2,
                title: "Project Management",
                description:
                  "End-to-end project coordination ensuring timely delivery and budget adherence.",
              },
              {
                icon: Users,
                title: "Client Collaboration",
                description:
                  "Your vision is at the heart of everything we do, with regular communication throughout.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow border border-primary/10"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3 font-heading">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary-dark text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-primary-light mb-8 max-w-2xl mx-auto">
              Contact us today to discuss your requirements and get a free consultation.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center px-8 py-4 bg-white text-primary rounded-md hover:bg-gray-100 transition-colors font-medium text-lg"
            >
              Get Started
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
