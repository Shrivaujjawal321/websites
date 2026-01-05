"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Building2, Heart, TreePine, Store, ArrowRight, CheckCircle } from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Residential Design",
    description: "Transform your living spaces with thoughtful residential architecture that balances aesthetics, functionality, and your unique lifestyle needs.",
    features: [
      "Custom home design",
      "Luxury villa architecture",
      "Apartment renovations",
      "Interior space planning",
      "Sustainable residential solutions",
    ],
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
  },
  {
    icon: Heart,
    title: "Healthcare Architecture",
    description: "Professional healthcare architecture services delivered with expertise and attention to detail.",
    features: [
      "Hospital design",
      "Clinic planning",
      "Medical facility architecture",
      "Patient-centric spaces",
      "Healthcare infrastructure",
    ],
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop",
  },
  {
    icon: TreePine,
    title: "Landscape Architecture",
    description: "Design outdoor spaces that harmonize with architecture and enhance the natural environment.",
    features: [
      "Garden design",
      "Urban landscaping",
      "Public park planning",
      "Sustainable landscapes",
      "Outdoor living spaces",
    ],
    image: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800&h=600&fit=crop",
  },
  {
    icon: Store,
    title: "Commercial Spaces",
    description: "Create dynamic commercial environments that inspire productivity and reflect corporate values.",
    features: [
      "Office design",
      "Retail architecture",
      "Commercial complex planning",
      "Corporate interiors",
      "Mixed-use developments",
    ],
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
  },
];

const process = [
  {
    step: "01",
    title: "Consultation",
    description: "We begin with understanding your vision, requirements, and budget through detailed discussions.",
  },
  {
    step: "02",
    title: "Concept Design",
    description: "Our team develops initial concepts and design proposals tailored to your needs.",
  },
  {
    step: "03",
    title: "Development",
    description: "We refine the design, create detailed drawings, and finalize all specifications.",
  },
  {
    step: "04",
    title: "Documentation",
    description: "Complete construction documentation and necessary approvals are prepared.",
  },
  {
    step: "05",
    title: "Execution",
    description: "We oversee the construction process to ensure quality and adherence to design.",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-byzantium-900 via-byzantium-800 to-byzantium-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-italiana text-5xl md:text-7xl mb-6">
              Our Services
            </h1>
            <p className="text-xl text-byzantium-100 max-w-3xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Detail Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="relative overflow-hidden rounded-lg aspect-[4/3]">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </div>

                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="w-16 h-16 bg-byzantium-100 rounded-full flex items-center justify-center mb-6">
                    <service.icon className="text-byzantium-500" size={32} />
                  </div>
                  <h2 className="font-italiana text-4xl text-byzantium-900 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-3">
                        <CheckCircle className="text-byzantium-500 flex-shrink-0" size={20} />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-byzantium-600 hover:text-byzantium-700 font-karla font-medium group"
                  >
                    Get Started
                    <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-italiana text-4xl md:text-5xl text-byzantium-900 mb-4">
              Our Process
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A structured approach to bring your vision to life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {process.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-white p-6 rounded-lg border border-gray-200 hover:border-byzantium-500 hover:shadow-lg transition-all duration-300 h-full">
                  <div className="font-italiana text-5xl text-byzantium-200 mb-4">
                    {step.step}
                  </div>
                  <h3 className="font-italiana text-xl text-byzantium-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="text-byzantium-300" size={24} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-italiana text-4xl md:text-5xl text-byzantium-900 mb-4">
              Why Choose Us
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Expert Team",
                description: "15 dedicated professionals including 2 licensed architects with extensive experience in diverse projects.",
              },
              {
                title: "Quality Assurance",
                description: "Rigorous quality control at every stage ensures your project meets the highest standards.",
              },
              {
                title: "Sustainable Approach",
                description: "We prioritize environmentally conscious design that respects both nature and culture.",
              },
              {
                title: "Client Collaboration",
                description: "Your vision drives our design. We work closely with you throughout the entire process.",
              },
              {
                title: "Proven Track Record",
                description: "101+ successful projects across 274,549 sq.ft demonstrate our capability and reliability.",
              },
              {
                title: "Award-Winning Design",
                description: "Recognized with 2 prestigious industry awards for excellence and innovation.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-byzantium-50 p-6 rounded-lg"
              >
                <h3 className="font-italiana text-xl text-byzantium-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-byzantium-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-italiana text-4xl md:text-5xl mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-byzantium-100 mb-8">
              Let's discuss how we can bring your architectural vision to life
            </p>
            <Link
              href="/contact"
              className="bg-white text-byzantium-900 px-8 py-4 rounded-md hover:bg-gray-100 transition-colors duration-200 font-karla font-medium inline-flex items-center gap-2 group"
            >
              Schedule a Consultation
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
