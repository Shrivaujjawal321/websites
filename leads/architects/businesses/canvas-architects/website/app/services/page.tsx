"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Leaf, Trees, Building2, Home, ArrowRight, CheckCircle } from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      icon: <Leaf size={48} />,
      title: "Sustainable Architecture",
      description:
        "Professional sustainable architecture services delivered with expertise, innovation, and attention to detail that defines Canvas Architects.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
      ],
    },
    {
      icon: <Trees size={48} />,
      title: "Landscape Architecture",
      description:
        "Professional landscape architecture services delivered with expertise, innovation, and attention to detail that defines Canvas Architects.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
      ],
    },
    {
      icon: <Building2 size={48} />,
      title: "Healthcare Architecture",
      description:
        "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Canvas Architects.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
      ],
    },
    {
      icon: <Home size={48} />,
      title: "Residential Design",
      description:
        "Professional residential design services delivered with expertise, innovation, and attention to detail that defines Canvas Architects.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
      ],
    },
  ];

  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-forest-50">
        <div className="container-custom">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl font-bold text-center mb-6 text-forest-900"
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-sans text-xl text-center text-forest-700 max-w-3xl mx-auto"
          >
            Comprehensive architectural services tailored to meet your unique requirements
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="border border-forest-200 p-8 rounded-lg hover:border-forest-500 hover:shadow-lg transition-all duration-300"
              >
                <div className="text-forest-600 mb-4">{service.icon}</div>
                <h3 className="font-serif text-2xl font-bold mb-4 text-forest-900">{service.title}</h3>
                <p className="font-sans text-forest-700 mb-6 leading-relaxed">{service.description}</p>

                <h4 className="font-sans font-semibold text-lg mb-3 text-forest-900">What We Deliver</h4>
                <ul className="space-y-2">
                  {service.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-forest-600 mt-0.5 flex-shrink-0" />
                      <span className="font-sans text-forest-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-forest-900 text-white">
        <div className="container-custom text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl font-bold mb-6"
          >
            Start Your Project Today
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-sans text-xl mb-8 text-forest-100"
          >
            Contact us to discuss your requirements and get a free consultation.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-forest-900 px-8 py-3 rounded-lg font-sans font-semibold hover:bg-forest-50 transition-colors"
            >
              Contact Us
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
