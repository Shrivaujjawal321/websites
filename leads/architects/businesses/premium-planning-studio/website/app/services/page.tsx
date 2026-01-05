"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import {
  Building2,
  Home,
  Lightbulb,
  MapPin,
  PenTool,
  Ruler,
  CheckCircle2,
} from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Interior Architecture",
    description:
      "Transform your interior spaces with our innovative architectural solutions. We create functional and aesthetically pleasing environments that reflect your lifestyle and values.",
    features: [
      "Space Planning & Optimization",
      "Material Selection & Specification",
      "Lighting Design",
      "Custom Furniture Design",
    ],
  },
  {
    icon: Building2,
    title: "Commercial Spaces",
    description:
      "Design exceptional commercial environments that enhance productivity and brand identity. Our solutions balance functionality with visual impact.",
    features: [
      "Office Space Design",
      "Retail Store Design",
      "Corporate Interiors",
      "Workspace Optimization",
    ],
  },
  {
    icon: Lightbulb,
    title: "Hospitality Design",
    description:
      "Create memorable guest experiences through thoughtful hospitality design. We craft spaces that combine comfort, style, and operational efficiency.",
    features: [
      "Hotel & Resort Design",
      "Restaurant & Cafe Design",
      "Spa & Wellness Centers",
      "Guest Experience Design",
    ],
  },
  {
    icon: MapPin,
    title: "Urban Planning",
    description:
      "Develop sustainable and livable urban environments. Our planning solutions integrate community needs with environmental considerations.",
    features: [
      "Master Planning",
      "Community Development",
      "Sustainable Urban Design",
      "Public Space Planning",
    ],
  },
];

export default function Services() {
  return (
    <main>
      <Navbar />

      {/* Hero Section with Animated Grid Pattern */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.1}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12 fill-xanadu-300 stroke-xanadu-300"
          )}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-cardo font-bold text-xanadu-800 mb-6">
              Our Services
            </h1>
            <p className="text-xl text-gray-600 font-quicksand max-w-3xl mx-auto">
              Comprehensive architectural solutions tailored to your unique needs
              and vision
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-xanadu-50 to-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
              >
                <service.icon className="h-14 w-14 text-xanadu-600 mb-4" />
                <h3 className="text-2xl font-cardo font-bold text-xanadu-800 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 font-quicksand mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-xanadu-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 font-quicksand">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-xanadu-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-cardo font-bold text-xanadu-800 mb-4">
              Our Process
            </h2>
            <p className="text-lg text-gray-600 font-quicksand max-w-2xl mx-auto">
              A collaborative approach to bringing your vision to life
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: PenTool,
                title: "Consultation",
                description: "Understanding your vision, requirements, and goals",
              },
              {
                icon: Ruler,
                title: "Design",
                description: "Creating innovative solutions tailored to your needs",
              },
              {
                icon: Building2,
                title: "Development",
                description: "Detailed planning and documentation for execution",
              },
              {
                icon: CheckCircle2,
                title: "Execution",
                description: "Bringing the design to life with precision",
              },
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-xanadu-100 rounded-full mb-4">
                  <step.icon className="h-8 w-8 text-xanadu-600" />
                </div>
                <div className="text-4xl font-cardo font-bold text-xanadu-700 mb-2">
                  {index + 1}
                </div>
                <h3 className="text-xl font-cardo font-bold text-xanadu-800 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600 font-quicksand">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-xanadu-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-cardo font-bold mb-6">
            Ready to Transform Your Space?
          </h2>
          <p className="text-xl text-xanadu-100 font-quicksand mb-8">
            Let's discuss how we can bring your architectural vision to life
          </p>
          <motion.a
            href="/contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-8 py-3 bg-white text-xanadu-700 rounded-md hover:bg-xanadu-50 transition-colors font-quicksand font-semibold shadow-lg"
          >
            Get Started
          </motion.a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
