"use client";

import { motion } from "framer-motion";
import { Boxes } from "@/components/ui/background-boxes";
import { Building2, Lightbulb, CheckCircle2, ArrowRight, Users, Clock, Award, TrendingUp } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const services = [
  {
    title: "Commercial Spaces",
    icon: Building2,
    description: "Create dynamic commercial environments that inspire productivity and reflect corporate values.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Technical drawings and specifications",
      "Project coordination and supervision",
      "Post-completion support",
    ],
    process: [
      { step: "Consultation", desc: "Understand your requirements, budget, and timeline" },
      { step: "Concept Development", desc: "Create initial designs and options" },
      { step: "Design Development", desc: "Refine selected concept with details" },
      { step: "Documentation", desc: "Prepare construction drawings and specs" },
      { step: "Execution Support", desc: "Coordinate with contractors and supervise" },
    ],
    ideal: "Businesses seeking functional, brand-aligned workspaces",
  },
  {
    title: "Interior Architecture",
    icon: Lightbulb,
    description: "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Silhouette Architects.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Technical drawings and specifications",
      "Project coordination and supervision",
      "Post-completion support",
    ],
    process: [
      { step: "Consultation", desc: "Understand your requirements, budget, and timeline" },
      { step: "Concept Development", desc: "Create initial designs and options" },
      { step: "Design Development", desc: "Refine selected concept with details" },
      { step: "Documentation", desc: "Prepare construction drawings and specs" },
      { step: "Execution Support", desc: "Coordinate with contractors and supervise" },
    ],
    ideal: "Clients wanting cohesive interior solutions for any space type",
  },
];

const approach = [
  {
    icon: Users,
    title: "Client-Centric Design",
    description: "Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you.",
  },
  {
    icon: Award,
    title: "Technical Excellence",
    description: "Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline.",
  },
  {
    icon: TrendingUp,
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
  { label: "Total Projects", value: "41+" },
  { label: "Residential", value: "16" },
  { label: "Commercial", value: "12" },
  { label: "Institutional", value: "8" },
];

export default function Services() {
  return (
    <div className="pt-20">
      {/* Hero Section with Background Boxes */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-primary">
        <div className="absolute inset-0 w-full h-full bg-primary z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />

        <div className="container mx-auto px-4 md:px-6 relative z-30">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center text-white"
          >
            <h1 className={cn("font-heading text-5xl md:text-7xl font-bold mb-6")}>
              Comprehensive Architectural Services
            </h1>
            <p className="font-body text-xl md:text-2xl text-white/90">
              From concept to completion, we deliver excellence at every stage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <p className="font-body text-lg text-primary/80 leading-relaxed">
              At Silhouette Architects, we offer a complete range of architectural services
              tailored to meet diverse project requirements. With 22 years of experience and
              41+ successful projects, our team delivers solutions that balance creativity,
              functionality, and sustainability.
            </p>
          </motion.div>

          {/* Service Cards */}
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-3xl p-8 md:p-12"
              >
                <div className="grid md:grid-cols-2 gap-12">
                  {/* Left Column */}
                  <div>
                    <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-6">
                      <service.icon className="text-white" size={32} />
                    </div>
                    <h2 className="font-heading text-4xl font-bold text-primary mb-4">
                      {service.title}
                    </h2>
                    <p className="font-body text-lg text-primary/80 leading-relaxed mb-8">
                      {service.description}
                    </p>

                    <div className="mb-8">
                      <h3 className="font-heading text-xl font-bold text-primary mb-4">
                        What We Deliver
                      </h3>
                      <ul className="space-y-3">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <CheckCircle2 className="text-primary flex-shrink-0 mt-0.5" size={20} />
                            <span className="font-body text-primary/80">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-6 bg-white/50 rounded-xl">
                      <h4 className="font-heading text-lg font-bold text-primary mb-2">
                        Ideal For
                      </h4>
                      <p className="font-body text-primary/80">{service.ideal}</p>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-primary mb-6">
                      Our Process
                    </h3>
                    <div className="space-y-6">
                      {service.process.map((step, idx) => (
                        <div key={idx} className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-heading font-bold">
                            {idx + 1}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-heading text-lg font-bold text-primary mb-1">
                              {step.step}
                            </h4>
                            <p className="font-body text-primary/70">{step.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <Link
                      href="/contact"
                      className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-body font-semibold hover:bg-primary/90 transition-colors"
                    >
                      Discuss Your {service.title} Project
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-24 bg-gradient-to-b from-primary/5 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-4">
              Our Approach
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {approach.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center mb-6">
                  <item.icon className="text-white" size={28} />
                </div>
                <h3 className="font-heading text-2xl font-bold text-primary mb-4">
                  {item.title}
                </h3>
                <p className="font-body text-primary/80 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-24 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Project Statistics
            </h2>
            <p className="font-body text-xl text-white/90">
              Total Area: 360,780 sq.ft
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="font-heading text-5xl md:text-6xl font-bold mb-2">
                  {stat.value}
                </div>
                <div className="font-body text-sm md:text-base text-white/80">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary-dark to-primary text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              Ready to Begin?
            </h2>
            <p className="font-body text-xl text-white/90 mb-10">
              Tell us about your project and let's explore how we can help bring your vision to life.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary rounded-lg font-body text-lg font-semibold hover:bg-white/90 transition-colors"
            >
              Get a Free Consultation
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
