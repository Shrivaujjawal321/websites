"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Building2, ShieldCheck, Leaf, MapPin, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Services() {
  const services = [
    {
      icon: Building2,
      title: "Commercial Spaces",
      description: "Professional commercial spaces services delivered with expertise, innovation, and attention to detail that defines Raj Verma Space Designers.",
      features: [
        "Office complexes and corporate headquarters",
        "Retail spaces and shopping centers",
        "Hospitality and restaurant design",
        "Mixed-use commercial developments"
      ],
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Regulatory compliance and approvals"
      ]
    },
    {
      icon: ShieldCheck,
      title: "Heritage Conservation",
      description: "Professional heritage conservation services delivered with expertise, innovation, and attention to detail that defines Raj Verma Space Designers.",
      features: [
        "Historical building restoration",
        "Heritage site documentation",
        "Adaptive reuse projects",
        "Cultural preservation planning"
      ],
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Heritage compliance reports"
      ]
    },
    {
      icon: Leaf,
      title: "Sustainable Architecture",
      description: "Professional sustainable architecture services delivered with expertise, innovation, and attention to detail that defines Raj Verma Space Designers.",
      features: [
        "Green building design",
        "Energy-efficient solutions",
        "Renewable energy integration",
        "Sustainable material selection"
      ],
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Sustainability certifications"
      ]
    },
    {
      icon: MapPin,
      title: "Urban Planning",
      description: "Professional urban planning services delivered with expertise, innovation, and attention to detail that defines Raj Verma Space Designers.",
      features: [
        "Master planning and zoning",
        "Community development",
        "Infrastructure planning",
        "Smart city solutions"
      ],
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Urban development strategies"
      ]
    },
  ];

  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-primary-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(90,128,128,0.3),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(90,128,128,0.2),transparent_50%)]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-primary-light via-foreground to-primary-light">
              Our Services
            </h1>
            <p className="text-xl text-foreground/80 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to meet your unique requirements.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-2xl mb-6">
                    <service.icon className="text-primary-light" size={48} />
                  </div>

                  <h2 className="text-4xl font-heading font-bold mb-4 text-primary-light">
                    {service.title}
                  </h2>

                  <p className="text-foreground/80 text-lg mb-6">
                    {service.description}
                  </p>

                  <div className="mb-8">
                    <h3 className="text-xl font-heading font-bold mb-4 text-foreground">
                      What We Offer
                    </h3>
                    <ul className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start">
                          <CheckCircle2 className="text-primary-light mr-3 mt-1 flex-shrink-0" size={20} />
                          <span className="text-foreground/70">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link href="/contact">
                    <Button variant="default" size="lg" className="group">
                      Get Started
                      <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                    </Button>
                  </Link>
                </div>

                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="bg-primary-dark/50 backdrop-blur-sm border border-primary/20 rounded-2xl p-8 hover:border-primary-light transition-all duration-300">
                    <h3 className="text-2xl font-heading font-bold mb-6 text-foreground">
                      What We Deliver
                    </h3>
                    <ul className="space-y-4">
                      {service.deliverables.map((deliverable, idx) => (
                        <li key={idx} className="flex items-start">
                          <div className="w-2 h-2 bg-primary-light rounded-full mr-3 mt-2 flex-shrink-0" />
                          <span className="text-foreground/70">{deliverable}</span>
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

      {/* Process Section */}
      <section className="py-24 bg-primary-dark">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-primary-light">
              Our Process
            </h2>
            <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
              A streamlined approach to bring your vision to life
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Consultation", description: "Understanding your vision and requirements" },
              { step: "02", title: "Design", description: "Creating innovative architectural solutions" },
              { step: "03", title: "Development", description: "Detailed planning and documentation" },
              { step: "04", title: "Execution", description: "Bringing the design to reality" },
            ].map((phase, index) => (
              <motion.div
                key={phase.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="text-6xl font-heading font-bold text-primary/20 mb-4">
                  {phase.step}
                </div>
                <h3 className="text-2xl font-heading font-bold mb-3 text-foreground">
                  {phase.title}
                </h3>
                <p className="text-foreground/70">
                  {phase.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-white">
              Start Your Project Today
            </h2>
            <p className="text-white/90 text-lg mb-8">
              Contact us to discuss your requirements and get a free consultation.
            </p>
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-foreground">
                Contact Us
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
