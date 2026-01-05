"use client";

import { motion } from "framer-motion";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { Building2, Paintbrush, Map, Store, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Services() {
  const services = [
    {
      icon: Building2,
      title: "Residential Design",
      description:
        "Professional residential design services delivered with expertise, innovation, and attention to detail that defines Amit Bhatia Building Designers.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Sustainable design solutions",
        "Interior space planning",
      ],
    },
    {
      icon: Paintbrush,
      title: "Interior Architecture",
      description:
        "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Amit Bhatia Building Designers.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Material and finish selection",
        "Lighting design solutions",
      ],
    },
    {
      icon: Map,
      title: "Urban Planning",
      description:
        "Professional urban planning services delivered with expertise, innovation, and attention to detail that defines Amit Bhatia Building Designers.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Zoning and regulatory compliance",
        "Sustainable urban development",
      ],
    },
    {
      icon: Store,
      title: "Commercial Spaces",
      description:
        "Professional commercial spaces services delivered with expertise, innovation, and attention to detail that defines Amit Bhatia Building Designers.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Brand-aligned design concepts",
        "Efficiency-focused layouts",
      ],
    },
  ];

  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        <AnimatedGridPattern
          numSquares={40}
          maxOpacity={0.15}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%]"
          )}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 text-gradient">
              Our Services
            </h1>
            <p className="text-xl text-neutral-300 leading-relaxed">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-neutral-800 border border-neutral-700 rounded-2xl p-8 hover:border-primary-500/50 transition-all group"
              >
                <div className="w-16 h-16 bg-primary-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-500/20 transition-colors">
                  <service.icon className="text-primary-500" size={32} />
                </div>

                <h2 className="text-3xl font-display font-bold mb-4 text-white">
                  {service.title}
                </h2>

                <p className="text-neutral-300 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-primary-400 mb-3">
                    What We Deliver
                  </h3>
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2
                        className="text-primary-500 flex-shrink-0 mt-1"
                        size={20}
                      />
                      <span className="text-neutral-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 relative overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.1}
          duration={3}
          className="absolute inset-0"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold mb-4 text-gradient">
              Our Process
            </h2>
            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
              A streamlined approach to bringing your vision to life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Consultation",
                description: "Understanding your needs, goals, and vision",
              },
              {
                step: "02",
                title: "Concept Design",
                description: "Creating initial concepts and design proposals",
              },
              {
                step: "03",
                title: "Development",
                description: "Refining designs with detailed documentation",
              },
              {
                step: "04",
                title: "Execution",
                description: "Overseeing implementation and final delivery",
              },
            ].map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-6xl font-display font-bold text-primary-500/20 mb-4">
                  {phase.step}
                </div>
                <h3 className="text-xl font-display font-semibold mb-2 text-white">
                  {phase.title}
                </h3>
                <p className="text-neutral-400 text-sm">{phase.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-neutral-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-gradient">
              Start Your Project Today
            </h2>
            <p className="text-neutral-300 text-lg mb-8">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-500 to-primary-600 text-neutral-950 px-8 py-4 rounded-full font-semibold hover:from-primary-400 hover:to-primary-500 transition-all hover:shadow-lg hover:shadow-primary-500/20"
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
