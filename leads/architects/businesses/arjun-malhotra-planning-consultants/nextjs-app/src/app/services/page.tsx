"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Building2, CheckCircle } from 'lucide-react';

export default function Services() {
  const services = [
    {
      title: 'Urban Planning',
      description: 'Professional urban planning services delivered with expertise, innovation, and attention to detail that defines Arjun Malhotra Planning Consultants.',
      icon: Building2,
      deliverables: [
        'Comprehensive design documentation',
        '3D visualizations and renderings',
        'Project coordination and supervision',
      ],
    },
    {
      title: 'Healthcare Architecture',
      description: 'Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Arjun Malhotra Planning Consultants.',
      icon: Building2,
      deliverables: [
        'Comprehensive design documentation',
        '3D visualizations and renderings',
        'Project coordination and supervision',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-fuchsia-50 to-magenta-50">
      {/* Hero Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6 bg-gradient-to-r from-fuchsia-600 to-magenta-600 bg-clip-text text-transparent">
              Our Services
            </h1>
            <p className="text-xl text-gray-700">
              Comprehensive architectural services tailored to meet your unique requirements.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="bg-white rounded-2xl shadow-xl p-8 border border-fuchsia-100 hover:shadow-2xl transition-shadow duration-300"
              >
                <service.icon className="w-16 h-16 text-fuchsia-600 mb-6" />
                <h2 className="text-3xl font-display font-bold mb-4 text-gray-900">
                  {service.title}
                </h2>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <h3 className="text-xl font-display font-bold mb-4 text-fuchsia-600">
                  What We Deliver
                </h3>
                <ul className="space-y-3">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-fuchsia-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold mb-6 text-gray-900">
              Our Process
            </h2>
            <p className="text-lg text-gray-700">
              We follow a systematic approach to ensure your project's success
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {['Consultation', 'Design', 'Development', 'Delivery'].map((step, index) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-fuchsia-600 to-magenta-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {index + 1}
                </div>
                <h3 className="text-xl font-display font-bold text-gray-900">
                  {step}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-fuchsia-600 via-magenta-600 to-fuchsia-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Start Your Project Today
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Contact us to discuss your requirements and get a free consultation.
            </p>
            <Link
              href="/contact/"
              className="inline-block px-8 py-4 bg-white text-fuchsia-600 font-body font-semibold rounded-full hover:scale-105 transition-all duration-300"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
