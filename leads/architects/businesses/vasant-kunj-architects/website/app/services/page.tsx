"use client";

import { motion } from "framer-motion";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import {
  Building2,
  Compass,
  Home,
  Pencil,
  Lightbulb,
  FileCheck,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

export default function ServicesPage() {
  const services = [
    {
      icon: <Building2 className="w-12 h-12" />,
      title: "Educational Spaces",
      description:
        "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Vasant Kunj Architects.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Regulatory compliance and approvals",
      ],
    },
    {
      icon: <Compass className="w-12 h-12" />,
      title: "Urban Planning",
      description:
        "Professional urban planning services delivered with expertise, innovation, and attention to detail that defines Vasant Kunj Architects.",
      features: [
        "Master planning and site analysis",
        "Zoning and land use planning",
        "Infrastructure development",
        "Sustainable urban design",
      ],
    },
    {
      icon: <Home className="w-12 h-12" />,
      title: "Residential Design",
      description:
        "Professional residential design services delivered with expertise, innovation, and attention to detail that defines Vasant Kunj Architects.",
      features: [
        "Custom home design",
        "Space planning and optimization",
        "Interior design integration",
        "Landscape architecture",
      ],
    },
  ];

  const process = [
    {
      icon: <Lightbulb className="w-10 h-10" />,
      title: "Consultation",
      description: "Initial meeting to understand your vision, requirements, and budget.",
    },
    {
      icon: <Pencil className="w-10 h-10" />,
      title: "Design Development",
      description: "Creating detailed plans, 3D visualizations, and material selections.",
    },
    {
      icon: <FileCheck className="w-10 h-10" />,
      title: "Documentation",
      description: "Preparing comprehensive construction documents and specifications.",
    },
    {
      icon: <Building2 className="w-10 h-10" />,
      title: "Execution",
      description: "Project supervision and coordination throughout construction.",
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-coffee-900 text-coffee-100 overflow-hidden">
        <AnimatedGridPattern
          numSquares={40}
          maxOpacity={0.15}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]",
            "inset-x-0 h-full",
          )}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Services</h1>
            <p className="text-xl text-coffee-300">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-coffee-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-1 gap-12">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-xl overflow-hidden hover:shadow-2xl transition-shadow"
              >
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="p-8 md:p-12">
                    <div className="text-coffee-600 mb-6">{service.icon}</div>
                    <h3 className="text-3xl font-bold text-coffee-900 mb-4">
                      {service.title}
                    </h3>
                    <p className="text-coffee-700 font-work mb-6 text-lg">
                      {service.description}
                    </p>
                    <h4 className="text-xl font-semibold text-coffee-800 mb-4">
                      What We Deliver
                    </h4>
                    <ul className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-coffee-700 font-work"
                        >
                          <ArrowRight className="w-5 h-5 text-coffee-600 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-coffee-800 p-8 md:p-12 flex items-center justify-center">
                    <div className="text-center text-coffee-100">
                      <div className="text-6xl font-bold mb-4">
                        {index === 0 ? "43+" : index === 1 ? "22" : "100%"}
                      </div>
                      <div className="text-coffee-300 font-work">
                        {index === 0
                          ? "Projects Completed"
                          : index === 1
                          ? "Years of Expertise"
                          : "Client Satisfaction"}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-coffee-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-coffee-900 mb-4">
              Our Process
            </h2>
            <p className="text-lg text-coffee-700 max-w-2xl mx-auto">
              A proven methodology that ensures excellence at every stage
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow h-full">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-coffee-700 text-coffee-100 rounded-full mb-4">
                    {step.icon}
                  </div>
                  <div className="absolute top-4 right-4 text-6xl font-bold text-coffee-200">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-bold text-coffee-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-coffee-700 font-work text-sm">
                    {step.description}
                  </p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-coffee-400" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-coffee-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-coffee-900 mb-6">
                Why Choose Us
              </h2>
              <div className="space-y-6">
                {[
                  {
                    title: "Experience & Expertise",
                    description:
                      "22 years of delivering exceptional architectural solutions across diverse project types.",
                  },
                  {
                    title: "Client-Centric Approach",
                    description:
                      "Your vision drives our design process. We prioritize understanding and exceeding expectations.",
                  },
                  {
                    title: "Sustainable Design",
                    description:
                      "Integrating eco-friendly practices and sustainable materials in every project.",
                  },
                  {
                    title: "Timely Delivery",
                    description:
                      "Committed to meeting deadlines without compromising on quality or attention to detail.",
                  },
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-2 h-2 bg-coffee-600 rounded-full mt-2" />
                    <div>
                      <h3 className="text-xl font-bold text-coffee-900 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-coffee-700 font-work">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-coffee-800 p-12 rounded-lg text-coffee-100"
            >
              <h3 className="text-3xl font-bold mb-6">Ready to Get Started?</h3>
              <p className="text-coffee-300 font-work mb-8 text-lg">
                Contact us today to discuss your project requirements and get a free consultation.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-coffee-600 hover:bg-coffee-700 text-coffee-100 rounded-lg transition-colors font-work text-sm uppercase tracking-wider"
              >
                Get in Touch
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
