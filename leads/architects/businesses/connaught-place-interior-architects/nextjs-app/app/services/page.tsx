"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Building2, Landmark, School, MapPin, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ServicesPage() {
  const services = [
    {
      icon: Building2,
      title: "Commercial Spaces",
      description:
        "Professional commercial spaces services delivered with expertise, innovation, and attention to detail that defines Connaught Place Interior Architects.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Sustainable design solutions",
        "Budget optimization strategies",
      ],
    },
    {
      icon: Landmark,
      title: "Heritage Conservation",
      description:
        "Professional heritage conservation services delivered with expertise, innovation, and attention to detail that defines Connaught Place Interior Architects.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Historical research and analysis",
        "Preservation best practices",
      ],
    },
    {
      icon: School,
      title: "Educational Spaces",
      description:
        "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Connaught Place Interior Architects.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Learning environment optimization",
        "Safety and accessibility focus",
      ],
    },
    {
      icon: MapPin,
      title: "Urban Planning",
      description:
        "Professional urban planning services delivered with expertise, innovation, and attention to detail that defines Connaught Place Interior Architects.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Community engagement strategies",
        "Sustainable urban development",
      ],
    },
  ];

  return (
    <div className="page-transition">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-burgundy-900 to-wine-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('/images/hero-bg.png')] bg-cover bg-center" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-burgundy-100">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-burgundy-50 to-white p-8 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 bg-burgundy-700 text-white rounded-lg flex items-center justify-center flex-shrink-0">
                    <service.icon size={28} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-burgundy-900 mb-2">
                      {service.title}
                    </h3>
                  </div>
                </div>

                <p className="text-burgundy-700 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <div className="space-y-3">
                  <h4 className="font-bold text-burgundy-900 mb-3">
                    What We Deliver:
                  </h4>
                  {service.features.map((feature, featureIndex) => (
                    <div
                      key={featureIndex}
                      className="flex items-start gap-2"
                    >
                      <CheckCircle
                        className="text-burgundy-700 flex-shrink-0 mt-0.5"
                        size={20}
                      />
                      <span className="text-burgundy-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gradient-to-br from-burgundy-50 to-wine-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-burgundy-900 mb-4">
              Our Process
            </h2>
            <p className="text-lg text-burgundy-700 max-w-2xl mx-auto">
              A proven methodology that ensures exceptional results
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Discovery",
                description: "Understanding your vision, requirements, and goals",
              },
              {
                step: "02",
                title: "Design",
                description: "Creating innovative solutions tailored to your needs",
              },
              {
                step: "03",
                title: "Development",
                description: "Detailed planning and documentation for execution",
              },
              {
                step: "04",
                title: "Delivery",
                description: "Bringing your architectural vision to life",
              },
            ].map((phase, index) => (
              <motion.div
                key={phase.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-lg text-center"
              >
                <div className="text-5xl font-bold text-burgundy-200 mb-4">
                  {phase.step}
                </div>
                <h3 className="text-xl font-bold text-burgundy-900 mb-2">
                  {phase.title}
                </h3>
                <p className="text-burgundy-700">{phase.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-burgundy-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Start Your Project Today
            </h2>
            <p className="text-xl text-burgundy-100 mb-8">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Button asChild size="lg" variant="secondary">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
