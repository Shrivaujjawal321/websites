"use client";

import { motion } from "framer-motion";
import { Building2, Home, Users, Landmark, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Services() {
  const services = [
    {
      icon: Landmark,
      title: "Heritage Conservation",
      description:
        "Professional heritage conservation services delivered with expertise, innovation, and attention to detail that defines Sanjay Verma Architectural Services.",
      features: [
        "Historical building restoration",
        "Adaptive reuse strategies",
        "Conservation documentation",
        "Period-appropriate materials",
        "Regulatory compliance",
        "Structural assessment",
      ],
    },
    {
      icon: Home,
      title: "Residential Design",
      description:
        "Professional residential design services delivered with expertise, innovation, and attention to detail that defines Sanjay Verma Architectural Services.",
      features: [
        "Custom home design",
        "Interior space planning",
        "Sustainable living solutions",
        "Luxury villa architecture",
        "Renovation and additions",
        "Landscape integration",
      ],
    },
    {
      icon: Building2,
      title: "Commercial Spaces",
      description:
        "Professional commercial spaces services delivered with expertise, innovation, and attention to detail that defines Sanjay Verma Architectural Services.",
      features: [
        "Office building design",
        "Retail space planning",
        "Mixed-use developments",
        "Brand-focused architecture",
        "Efficient space utilization",
        "Accessibility compliance",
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
      title: "Design Concept",
      description: "Development of conceptual designs and preliminary plans for your approval.",
    },
    {
      step: "03",
      title: "Detailed Planning",
      description: "Comprehensive design documentation including 3D visualizations and renderings.",
    },
    {
      step: "04",
      title: "Execution",
      description: "Project coordination and supervision to ensure quality and timely delivery.",
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-payne-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-neuton font-bold text-payne-dark mb-6">
              Our Services
            </h1>
            <p className="text-xl text-payne-700 max-w-3xl mx-auto font-chivo">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="w-16 h-16 bg-payne-primary/10 rounded-full flex items-center justify-center mb-6">
                    <service.icon className="text-payne-primary" size={32} />
                  </div>
                  <h2 className="text-4xl font-neuton font-bold text-payne-dark mb-6">
                    {service.title}
                  </h2>
                  <p className="text-lg text-payne-700 mb-8 font-chivo">{service.description}</p>
                  <h3 className="text-xl font-neuton font-bold text-payne-dark mb-4">
                    What We Deliver
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start space-x-2">
                        <CheckCircle2 className="text-payne-primary flex-shrink-0 mt-1" size={20} />
                        <span className="text-payne-700 font-chivo">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="bg-payne-dark/5 rounded-2xl p-12 border border-payne-200">
                    <div className="aspect-square bg-gradient-to-br from-payne-primary to-payne-dark rounded-xl flex items-center justify-center">
                      <service.icon className="text-white" size={120} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-payne-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-neuton font-bold text-payne-dark mb-4">
              Our Process
            </h2>
            <p className="text-xl text-payne-700 max-w-2xl mx-auto font-chivo">
              A streamlined approach to bringing your vision to life
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-payne-200"
              >
                <div className="text-5xl font-neuton font-bold text-payne-primary/20 mb-4">
                  {item.step}
                </div>
                <h3 className="text-2xl font-neuton font-bold text-payne-dark mb-4">
                  {item.title}
                </h3>
                <p className="text-payne-700 font-chivo">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-neuton font-bold text-payne-dark mb-4">
              Additional Services
            </h2>
            <p className="text-xl text-payne-700 max-w-2xl mx-auto font-chivo">
              Comprehensive solutions for all your architectural needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              "3D Visualization & Renderings",
              "Interior Design",
              "Urban Planning",
              "Project Management",
              "Building Permits & Approvals",
              "Sustainable Design Consulting",
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start space-x-3 p-6 bg-payne-50 rounded-lg border border-payne-200 hover:bg-white hover:shadow-md transition-all duration-300"
              >
                <CheckCircle2 className="text-payne-primary flex-shrink-0 mt-1" size={24} />
                <span className="text-lg text-payne-700 font-chivo">{service}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-payne-dark text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-neuton font-bold mb-6">
              Start Your Project Today
            </h2>
            <p className="text-xl text-payne-200 mb-10 max-w-2xl mx-auto font-chivo">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center bg-payne-light text-payne-dark px-8 py-4 rounded-lg hover:bg-white transition-colors font-chivo font-semibold shadow-lg hover:shadow-xl group"
            >
              Contact Us
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
