"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  Building2,
  Ruler,
  Users,
  FileText,
  Eye,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

export default function ServicesPage() {
  const services = [
    {
      title: "Educational Spaces",
      description:
        "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Blueprint Architects.",
      icon: <Building2 className="text-cobalt-500" size={48} />,
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
      ],
    },
    {
      title: "Healthcare Architecture",
      description:
        "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Blueprint Architects.",
      icon: <Building2 className="text-cobalt-500" size={48} />,
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
      ],
    },
  ];

  const processSteps = [
    {
      icon: <Users className="text-cobalt-500" size={32} />,
      title: "Consultation",
      description:
        "We begin by understanding your vision, requirements, and constraints",
    },
    {
      icon: <Ruler className="text-cobalt-500" size={32} />,
      title: "Design Development",
      description:
        "Our team creates detailed designs that bring your vision to life",
    },
    {
      icon: <Eye className="text-cobalt-500" size={32} />,
      title: "Visualization",
      description:
        "We provide 3D renderings and walkthroughs for your approval",
    },
    {
      icon: <FileText className="text-cobalt-500" size={32} />,
      title: "Documentation",
      description:
        "Complete technical drawings and specifications for construction",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-navy-50 to-cobalt-50">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-navy-900 mb-6">
              Our Services
            </h1>
            <p className="font-sans text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Comprehensive architectural services tailored to meet your unique
              requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-navy-50 to-cobalt-50 rounded-2xl p-8 md:p-12 border border-navy-200"
              >
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className="flex-shrink-0">{service.icon}</div>
                  <div className="flex-grow">
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                      {service.title}
                    </h2>
                    <p className="font-sans text-lg text-gray-700 mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    <div className="mb-6">
                      <h3 className="font-serif text-xl font-bold text-navy-900 mb-4">
                        What We Deliver
                      </h3>
                      <ul className="space-y-3">
                        {service.deliverables.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-3 font-sans text-base text-gray-700"
                          >
                            <div className="w-2 h-2 bg-cobalt-500 rounded-full mt-2 flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gradient-to-br from-navy-900 via-navy-800 to-cobalt-900 text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Our Process
            </h2>
            <p className="font-sans text-xl text-gray-300 max-w-2xl mx-auto">
              A systematic approach to delivering exceptional architectural
              solutions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20 hover:bg-white/20 transition-colors duration-300"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4">{step.icon}</div>
                  <div className="font-serif text-2xl font-bold mb-2">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <h3 className="font-serif text-xl font-bold mb-3">
                    {step.title}
                  </h3>
                  <p className="font-sans text-sm text-gray-300">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-navy-900 mb-4">
              Why Choose Us
            </h2>
            <p className="font-sans text-lg text-gray-600 max-w-2xl mx-auto">
              Experience the difference of working with dedicated professionals
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "18 Years of Experience",
                description:
                  "Nearly two decades of architectural excellence in Dwarka and beyond",
              },
              {
                title: "Expert Team",
                description:
                  "13 professional team members dedicated to your project",
              },
              {
                title: "Proven Track Record",
                description:
                  "57+ successfully completed projects across various domains",
              },
              {
                title: "Sustainable Design",
                description:
                  "Environmental responsibility integrated into every project",
              },
              {
                title: "Client-Focused",
                description:
                  "Your vision and satisfaction are our top priorities",
              },
              {
                title: "Quality Assurance",
                description:
                  "Meticulous attention to detail at every stage of development",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-navy-50 to-cobalt-50 p-6 rounded-xl border border-navy-200"
              >
                <h3 className="font-serif text-xl font-bold text-navy-900 mb-3">
                  {item.title}
                </h3>
                <p className="font-sans text-base text-gray-700">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-navy-50 to-cobalt-50">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-navy-900 mb-6">
              Start Your Project Today
            </h2>
            <p className="font-sans text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-cobalt-500 hover:bg-cobalt-600 text-white font-semibold px-8 py-6 text-lg"
              >
                Contact Us
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
