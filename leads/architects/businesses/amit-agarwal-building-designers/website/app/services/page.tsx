"use client";

import { motion } from "framer-motion";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { Hotel, Leaf, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Services() {
  const services = [
    {
      icon: Hotel,
      title: "Hospitality Design",
      description:
        "Professional hospitality design services delivered with expertise, innovation, and attention to detail that defines Amit Agarwal Building Designers.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Space planning and optimization",
        "Material selection and specification",
        "Regulatory compliance management",
      ],
    },
    {
      icon: Leaf,
      title: "Sustainable Architecture",
      description:
        "Professional sustainable architecture services delivered with expertise, innovation, and attention to detail that defines Amit Agarwal Building Designers.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Energy-efficient design solutions",
        "Green building certifications",
        "Environmental impact assessments",
      ],
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section with Animated Grid */}
      <section className="relative pt-32 pb-20 bg-neutral-950 overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.15}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12"
          )}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6">
              Our <span className="text-emerald-400">Services</span>
            </h1>
            <p className="text-xl text-neutral-300">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Detail Section */}
      <section className="py-20 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="grid md:grid-cols-2 gap-12 items-start"
              >
                <div className={index % 2 === 1 ? "md:order-2" : ""}>
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500/10 rounded-2xl mb-6">
                    <service.icon className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
                    {service.title}
                  </h2>
                  <p className="text-lg text-neutral-300 leading-relaxed mb-8">
                    {service.description}
                  </p>

                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-white mb-4">
                      What We Deliver
                    </h3>
                    {service.features.map((feature, featureIndex) => (
                      <motion.div
                        key={featureIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: featureIndex * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span className="text-neutral-300">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className={index % 2 === 1 ? "md:order-1" : ""}>
                  <div className="relative h-[500px] rounded-2xl bg-gradient-to-br from-emerald-500/20 to-neutral-900 border border-emerald-500/20 overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent" />
                    <motion.div
                      animate={{
                        scale: [1, 1.05, 1],
                      }}
                      transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-emerald-400/5 to-transparent"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <service.icon className="w-32 h-32 text-emerald-400/20 group-hover:scale-110 transition-transform duration-700" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-b from-neutral-950 to-emerald-950/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
              Start Your Project Today
            </h2>
            <p className="text-xl text-neutral-300 mb-8">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-semibold transition-all hover:scale-105 group"
            >
              Contact Us
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
