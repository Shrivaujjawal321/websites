"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Building2,
  Landmark,
  TreePine,
  Home,
  Building,
  Ruler,
  CheckCircle,
  ArrowRight
} from "lucide-react";
import Link from "next/link";

export default function ServicesPage() {
  const services = [
    {
      icon: <Building2 size={48} />,
      title: "Urban Planning",
      description: "Comprehensive urban planning solutions that balance growth with sustainability and livability.",
      features: [
        "Master planning and zoning",
        "Community development strategies",
        "Transportation and infrastructure planning",
        "Environmental impact assessments",
      ],
    },
    {
      icon: <Landmark size={48} />,
      title: "Architectural Design",
      description: "Innovative architectural solutions that blend aesthetics with functionality and sustainability.",
      features: [
        "Commercial and residential design",
        "Institutional buildings",
        "Historic preservation",
        "Interior architecture",
      ],
    },
    {
      icon: <TreePine size={48} />,
      title: "Landscape Design",
      description: "Creating beautiful, sustainable outdoor spaces that enhance urban environments.",
      features: [
        "Park and recreation design",
        "Green infrastructure",
        "Streetscape improvements",
        "Ecological restoration",
      ],
    },
    {
      icon: <Home size={48} />,
      title: "Residential Projects",
      description: "Custom residential design solutions that reflect your lifestyle and values.",
      features: [
        "Single-family homes",
        "Multi-family developments",
        "Luxury estates",
        "Sustainable housing",
      ],
    },
    {
      icon: <Building size={48} />,
      title: "Commercial Development",
      description: "Strategic planning and design for commercial spaces that drive business success.",
      features: [
        "Office buildings",
        "Retail centers",
        "Mixed-use developments",
        "Industrial facilities",
      ],
    },
    {
      icon: <Ruler size={48} />,
      title: "Consultation Services",
      description: "Expert guidance and strategic advice for all phases of urban development.",
      features: [
        "Feasibility studies",
        "Design review",
        "Project management",
        "Regulatory compliance",
      ],
    },
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-palatinate to-palatinate-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-philosopher font-bold mb-6">
              Our Services
            </h1>
            <p className="text-xl text-palatinate-100 font-exo">
              Comprehensive urban design solutions tailored to your unique needs and vision
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-white to-palatinate-50 p-8 rounded-lg border border-palatinate-100 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="text-palatinate mb-4 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-philosopher font-bold text-palatinate mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 font-exo mb-4">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-600 font-exo">
                      <CheckCircle size={20} className="text-palatinate-light flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gradient-to-br from-palatinate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-philosopher font-bold text-palatinate mb-4">
              Our Process
            </h2>
            <p className="text-gray-600 font-exo text-lg max-w-2xl mx-auto">
              A proven methodology that delivers exceptional results
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                number: "01",
                title: "Discovery",
                description: "We begin by understanding your vision, needs, and project goals through detailed consultations.",
              },
              {
                number: "02",
                title: "Analysis",
                description: "Comprehensive site analysis, feasibility studies, and strategic planning to inform our design.",
              },
              {
                number: "03",
                title: "Design",
                description: "Creative development of innovative solutions that balance aesthetics, function, and sustainability.",
              },
              {
                number: "04",
                title: "Delivery",
                description: "Meticulous execution and project management ensuring quality results on time and on budget.",
              },
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-6xl font-philosopher font-bold text-palatinate-200 mb-4">
                  {step.number}
                </div>
                <h3 className="text-2xl font-philosopher font-bold text-palatinate mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 font-exo">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-philosopher font-bold text-palatinate mb-6">
                Why Choose Sanjay Malhotra Urban Designers?
              </h2>
              <div className="space-y-4">
                {[
                  {
                    title: "Expertise & Experience",
                    description: "Over 20 years of proven success in urban design and planning across diverse project types.",
                  },
                  {
                    title: "Innovation & Creativity",
                    description: "We push boundaries with cutting-edge design solutions that set new industry standards.",
                  },
                  {
                    title: "Sustainable Approach",
                    description: "Environmental responsibility is at the core of every project we undertake.",
                  },
                  {
                    title: "Client-Centric Focus",
                    description: "Your vision guides our process, ensuring results that exceed expectations.",
                  },
                  {
                    title: "Award-Winning Quality",
                    description: "Our work has been recognized with numerous industry awards and accolades.",
                  },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex gap-4"
                  >
                    <CheckCircle className="text-palatinate flex-shrink-0 mt-1" size={24} />
                    <div>
                      <h3 className="text-lg font-philosopher font-bold text-palatinate mb-1">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 font-exo">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-palatinate to-palatinate-dark text-white p-8 rounded-lg"
            >
              <h3 className="text-3xl font-philosopher font-bold mb-6">
                Ready to Get Started?
              </h3>
              <p className="text-palatinate-100 font-exo mb-8">
                Let's discuss how we can bring your urban design vision to life.
                Our team is ready to help you create spaces that inspire and endure.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-palatinate-light" size={24} />
                  <span className="font-exo">Free initial consultation</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-palatinate-light" size={24} />
                  <span className="font-exo">Detailed project proposals</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-palatinate-light" size={24} />
                  <span className="font-exo">Transparent pricing</span>
                </div>
              </div>
              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 px-8 py-4 bg-white text-palatinate hover:bg-palatinate-50 transition duration-200 rounded-lg font-exo font-semibold"
              >
                Contact Us Today
                <ArrowRight size={20} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
