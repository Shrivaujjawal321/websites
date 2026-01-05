"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { AnimatedGridPattern } from "@/components/ui/animated-grid";
import { FileText, Eye, Wrench, CheckCircle, ArrowRight, Building, Home, Trees } from "lucide-react";

const services = [
  {
    title: "Healthcare Architecture",
    description: "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Skyline Associates.",
    icon: Building,
    color: "from-blue-500 to-cyan-500",
    features: [
      "Hospital & Clinic Design",
      "Medical Facility Planning",
      "Patient-Centric Layouts",
      "Regulatory Compliance",
    ],
  },
  {
    title: "Interior Architecture",
    description: "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Skyline Associates.",
    icon: Home,
    color: "from-purple-500 to-pink-500",
    features: [
      "Residential Interiors",
      "Commercial Spaces",
      "Space Planning",
      "Material Selection",
    ],
  },
  {
    title: "Landscape Architecture",
    description: "Design outdoor spaces that harmonize with architecture and enhance the natural environment.",
    icon: Trees,
    color: "from-green-500 to-emerald-500",
    features: [
      "Garden Design",
      "Urban Landscaping",
      "Sustainable Solutions",
      "Hardscape Integration",
    ],
  },
];

const processSteps = [
  {
    number: "01",
    title: "Consultation",
    description: "Understand your requirements, budget, and timeline",
    icon: FileText,
  },
  {
    number: "02",
    title: "Concept Development",
    description: "Create initial designs and options",
    icon: Eye,
  },
  {
    number: "03",
    title: "Design Development",
    description: "Refine selected concept with details",
    icon: Wrench,
  },
  {
    number: "04",
    title: "Documentation",
    description: "Prepare construction drawings and specs",
    icon: FileText,
  },
  {
    number: "05",
    title: "Execution Support",
    description: "Coordinate with contractors and supervise",
    icon: CheckCircle,
  },
];

const deliverables = [
  "Comprehensive design documentation",
  "3D visualizations and renderings",
  "Technical drawings and specifications",
  "Project coordination and supervision",
  "Post-completion support",
];

const stats = [
  { value: "29+", label: "Total Projects" },
  { value: "11", label: "Residential" },
  { value: "8", label: "Commercial" },
  { value: "5", label: "Institutional" },
  { value: "119395", label: "Total Sq.Ft" },
];

const approachPoints = [
  {
    title: "Client-Centric Design",
    description: "Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you.",
  },
  {
    title: "Technical Excellence",
    description: "Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline.",
  },
  {
    title: "Collaborative Process",
    description: "We believe in transparent communication and collaborative decision-making throughout the project lifecycle.",
  },
  {
    title: "Quality Assurance",
    description: "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.",
  },
];

export default function Services() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-iris-primary to-iris-dark text-white overflow-hidden">
        <AnimatedGridPattern className="absolute inset-0 opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-fahkwang text-5xl md:text-7xl font-bold mb-6">
              Our Services
            </h1>
            <p className="font-nunito text-xl md:text-2xl max-w-3xl mx-auto">
              From concept to completion, we deliver excellence at every stage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="font-nunito text-lg text-gray-700 max-w-4xl mx-auto">
              At Skyline Associates, we offer a complete range of architectural services tailored to meet diverse project requirements. With 11 years of experience and 29+ successful projects, our team delivers solutions that balance creativity, functionality, and sustainability.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl bg-white shadow-xl hover:shadow-2xl transition-all"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
                <div className="p-8">
                  <service.icon className="h-16 w-16 text-iris-primary mb-6 group-hover:scale-110 transition-transform" />
                  <h3 className="font-fahkwang text-2xl font-bold text-gray-900 mb-4">
                    {service.title}
                  </h3>
                  <p className="font-nunito text-gray-600 mb-6">
                    {service.description}
                  </p>
                  <div className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <CheckCircle className="h-5 w-5 text-iris-primary flex-shrink-0" />
                        <span className="font-nunito text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center font-nunito font-semibold text-iris-primary hover:text-iris-dark transition-colors"
                  >
                    Discuss Your Project
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white relative">
        <AnimatedGridPattern className="absolute inset-0 opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-fahkwang text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Process
            </h2>
            <p className="font-nunito text-xl text-gray-600">
              A systematic approach to bringing your vision to life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-white p-6 rounded-xl shadow-lg border border-iris-200 hover:shadow-xl transition-all h-full">
                  <div className="text-5xl font-fahkwang font-bold text-iris-primary/20 mb-4">
                    {step.number}
                  </div>
                  <step.icon className="h-10 w-10 text-iris-primary mb-4" />
                  <h3 className="font-fahkwang text-xl font-bold text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="font-nunito text-sm text-gray-600">
                    {step.description}
                  </p>
                </div>
                {index < processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-20">
                    <ArrowRight className="h-6 w-6 text-iris-primary" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Deliver */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-fahkwang text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              What We Deliver
            </h2>
            <p className="font-nunito text-xl text-gray-600">
              Comprehensive solutions for every aspect of your project
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {deliverables.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center space-x-4 bg-gradient-to-r from-iris-50 to-white p-4 rounded-xl border border-iris-200"
              >
                <CheckCircle className="h-6 w-6 text-iris-primary flex-shrink-0" />
                <span className="font-nunito text-gray-800">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-fahkwang text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Approach
            </h2>
            <p className="font-nunito text-xl text-gray-600">
              What makes us different
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {approachPoints.map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg border border-iris-200 hover:shadow-xl transition-all"
              >
                <h3 className="font-fahkwang text-2xl font-bold text-gray-900 mb-4">
                  {point.title}
                </h3>
                <p className="font-nunito text-gray-700 leading-relaxed">
                  {point.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-gradient-to-br from-iris-primary to-iris-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-fahkwang text-4xl font-bold mb-4">
              Project Statistics
            </h2>
            <p className="font-nunito text-xl text-iris-light">
              Our track record speaks for itself
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20"
              >
                <div className="font-fahkwang text-4xl font-bold mb-2">
                  {stat.value}
                </div>
                <div className="font-nunito text-sm text-iris-light">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-fahkwang text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Ready to Begin?
            </h2>
            <p className="font-nunito text-xl text-gray-600 mb-8">
              Tell us about your project and let's explore how we can help bring your vision to life.
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-iris-primary text-white px-10 py-4 rounded-lg font-nunito font-bold text-lg hover:bg-iris-dark transition-colors shadow-xl"
              >
                Get a Free Consultation
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
