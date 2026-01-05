"use client";

import { motion } from "framer-motion";
import { Home, Building2, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: <Home />,
    title: "Interior Architecture",
    description: "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Vikram Mehta Space Designers.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Material selection and specification",
      "Custom furniture and fixture design",
    ],
  },
  {
    icon: <Building2 />,
    title: "Residential Design",
    description: "Professional residential design services delivered with expertise, innovation, and attention to detail that defines Vikram Mehta Space Designers.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Sustainable design integration",
      "Landscape and outdoor space planning",
    ],
  },
];

export default function Services() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-ebony-800 to-ebony-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,.05)_25%,rgba(255,255,255,.05)_50%,transparent_50%,transparent_75%,rgba(255,255,255,.05)_75%,rgba(255,255,255,.05))] bg-[length:60px_60px]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6">
              Our Services
            </h1>
            <p className="font-sans text-xl md:text-2xl text-ebony-100">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-ebony-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-ebony-900 mb-4">
              Our Process
            </h2>
            <p className="font-sans text-xl text-ebony-600 max-w-2xl mx-auto">
              A systematic approach to delivering exceptional results
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <ProcessStep key={index} {...step} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-ebony-800 to-ebony-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
              Start Your Project Today
            </h2>
            <p className="font-sans text-xl text-ebony-200 mb-8 max-w-2xl mx-auto">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-white text-ebony-900 hover:bg-ebony-50 font-sans">
                Contact Us
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function ServiceCard({ icon, title, description, features, index }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
    >
      <div className="inline-flex items-center justify-center w-16 h-16 bg-ebony-100 text-ebony-700 rounded-full mb-6">
        {React.cloneElement(icon, { size: 32 })}
      </div>
      <h3 className="font-serif text-3xl font-bold text-ebony-900 mb-4">{title}</h3>
      <p className="font-sans text-lg text-ebony-700 mb-6">{description}</p>

      <h4 className="font-sans font-semibold text-lg text-ebony-800 mb-4">What We Deliver</h4>
      <ul className="space-y-3">
        {features.map((feature: string, idx: number) => (
          <li key={idx} className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-ebony-600 mt-0.5 flex-shrink-0" />
            <span className="font-sans text-ebony-700">{feature}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function ProcessStep({ number, title, description, index }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="text-center"
    >
      <div className="inline-flex items-center justify-center w-16 h-16 bg-ebony-900 text-white rounded-full font-serif text-2xl font-bold mb-4">
        {number}
      </div>
      <h3 className="font-serif text-xl font-bold text-ebony-900 mb-2">{title}</h3>
      <p className="font-sans text-ebony-600">{description}</p>
    </motion.div>
  );
}

const processSteps = [
  {
    number: "1",
    title: "Consultation",
    description: "We meet to understand your vision, requirements, and project goals",
  },
  {
    number: "2",
    title: "Concept Design",
    description: "Our team develops initial concepts and design proposals for your review",
  },
  {
    number: "3",
    title: "Development",
    description: "We refine the design, create detailed plans, and finalize specifications",
  },
  {
    number: "4",
    title: "Execution",
    description: "We oversee implementation, ensuring quality and adherence to design",
  },
];
