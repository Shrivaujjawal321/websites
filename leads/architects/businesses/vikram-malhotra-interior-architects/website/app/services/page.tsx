"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { Building2, TrendingUp, CheckCircle2, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Commercial Spaces",
    description: "Professional commercial spaces services delivered with expertise, innovation, and attention to detail that defines Vikram Malhotra Interior Architects.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Sustainable design solutions",
      "Budget and timeline management",
      "Post-completion support"
    ]
  },
  {
    icon: TrendingUp,
    title: "Urban Planning",
    description: "Professional urban planning services delivered with expertise, innovation, and attention to detail that defines Vikram Malhotra Interior Architects.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Community-focused planning",
      "Environmental impact assessment",
      "Infrastructure development strategy"
    ]
  }
];

export default function Services() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-verdigris-50 via-white to-teal-50 overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.1}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12",
          )}
        />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-verdigris-900 mb-6">
              Our Services
            </h1>
            <p className="text-xl text-gray-700 leading-relaxed">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-verdigris-50 to-teal-50 rounded-2xl border-2 border-verdigris-200 hover:border-verdigris-400 transition-all hover:shadow-xl overflow-hidden"
              >
                <div className="p-8">
                  <div className="w-16 h-16 mb-6 bg-gradient-to-br from-verdigris-500 to-teal-500 rounded-full flex items-center justify-center">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>

                  <h2 className="text-3xl font-heading font-bold text-verdigris-900 mb-4">
                    {service.title}
                  </h2>

                  <p className="text-gray-700 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <h3 className="text-xl font-heading font-semibold text-verdigris-800 mb-4">
                    What We Deliver
                  </h3>

                  <ul className="space-y-3">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-verdigris-600 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-gradient-to-r from-verdigris-600 to-teal-600 p-6">
                  <Link href="/contact">
                    <Button variant="secondary" className="w-full bg-white text-verdigris-800 hover:bg-gray-100">
                      Get Started
                      <ArrowRight className="ml-2" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-verdigris-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-verdigris-900 mb-4">
              Our Process
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A systematic approach to bringing your vision to life
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              { step: "01", title: "Consultation", description: "Understanding your vision, requirements, and goals" },
              { step: "02", title: "Design", description: "Creating innovative solutions tailored to your needs" },
              { step: "03", title: "Development", description: "Detailed planning and documentation for execution" },
              { step: "04", title: "Delivery", description: "Bringing the design to life with precision and care" }
            ].map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl border-2 border-verdigris-200 hover:border-verdigris-400 transition-all hover:shadow-lg"
              >
                <div className="text-4xl font-heading font-bold text-verdigris-200 mb-2">
                  {phase.step}
                </div>
                <h3 className="text-xl font-heading font-bold text-verdigris-900 mb-2">
                  {phase.title}
                </h3>
                <p className="text-gray-600">
                  {phase.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-verdigris-900 via-verdigris-800 to-teal-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Start Your Project Today
            </h2>
            <p className="text-xl text-verdigris-100 mb-8 max-w-2xl mx-auto">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6 h-auto">
                Contact Us
                <ArrowRight className="ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
