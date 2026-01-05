"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { BackgroundPaths } from "@/components/ui/background-paths";
import {
  Building2,
  Leaf,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      icon: Building2,
      title: "Heritage Conservation",
      description:
        "Professional heritage conservation services delivered with expertise, innovation, and attention to detail that defines Canvas Associates.",
      deliverables: [
        "Historical research and documentation",
        "Conservation planning and strategy",
        "Restoration and adaptive reuse",
        "Heritage compliance and approvals",
        "Structural assessment and repair",
        "Material conservation techniques",
      ],
    },
    {
      icon: Leaf,
      title: "Sustainable Architecture",
      description:
        "Professional sustainable architecture services delivered with expertise, innovation, and attention to detail that defines Canvas Associates.",
      deliverables: [
        "Energy-efficient design solutions",
        "Green building certification support",
        "Renewable energy integration",
        "Sustainable material selection",
        "Water conservation systems",
        "Climate-responsive design",
      ],
    },
  ];

  return (
    <div className="pt-16 md:pt-20">
      {/* Hero Section */}
      <BackgroundPaths className="py-16 md:py-24 bg-gradient-to-b from-zinc-50 to-zinc-100">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-display font-bold text-charcoal text-center mb-6"
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-zinc-600 text-center max-w-3xl mx-auto"
          >
            Comprehensive architectural services tailored to meet your unique
            requirements.
          </motion.p>
        </div>
      </BackgroundPaths>

      {/* Services Section */}
      <section className="py-16 md:py-24 bg-zinc-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="space-y-16">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className={`grid md:grid-cols-2 gap-8 md:gap-12 items-start ${
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "md:order-2" : ""}>
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-copper/10 mb-6">
                    <service.icon className="w-8 h-8 text-copper" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-display font-bold text-charcoal mb-6">
                    {service.title}
                  </h2>
                  <p className="text-zinc-600 leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>
                <div
                  className={`bg-white p-8 rounded-lg shadow-md ${
                    index % 2 === 1 ? "md:order-1" : ""
                  }`}
                >
                  <h3 className="text-xl font-display font-bold text-charcoal mb-6">
                    What We Deliver
                  </h3>
                  <ul className="space-y-3">
                    {service.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start">
                        <CheckCircle2 className="w-5 h-5 text-copper mt-0.5 mr-3 flex-shrink-0" />
                        <span className="text-zinc-600">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 md:py-24 bg-zinc-100">
        <div className="container mx-auto px-4 md:px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-display font-bold text-charcoal text-center mb-12"
          >
            Our Process
          </motion.h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Consultation",
                description: "Understanding your vision and requirements",
              },
              {
                step: "02",
                title: "Design",
                description: "Creating innovative and thoughtful solutions",
              },
              {
                step: "03",
                title: "Documentation",
                description: "Detailed plans and specifications",
              },
              {
                step: "04",
                title: "Execution",
                description: "Bringing the design to life with precision",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-zinc-50 p-6 rounded-lg"
              >
                <div className="text-5xl font-display font-bold text-copper/20 mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-display font-bold text-charcoal mb-2">
                  {item.title}
                </h3>
                <p className="text-zinc-600 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-charcoal text-zinc-50">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-display font-bold mb-6"
          >
            Start Your Project Today
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-lg text-zinc-300 mb-8 max-w-2xl mx-auto"
          >
            Contact us to discuss your requirements and get a free consultation.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Button asChild size="lg" variant="secondary">
              <Link href="/contact">
                Contact Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
