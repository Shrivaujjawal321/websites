"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Leaf, Building, Trees, CheckCircle, ArrowRight } from "lucide-react";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";

export default function Services() {
  const services = [
    {
      icon: Leaf,
      title: "Sustainable Architecture",
      description:
        "Professional sustainable architecture services delivered with expertise, innovation, and attention to detail that defines Nikhil Chopra Construction Consultants.",
      features: [
        "Energy-efficient building design",
        "Green building certifications",
        "Renewable energy integration",
        "Water conservation systems",
        "Sustainable material selection",
        "Climate-responsive design",
      ],
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Sustainability assessments",
        "Performance analysis reports",
      ],
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    },
    {
      icon: Building,
      title: "Hospitality Design",
      description:
        "Professional hospitality design services delivered with expertise, innovation, and attention to detail that defines Nikhil Chopra Construction Consultants.",
      features: [
        "Hotel and resort design",
        "Restaurant and cafe interiors",
        "Lobby and reception areas",
        "Guest room layouts",
        "Spa and wellness centers",
        "Conference and event spaces",
      ],
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Brand identity integration",
        "Operational flow optimization",
      ],
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    },
    {
      icon: Trees,
      title: "Landscape Architecture",
      description:
        "Professional landscape architecture services delivered with expertise, innovation, and attention to detail that defines Nikhil Chopra Construction Consultants.",
      features: [
        "Garden and park design",
        "Urban green spaces",
        "Hardscape planning",
        "Water features and irrigation",
        "Native plant integration",
        "Outdoor lighting design",
      ],
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Planting plans and schedules",
        "Maintenance guidelines",
      ],
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-bronze-900 text-white overflow-hidden">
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
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bodoni font-bold mb-6">Our Services</h1>
            <p className="text-xl md:text-2xl text-bronze-200 max-w-3xl mx-auto">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:grid-flow-dense" : ""
                }`}
              >
                {/* Image */}
                <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                  <div className="relative rounded-lg overflow-hidden shadow-2xl group">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-bronze-900/80 to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6">
                      <div className="w-16 h-16 bg-bronze-500 rounded-full flex items-center justify-center mb-4">
                        <service.icon className="text-white" size={32} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}>
                  <h2 className="text-4xl font-bodoni font-bold text-bronze-700 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-bronze-600 mb-6">{service.description}</p>

                  {/* Features */}
                  <div className="mb-6">
                    <h3 className="text-xl font-bodoni font-semibold text-bronze-700 mb-4">
                      Key Features
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle className="text-bronze-500 flex-shrink-0 mt-0.5" size={20} />
                          <span className="text-bronze-600">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Deliverables */}
                  <div>
                    <h3 className="text-xl font-bodoni font-semibold text-bronze-700 mb-4">
                      What We Deliver
                    </h3>
                    <ul className="space-y-2">
                      {service.deliverables.map((deliverable, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-bronze-500 rounded-full mt-2 flex-shrink-0" />
                          <span className="text-bronze-600">{deliverable}</span>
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
      <section className="py-20 bg-bronze-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bodoni font-bold text-bronze-700 mb-4">
              Our Design Process
            </h2>
            <p className="text-xl text-bronze-600 max-w-3xl mx-auto">
              A structured approach ensuring exceptional results
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Consultation",
                description: "Understanding your vision, requirements, and project goals",
              },
              {
                step: "02",
                title: "Concept Design",
                description: "Creating innovative design concepts aligned with your vision",
              },
              {
                step: "03",
                title: "Development",
                description: "Detailed planning, documentation, and technical specifications",
              },
              {
                step: "04",
                title: "Execution",
                description: "Project supervision and quality assurance throughout construction",
              },
            ].map((process, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-lg relative"
              >
                <div className="text-6xl font-bodoni font-bold text-bronze-200 mb-4">
                  {process.step}
                </div>
                <h3 className="text-2xl font-bodoni font-semibold text-bronze-700 mb-3">
                  {process.title}
                </h3>
                <p className="text-bronze-600">{process.description}</p>
                {index < 3 && (
                  <ArrowRight className="absolute -right-4 top-1/2 -translate-y-1/2 text-bronze-300 hidden lg:block" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bodoni font-bold text-bronze-700 mb-4">
              Why Choose Our Services
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Expert Team",
                description:
                  "9 dedicated professionals with diverse expertise and 13+ years of combined experience",
              },
              {
                title: "Proven Track Record",
                description:
                  "116+ successfully completed projects across residential, commercial, and mixed-use sectors",
              },
              {
                title: "Client-Focused",
                description:
                  "Human-centric design approach ensuring your vision is realized with precision and care",
              },
              {
                title: "Sustainable Solutions",
                description:
                  "Commitment to environmentally responsible design and green building practices",
              },
              {
                title: "Innovation",
                description:
                  "Cutting-edge design solutions leveraging latest technologies and methodologies",
              },
              {
                title: "Quality Assurance",
                description:
                  "Rigorous quality control and project supervision throughout every phase",
              },
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-bronze-50 p-6 rounded-lg border-t-4 border-bronze-500"
              >
                <h3 className="text-xl font-bodoni font-semibold text-bronze-700 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-bronze-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-bronze-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bodoni font-bold mb-6">
              Start Your Project Today
            </h2>
            <p className="text-xl mb-8 text-bronze-100">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-white text-bronze-700 rounded-lg hover:bg-bronze-50 transition-all duration-300 font-medium shadow-lg"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
