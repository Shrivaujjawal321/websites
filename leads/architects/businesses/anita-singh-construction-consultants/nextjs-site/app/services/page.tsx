"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PulseBeams } from "@/components/ui/pulse-beams";

export default function Services() {
  const beams = [
    {
      path: "M269 220.5H16.5C10.9772 220.5 6.5 224.977 6.5 230.5V398.5",
      gradientConfig: {
        initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
        animate: {
          x1: ["0%", "0%", "200%"],
          x2: ["0%", "0%", "180%"],
          y1: ["80%", "0%", "0%"],
          y2: ["100%", "20%", "20%"],
        },
        transition: {
          duration: 2,
          repeat: Infinity,
          repeatType: "loop" as const,
          ease: "linear",
          repeatDelay: 2,
          delay: Math.random() * 2,
        },
      },
      connectionPoints: [
        { cx: 6.5, cy: 398.5, r: 6 },
        { cx: 269, cy: 220.5, r: 6 }
      ]
    },
    {
      path: "M568 200H841C846.523 200 851 195.523 851 190V40",
      gradientConfig: {
        initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
        animate: {
          x1: ["20%", "100%", "100%"],
          x2: ["0%", "90%", "90%"],
          y1: ["80%", "80%", "-20%"],
          y2: ["100%", "100%", "0%"],
        },
        transition: {
          duration: 2,
          repeat: Infinity,
          repeatType: "loop" as const,
          ease: "linear",
          repeatDelay: 2,
          delay: Math.random() * 2,
        },
      },
      connectionPoints: [
        { cx: 851, cy: 34, r: 6.5 },
        { cx: 568, cy: 200, r: 6 }
      ]
    },
  ];

  const gradientColors = {
    start: "#ff6b35",
    middle: "#f7931e",
    end: "#ffc857"
  };

  const services = [
    {
      title: "Sustainable Architecture",
      description: "Professional sustainable architecture services delivered with expertise, innovation, and attention to detail that defines Anita Singh Construction Consultants.",
      features: [
        "Eco-friendly design solutions",
        "Energy-efficient systems",
        "Green building certification",
        "Sustainable material selection",
        "Environmental impact assessment",
      ],
    },
    {
      title: "Hospitality Design",
      description: "Professional hospitality design services delivered with expertise, innovation, and attention to detail that defines Anita Singh Construction Consultants.",
      features: [
        "Hotel and resort design",
        "Restaurant concepts",
        "Guest experience optimization",
        "Brand identity integration",
        "Operational efficiency planning",
      ],
    },
    {
      title: "Healthcare Architecture",
      description: "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Anita Singh Construction Consultants.",
      features: [
        "Hospital and clinic design",
        "Patient-centered layouts",
        "Medical equipment planning",
        "Infection control strategies",
        "Healing environment creation",
      ],
    },
    {
      title: "Educational Spaces",
      description: "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Anita Singh Construction Consultants.",
      features: [
        "School and university design",
        "Learning-focused environments",
        "Flexible classroom layouts",
        "Modern facility integration",
        "Collaborative space planning",
      ],
    },
  ];

  const deliverables = [
    "Comprehensive design documentation",
    "3D visualizations and renderings",
    "Project coordination and supervision",
    "Technical specifications",
    "Construction administration",
    "Quality assurance",
  ];

  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section with Pulse Beams */}
      <section className="relative">
        <PulseBeams
          beams={beams}
          gradientColors={gradientColors}
          className="bg-slate-950 min-h-[60vh]"
          baseColor="rgba(255, 255, 255, 0.1)"
          accentColor="rgba(255, 107, 53, 0.5)"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto px-4"
          >
            <h1 className="text-5xl md:text-7xl font-display font-extrabold mb-6 text-white">
              Our{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-300">
                Services
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 leading-relaxed">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </PulseBeams>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-slate-50 dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group p-10 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-orange-400 dark:hover:border-orange-400 hover:shadow-2xl transition-all duration-300"
              >
                <h3 className="text-3xl font-display font-bold mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-orange-600 group-hover:to-indigo-600 transition-all">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>
                <div className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Deliver */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              What We <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-indigo-600">Deliver</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive deliverables for every project
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {deliverables.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-orange-400 dark:hover:border-orange-400 transition-all"
              >
                <CheckCircle2 className="w-6 h-6 text-orange-600 flex-shrink-0" />
                <span className="font-medium">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-orange-600 via-orange-500 to-indigo-600 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Start Your Project Today
            </h2>
            <p className="text-xl text-white/90 mb-12">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-orange-600 font-semibold hover:bg-slate-50 hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              Contact Us
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
