"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Boxes } from "@/components/ui/background-boxes";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Building2, Hotel, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ServicesPage() {
  const services = [
    {
      icon: Building2,
      title: "Commercial Spaces",
      description:
        "Professional commercial spaces services delivered with expertise, innovation, and attention to detail that defines Skyline Architects.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
      features: [
        "Office buildings and corporate headquarters",
        "Retail spaces and shopping centers",
        "Mixed-use developments",
        "Workspace optimization",
      ],
    },
    {
      icon: Hotel,
      title: "Hospitality Design",
      description:
        "Professional hospitality design services delivered with expertise, innovation, and attention to detail that defines Skyline Architects.",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
      features: [
        "Hotels and resorts",
        "Restaurants and cafes",
        "Banquet halls and event spaces",
        "Guest experience optimization",
      ],
    },
    {
      icon: GraduationCap,
      title: "Educational Spaces",
      description:
        "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Skyline Architects.",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
      features: [
        "Schools and universities",
        "Libraries and research centers",
        "Training facilities",
        "Learning environment design",
      ],
    },
  ];

  const deliverables = [
    "Comprehensive design documentation",
    "3D visualizations and renderings",
    "Project coordination and supervision",
    "Material selection and specifications",
    "Sustainable design solutions",
    "Budget and timeline management",
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section with Background Boxes */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden bg-charcoal-900">
        <div className="absolute inset-0 w-full h-full bg-charcoal-900 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />

        <div className="relative z-30 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className={cn("text-5xl sm:text-6xl font-typewriter font-bold text-white mb-6")}>
              Our Services
            </h1>
            <p className="text-xl text-charcoal-100 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Detail Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-full bg-charcoal-800 text-white">
                    <service.icon className="h-8 w-8" />
                  </div>
                  <h2 className="text-4xl font-typewriter font-bold text-charcoal-900 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-charcoal-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <h3 className="text-xl font-typewriter font-semibold text-charcoal-800 mb-4">
                    What We Deliver
                  </h3>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="h-6 w-6 text-charcoal-600 flex-shrink-0 mt-0.5" />
                        <span className="text-charcoal-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link href="/contact">
                    <Button
                      size="lg"
                      className="bg-charcoal-800 hover:bg-charcoal-700 text-white group"
                    >
                      Get Started
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl group">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 to-transparent" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Deliver Section */}
      <section className="py-24 bg-charcoal-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-typewriter font-bold text-charcoal-900 mb-4">
              Complete Architectural Solutions
            </h2>
            <p className="text-xl text-charcoal-600 max-w-2xl mx-auto">
              Every project includes these comprehensive services
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {deliverables.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center gap-3 bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
              >
                <CheckCircle2 className="h-6 w-6 text-charcoal-600 flex-shrink-0" />
                <span className="text-charcoal-800 font-medium">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-charcoal-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-typewriter font-bold mb-6">
              Start Your Project Today
            </h2>
            <p className="text-xl text-charcoal-200 mb-10 max-w-2xl mx-auto">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-white text-charcoal-900 hover:bg-charcoal-100 px-8 py-6 text-lg font-semibold group"
              >
                Contact Us
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
