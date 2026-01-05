"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { Leaf, HeartPulse, Home, CheckCircle } from "lucide-react";

const services = [
  {
    title: "Sustainable Architecture",
    icon: Leaf,
    description:
      "Professional sustainable architecture services delivered with expertise, innovation, and attention to detail that defines Nexus Architects.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Energy-efficient solutions",
      "LEED certification support",
    ],
    color: [[11, 218, 81]],
  },
  {
    title: "Healthcare Architecture",
    icon: HeartPulse,
    description:
      "Specialized healthcare facility design focused on patient experience, operational efficiency, and regulatory compliance.",
    features: [
      "Patient-centric design approach",
      "Healthcare compliance expertise",
      "Advanced medical facility planning",
      "Infection control design",
      "Flexible treatment spaces",
    ],
    color: [
      [11, 218, 81],
      [4, 99, 7],
    ],
  },
  {
    title: "Residential Design",
    icon: Home,
    description:
      "Custom residential designs that blend functionality with aesthetic excellence for modern living spaces.",
    features: [
      "Custom home design",
      "Interior space planning",
      "Luxury villa concepts",
      "Sustainable living solutions",
      "Smart home integration",
    ],
    color: [[152, 251, 152]],
  },
];

const Card = ({
  title,
  icon: Icon,
  description,
  features,
  color,
}: {
  title: string;
  icon: any;
  description: string;
  features: string[];
  color: number[][];
}) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="border border-gray-200 group/canvas-card flex items-center justify-center max-w-sm w-full mx-auto p-6 relative h-[500px] rounded-xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-shadow"
    >
      <div className="absolute h-10 w-10 -top-3 -left-3 text-malachite-600">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
        </svg>
      </div>
      <div className="absolute h-10 w-10 -bottom-3 -left-3 text-malachite-600">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
        </svg>
      </div>
      <div className="absolute h-10 w-10 -top-3 -right-3 text-malachite-600">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
        </svg>
      </div>
      <div className="absolute h-10 w-10 -bottom-3 -right-3 text-malachite-600">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
        </svg>
      </div>

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full w-full absolute inset-0"
          >
            <CanvasRevealEffect
              animationSpeed={3}
              containerClassName="bg-malachite-900"
              colors={color}
              dotSize={2}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20 text-center">
        <div className="flex justify-center mb-4 group-hover/canvas-card:-translate-y-4 group-hover/canvas-card:opacity-0 transition duration-200">
          <div className="w-20 h-20 bg-malachite-100 rounded-full flex items-center justify-center">
            <Icon className="w-10 h-10 text-malachite-700" />
          </div>
        </div>

        <h2 className="text-gray-900 text-2xl opacity-0 group-hover/canvas-card:opacity-100 relative z-10 font-playfair font-bold group-hover/canvas-card:text-white group-hover/canvas-card:-translate-y-2 transition duration-200 mb-4">
          {title}
        </h2>

        <p className="text-sm opacity-0 group-hover/canvas-card:opacity-100 relative z-10 text-gray-100 group-hover/canvas-card:text-white transition duration-200 mb-4">
          {description}
        </p>

        <ul className="text-left opacity-0 group-hover/canvas-card:opacity-100 relative z-10 text-gray-100 group-hover/canvas-card:text-white transition duration-200 space-y-2">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2 text-sm">
              <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default function Services() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-malachite-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-playfair text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Our Services
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Comprehensive architectural services tailored to meet your unique
              requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Cards with Canvas Reveal */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-center gap-8 mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card {...service} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              What We Deliver
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A comprehensive approach to architectural excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              "Comprehensive design documentation",
              "3D visualizations and renderings",
              "Project coordination and supervision",
              "Post-completion support",
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-md border border-gray-200 text-center"
              >
                <div className="w-12 h-12 bg-malachite-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-malachite-700">
                    {index + 1}
                  </span>
                </div>
                <p className="text-gray-700 font-source font-medium">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-malachite">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6">
              Start Your Project Today
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Contact us to discuss your requirements and get a free
              consultation.
            </p>
            <a
              href="/contact/"
              className="inline-block px-8 py-4 bg-white text-malachite-700 hover:bg-gray-100 rounded-lg font-semibold text-lg transition-colors shadow-xl"
            >
              Contact Us
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
