"use client";

import { motion } from "framer-motion";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import Link from "next/link";
import {
  Palmtree,
  Hotel,
  CheckCircle2,
  ArrowRight,
  FileText,
  Eye,
  Settings,
} from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Palmtree,
      title: "Landscape Architecture",
      description:
        "Professional landscape architecture services delivered with expertise, innovation, and attention to detail that defines Pooja Verma Design & Build.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Sustainable landscape solutions",
        "Site analysis and planning",
        "Material selection guidance",
      ],
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
    },
    {
      icon: Hotel,
      title: "Hospitality Design",
      description:
        "Professional hospitality design services delivered with expertise, innovation, and attention to detail that defines Pooja Verma Design & Build.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Brand-aligned interior concepts",
        "Guest experience optimization",
        "Commercial space planning",
      ],
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
    },
  ];

  const process = [
    {
      icon: FileText,
      title: "Consultation",
      description:
        "We begin with understanding your vision, requirements, and project goals.",
    },
    {
      icon: Eye,
      title: "Design Development",
      description:
        "Our team creates detailed designs with 3D visualizations for your approval.",
    },
    {
      icon: Settings,
      title: "Execution",
      description:
        "We coordinate and supervise the entire project to ensure quality delivery.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-sepia-gradient text-sepia-50 overflow-hidden">
        <AnimatedGridPattern
          numSquares={40}
          maxOpacity={0.2}
          duration={3}
          className="absolute inset-0 text-sepia-300"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-sepia-100 max-w-3xl mx-auto">
              Comprehensive architectural services tailored to meet your unique
              requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Details */}
      <section className="py-20 bg-sepia-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className={`grid md:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "md:order-2" : ""}>
                  <div className="bg-sepia-gradient w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                    <service.icon className="text-sepia-50" size={32} />
                  </div>
                  <h2 className="text-4xl font-bold text-sepia-900 mb-6">
                    {service.title}
                  </h2>
                  <p className="text-lg text-sepia-700 mb-6">
                    {service.description}
                  </p>
                  <h3 className="text-xl font-bold text-sepia-900 mb-4">
                    What We Deliver
                  </h3>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sepia-700"
                      >
                        <CheckCircle2
                          size={20}
                          className="text-sepia-600 mt-1 flex-shrink-0"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-sepia-gradient text-sepia-50 rounded-lg hover:shadow-xl transition-all duration-300 font-semibold group"
                  >
                    Get Started
                    <ArrowRight
                      size={20}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </Link>
                </div>
                <div className={index % 2 === 1 ? "md:order-1" : ""}>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-sepia-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-sepia-900 mb-4">
              Our Process
            </h2>
            <p className="text-lg text-sepia-700 max-w-2xl mx-auto">
              A streamlined approach to bringing your vision to life
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {process.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-sepia-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 relative"
              >
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-sepia-gradient rounded-full flex items-center justify-center text-sepia-50 font-bold text-xl shadow-lg">
                  {index + 1}
                </div>
                <div className="bg-sepia-gradient w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                  <step.icon className="text-sepia-50" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-sepia-900 mb-4">
                  {step.title}
                </h3>
                <p className="text-sepia-700">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-sepia-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-sepia-900 mb-6">
                Why Choose Us
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="text-sepia-600 mt-1 flex-shrink-0"
                    size={24}
                  />
                  <div>
                    <h3 className="text-xl font-bold text-sepia-900 mb-2">
                      23 Years of Excellence
                    </h3>
                    <p className="text-sepia-700">
                      Over two decades of experience delivering exceptional
                      architectural solutions across diverse project types.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="text-sepia-600 mt-1 flex-shrink-0"
                    size={24}
                  />
                  <div>
                    <h3 className="text-xl font-bold text-sepia-900 mb-2">
                      Expert Team
                    </h3>
                    <p className="text-sepia-700">
                      Our team of 12 professionals brings diverse expertise and
                      creative vision to every project.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="text-sepia-600 mt-1 flex-shrink-0"
                    size={24}
                  />
                  <div>
                    <h3 className="text-xl font-bold text-sepia-900 mb-2">
                      Client-Focused Approach
                    </h3>
                    <p className="text-sepia-700">
                      We prioritize your vision and requirements, ensuring
                      satisfaction at every stage of the project.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&h=600&fit=crop"
                alt="Why Choose Us"
                className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-sepia-gradient text-sepia-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Start Your Project Today
            </h2>
            <p className="text-xl text-sepia-100 mb-8">
              Contact us to discuss your requirements and get a free
              consultation.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-sepia-50 text-sepia-900 rounded-lg hover:bg-sepia-100 transition-all duration-300 font-semibold"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
