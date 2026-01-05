"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Building2, Hotel, HeartPulse, CheckCircle2, Users, Clock, TrendingUp } from "lucide-react";
import { AnimatedGrid } from "@/components/ui/animated-grid";

export default function ServicesPage() {
  const services = [
    {
      icon: Building2,
      title: "Heritage Conservation",
      description: "Preserve architectural heritage while adapting historic structures for contemporary use and relevance.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      idealFor: "Property owners of historic buildings and conservation bodies",
    },
    {
      icon: Hotel,
      title: "Hospitality Design",
      description: "Create memorable hospitality experiences through architecture that delights guests and drives business.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      idealFor: "Clients seeking professional hospitality design solutions",
    },
    {
      icon: HeartPulse,
      title: "Healthcare Architecture",
      description: "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      idealFor: "Clients seeking professional healthcare architecture solutions",
    },
  ];

  const process = [
    {
      step: "01",
      title: "Consultation",
      description: "Understand your requirements, budget, and timeline",
    },
    {
      step: "02",
      title: "Concept Development",
      description: "Create initial designs and options",
    },
    {
      step: "03",
      title: "Design Development",
      description: "Refine selected concept with details",
    },
    {
      step: "04",
      title: "Documentation",
      description: "Prepare construction drawings and specs",
    },
    {
      step: "05",
      title: "Execution Support",
      description: "Coordinate with contractors and supervise",
    },
  ];

  const approach = [
    {
      icon: Users,
      title: "Client-Centric Design",
      description: "Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you.",
    },
    {
      icon: TrendingUp,
      title: "Technical Excellence",
      description: "Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline.",
    },
    {
      icon: Users,
      title: "Collaborative Process",
      description: "We believe in transparent communication and collaborative decision-making throughout the project lifecycle.",
    },
    {
      icon: CheckCircle2,
      title: "Quality Assurance",
      description: "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.",
    },
  ];

  const stats = [
    { label: "Total Projects", value: "132+" },
    { label: "Residential", value: "52" },
    { label: "Commercial", value: "39" },
    { label: "Institutional", value: "26" },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-earth-900">
        <AnimatedGrid className="opacity-30" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-heading text-5xl md:text-7xl text-white mb-6">
              Comprehensive Architectural Services
            </h1>
            <p className="text-xl md:text-2xl text-earth-200 max-w-3xl mx-auto">
              From concept to completion, we deliver excellence at every stage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <p className="text-lg text-earth-700 leading-relaxed">
              At Deepa Jain Architecture Studio, we offer a complete range of architectural services tailored to
              meet diverse project requirements. With 10 years of experience and 132+ successful projects, our team
              delivers solutions that balance creativity, functionality, and sustainability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-24 bg-earth-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="max-w-6xl mx-auto"
              >
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  <div>
                    <div className="bg-rust-500 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                    <h2 className="font-heading text-4xl md:text-5xl text-earth-900 mb-4">
                      {service.title}
                    </h2>
                    <p className="text-lg text-earth-700 mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    <div className="bg-rust-100 text-rust-900 px-4 py-2 rounded-lg inline-block mb-6">
                      <p className="text-sm font-medium">Ideal For: {service.idealFor}</p>
                    </div>
                    <Link
                      href="/contact/"
                      className="inline-flex items-center space-x-2 bg-rust-600 hover:bg-rust-700 text-white px-6 py-3 rounded-full font-medium transition-all duration-300"
                    >
                      <span>Discuss Your {service.title} Project</span>
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                  <div className="bg-white p-8 rounded-2xl shadow-lg">
                    <h3 className="font-heading text-2xl text-earth-900 mb-6">What We Deliver</h3>
                    <ul className="space-y-3">
                      {service.deliverables.map((item, i) => (
                        <li key={i} className="flex items-start space-x-3">
                          <CheckCircle2 className="w-5 h-5 text-rust-600 flex-shrink-0 mt-1" />
                          <span className="text-earth-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-earth-900 mb-4">Our Process</h2>
            <p className="text-xl text-earth-700 max-w-2xl mx-auto">
              A systematic approach that ensures excellence at every stage
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start space-x-6 mb-8 last:mb-0"
              >
                <div className="bg-rust-600 text-white w-16 h-16 rounded-full flex items-center justify-center font-heading text-xl flex-shrink-0">
                  {item.step}
                </div>
                <div className="flex-grow pt-3">
                  <h3 className="font-heading text-2xl text-earth-900 mb-2">{item.title}</h3>
                  <p className="text-earth-700">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-24 bg-rust-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-earth-900 mb-4">Our Approach</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {approach.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-md"
              >
                <div className="bg-rust-100 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                  <item.icon className="w-7 h-7 text-rust-600" />
                </div>
                <h3 className="font-heading text-2xl text-earth-900 mb-3">{item.title}</h3>
                <p className="text-earth-700 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-rust-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-3xl md:text-4xl mb-2">Project Statistics</h2>
            <p className="text-rust-200">Total Area: 380,691 sq.ft</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="font-heading text-5xl mb-2">{stat.value}</div>
                <div className="text-rust-100">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-earth-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="font-heading text-4xl md:text-5xl mb-6">Ready to Begin?</h2>
            <p className="text-xl text-earth-200 mb-10">
              Tell us about your project and let's explore how we can help bring your vision to life.
            </p>
            <Link
              href="/contact/"
              className="inline-flex items-center space-x-2 bg-rust-600 hover:bg-rust-700 text-white px-10 py-5 rounded-full font-medium text-xl transition-all duration-300 shadow-2xl hover:scale-105"
            >
              <span>Get a Free Consultation</span>
              <ArrowRight size={24} />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
