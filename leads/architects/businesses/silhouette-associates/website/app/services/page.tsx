"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Building2, Shield, Store, CheckCircle2 } from "lucide-react";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";

export default function Services() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const services = [
    {
      icon: Building2,
      title: "Healthcare Architecture",
      description:
        "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Silhouette Associates.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Regulatory compliance and approvals",
        "Patient-centric design solutions",
        "Medical equipment integration",
      ],
    },
    {
      icon: Shield,
      title: "Heritage Conservation",
      description:
        "Professional heritage conservation services delivered with expertise, innovation, and attention to detail that defines Silhouette Associates.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Historical research and documentation",
        "Restoration and preservation planning",
        "Adaptive reuse strategies",
      ],
    },
    {
      icon: Store,
      title: "Commercial Spaces",
      description:
        "Professional commercial spaces services delivered with expertise, innovation, and attention to detail that defines Silhouette Associates.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Space planning and optimization",
        "Brand identity integration",
        "Sustainable commercial design",
      ],
    },
  ];

  return (
    <>
      {/* Hero Section with Animated Grid Pattern */}
      <section className="relative pt-32 pb-16 bg-white overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.1}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12"
          )}
        />
        <div className="container-custom relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-primary mb-6">Our Services</h1>
            <p className="text-xl text-fern-700 leading-relaxed">
              Comprehensive architectural services tailored to meet your unique
              requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Detail Section */}
      <section className="section bg-fern-50">
        <div className="container-custom">
          <div className="space-y-16">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div
                  className={`${
                    index % 2 === 1 ? "lg:order-2" : ""
                  } card p-8 bg-white`}
                >
                  <service.icon className="w-16 h-16 text-primary mb-6" />
                  <h2 className="text-3xl mb-4 text-fern-900">
                    {service.title}
                  </h2>
                  <p className="text-lg text-fern-700 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <h3 className="text-xl font-heading font-bold mb-4 text-primary">
                    What We Deliver
                  </h3>
                  <ul className="space-y-3">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-fern-700"
                      >
                        <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`${
                    index % 2 === 1 ? "lg:order-1" : ""
                  } relative h-96 lg:h-[500px] rounded-lg overflow-hidden shadow-2xl`}
                >
                  <div
                    className="w-full h-full bg-gradient-to-br from-fern-400 to-fern-600 flex items-center justify-center"
                    style={{
                      backgroundImage: `url(${
                        index === 0
                          ? "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80"
                          : index === 1
                          ? "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80"
                          : "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80"
                      })`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section bg-white relative overflow-hidden">
        <AnimatedGridPattern
          numSquares={20}
          maxOpacity={0.05}
          duration={4}
          repeatDelay={1.5}
          className="absolute inset-0"
        />
        <div className="container-custom relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-primary mb-4">Our Process</h2>
            <p className="text-lg text-fern-700 max-w-2xl mx-auto">
              A systematic approach to bringing your vision to life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                number: "01",
                title: "Consultation",
                description:
                  "Understanding your vision, requirements, and project goals",
              },
              {
                number: "02",
                title: "Design",
                description:
                  "Creating innovative design solutions tailored to your needs",
              },
              {
                number: "03",
                title: "Development",
                description:
                  "Detailed planning, documentation, and regulatory approvals",
              },
              {
                number: "04",
                title: "Execution",
                description:
                  "Project supervision and coordination for flawless delivery",
              },
            ].map((step, index) => (
              <motion.div
                key={step.number}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                <div className="text-6xl font-heading font-bold text-fern-200 mb-4">
                  {step.number}
                </div>
                <h3 className="text-2xl mb-3 text-fern-900">{step.title}</h3>
                <p className="text-fern-700 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-primary text-white noise-bg">
        <div className="container-custom text-center">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6 }}
            className="text-white mb-4"
          >
            Start Your Project Today
          </motion.h2>
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-fern-100 mb-8 max-w-2xl mx-auto"
          >
            Contact us to discuss your requirements and get a free consultation
          </motion.p>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link
              href="/contact"
              className="btn bg-white text-primary hover:bg-fern-50"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
