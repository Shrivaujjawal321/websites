"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Vortex } from "@/components/ui/vortex";
import {
  Home,
  Building2,
  PenTool,
  Layers,
  Box,
  Compass,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Home size={40} />,
      title: "Residential Design",
      description: "Custom home design that reflects your lifestyle, personality, and dreams. From concept to completion, we create spaces that feel uniquely yours.",
      features: [
        "Custom home design",
        "Renovations & extensions",
        "Interior space planning",
        "Landscape integration",
      ],
    },
    {
      icon: <Building2 size={40} />,
      title: "Commercial Architecture",
      description: "Innovative commercial spaces designed to enhance productivity, brand identity, and customer experience while maximizing functionality.",
      features: [
        "Office buildings",
        "Retail spaces",
        "Mixed-use developments",
        "Corporate headquarters",
      ],
    },
    {
      icon: <PenTool size={40} />,
      title: "Interior Design",
      description: "Comprehensive interior design services that transform spaces into beautiful, functional environments that inspire and delight.",
      features: [
        "Space planning",
        "Material selection",
        "Furniture design",
        "Lighting design",
      ],
    },
    {
      icon: <Layers size={40} />,
      title: "Urban Planning",
      description: "Strategic urban development solutions that create sustainable, livable communities and revitalize existing neighborhoods.",
      features: [
        "Master planning",
        "Community development",
        "Infrastructure design",
        "Public space design",
      ],
    },
    {
      icon: <Box size={40} />,
      title: "3D Visualization",
      description: "Photorealistic 3D renderings and virtual walkthroughs that bring your project to life before construction begins.",
      features: [
        "Architectural rendering",
        "Virtual reality tours",
        "Animation services",
        "Presentation materials",
      ],
    },
    {
      icon: <Compass size={40} />,
      title: "Project Management",
      description: "Complete project oversight from initial concept through final delivery, ensuring quality, timeline, and budget compliance.",
      features: [
        "Construction administration",
        "Budget management",
        "Quality control",
        "Contractor coordination",
      ],
    },
  ];

  const process = [
    {
      step: "01",
      title: "Consultation",
      description: "Initial meeting to understand your vision, requirements, and project goals.",
    },
    {
      step: "02",
      title: "Concept Design",
      description: "Development of initial design concepts and preliminary sketches for your review.",
    },
    {
      step: "03",
      title: "Design Development",
      description: "Refinement of chosen concept with detailed drawings and specifications.",
    },
    {
      step: "04",
      title: "Documentation",
      description: "Preparation of construction documents and obtaining necessary permits.",
    },
    {
      step: "05",
      title: "Construction",
      description: "Oversight and administration during the construction phase.",
    },
    {
      step: "06",
      title: "Completion",
      description: "Final walkthrough, punch list resolution, and project handover.",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[60vh] w-full overflow-hidden">
        <Vortex
          backgroundColor="#000000"
          rangeY={600}
          particleCount={400}
          baseHue={180}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="font-heading text-5xl md:text-7xl font-bold text-white mb-6">
              Our Services
            </h1>
            <p className="font-body text-xl md:text-2xl text-silver-200 max-w-3xl mx-auto">
              Comprehensive architectural solutions tailored to your unique vision and needs
            </p>
          </motion.div>
        </Vortex>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-silver-50 p-8 rounded-sm border border-pewter-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-black mb-6">{service.icon}</div>
                <h3 className="font-heading text-2xl font-bold text-black mb-4">
                  {service.title}
                </h3>
                <p className="font-body text-pewter-600 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <CheckCircle size={18} className="text-black mr-2 mt-1 flex-shrink-0" />
                      <span className="font-body text-sm text-pewter-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-silver-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-black mb-4">
              Our Process
            </h2>
            <p className="font-body text-lg text-pewter-600 max-w-2xl mx-auto">
              A systematic approach to turning your vision into reality
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-sm shadow-lg"
              >
                <div className="font-heading text-5xl font-bold text-pewter-300 mb-4">
                  {item.step}
                </div>
                <h3 className="font-heading text-xl font-bold text-black mb-3">
                  {item.title}
                </h3>
                <p className="font-body text-pewter-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Why Choose Us
            </h2>
            <p className="font-body text-lg text-silver-300 max-w-2xl mx-auto">
              What sets us apart in the world of architecture
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "25+ Years of Experience",
                description: "Decades of proven expertise in architectural design and project delivery.",
              },
              {
                title: "Award-Winning Designs",
                description: "Recognized globally for innovation and excellence in architecture.",
              },
              {
                title: "Sustainable Approach",
                description: "Committed to environmentally responsible design and construction practices.",
              },
              {
                title: "Client-Focused Service",
                description: "Your vision and satisfaction are at the heart of everything we do.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-pewter-900 p-8 rounded-sm border border-pewter-700"
              >
                <h3 className="font-heading text-2xl font-bold mb-3">{item.title}</h3>
                <p className="font-body text-silver-300">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-black mb-6">
              Let's Bring Your Vision to Life
            </h2>
            <p className="font-body text-lg text-pewter-600 mb-10 max-w-2xl mx-auto">
              Ready to start your architectural journey? Contact us today for a consultation.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center px-8 py-4 bg-black text-white font-body font-semibold rounded-sm hover:bg-pewter-800 transition-colors"
            >
              Get Started
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
