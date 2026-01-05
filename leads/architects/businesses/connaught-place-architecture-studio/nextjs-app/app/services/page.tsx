"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { DottedSurface } from "@/components/ui/dotted-surface";
import { School, Building2, MapPin, CheckCircle } from "lucide-react";

const services = [
  {
    icon: School,
    title: "Educational Spaces",
    description: "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Connaught Place Architecture Studio.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
    ],
  },
  {
    icon: Building2,
    title: "Heritage Conservation",
    description: "Professional heritage conservation services delivered with expertise, innovation, and attention to detail that defines Connaught Place Architecture Studio.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
    ],
  },
  {
    icon: MapPin,
    title: "Urban Planning",
    description: "Professional urban planning services delivered with expertise, innovation, and attention to detail that defines Connaught Place Architecture Studio.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-slate-950 overflow-hidden">
        <DottedSurface className="absolute inset-0" dotColor="rgba(94, 234, 212, 0.08)" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold font-josefin mb-6 text-transparent bg-clip-text bg-gradient-to-r from-mint-400 via-mint-300 to-mint-500">
              Our Services
            </h1>
            <p className="text-xl text-slate-300 font-openSans max-w-3xl mx-auto">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="space-y-12">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-slate-800 p-8 md:p-12 rounded-2xl border border-slate-700 hover:border-mint-500/50 transition-all duration-300"
              >
                <div className="grid md:grid-cols-[auto_1fr] gap-8 items-start">
                  <div className="bg-mint-500/10 p-6 rounded-xl">
                    <service.icon className="w-12 h-12 text-mint-400" />
                  </div>

                  <div>
                    <h2 className="text-3xl md:text-4xl font-bold font-josefin text-white mb-4">
                      {service.title}
                    </h2>
                    <p className="text-slate-300 font-openSans leading-relaxed mb-6">
                      {service.description}
                    </p>

                    <h3 className="text-xl font-bold font-josefin text-mint-400 mb-4">
                      What We Deliver
                    </h3>
                    <ul className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-mint-400 flex-shrink-0 mt-0.5" />
                          <span className="text-slate-300 font-openSans">
                            {feature}
                          </span>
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

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-mint-600 to-mint-500 relative overflow-hidden">
        <DottedSurface className="absolute inset-0" dotColor="rgba(15, 23, 42, 0.1)" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-josefin mb-6 text-slate-950">
              Start Your Project Today
            </h2>
            <p className="text-xl text-slate-800 mb-8 font-openSans max-w-2xl mx-auto">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Button asChild variant="secondary" size="lg">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
