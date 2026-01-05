"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Vortex } from "@/components/ui/vortex";
import { Boxes } from "@/components/ui/background-boxes";
import { Building2, Users, Award, TrendingUp, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Vortex */}
      <section className="relative min-h-screen w-full overflow-hidden">
        <Vortex
          backgroundColor="#f0fdf4"
          rangeY={800}
          particleCount={500}
          baseHue={140}
          className="flex items-center flex-col justify-center px-6 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 text-center max-w-5xl mx-auto mt-32 md:mt-40"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-gray-900 mb-6 leading-tight"
            >
              Vasant Kunj Design Workshop
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="font-body text-xl md:text-2xl lg:text-3xl text-gray-700 mb-8 max-w-3xl mx-auto"
            >
              Human-centric design focused on user experience
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="font-body text-lg md:text-xl text-gray-600 mb-12 max-w-2xl mx-auto"
            >
              Transforming spaces with industrial chic aesthetics. 18 years of architectural excellence in healthcare and hospitality design.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href="/portfolio"
                className="px-8 py-4 bg-celadon-600 hover:bg-celadon-700 transition-all duration-300 rounded-lg text-white font-medium text-lg shadow-lg hover:shadow-xl inline-flex items-center gap-2"
              >
                View Our Work
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 bg-white border-2 border-celadon-600 text-celadon-700 hover:bg-celadon-50 transition-all duration-300 rounded-lg font-medium text-lg shadow-md inline-flex items-center gap-2"
              >
                Get In Touch
              </Link>
            </motion.div>
          </motion.div>
        </Vortex>
      </section>

      {/* Stats Section with Background Boxes */}
      <section className="relative min-h-[60vh] w-full overflow-hidden bg-celadon-50 flex flex-col items-center justify-center">
        <div className="absolute inset-0 w-full h-full bg-celadon-50 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />

        <div className="relative z-20 max-w-7xl mx-auto px-6 py-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="font-heading text-4xl md:text-5xl font-bold text-gray-900 text-center mb-16"
          >
            Our Track Record
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Building2, value: "36+", label: "Completed Projects" },
              { icon: Users, value: "11", label: "Team Members" },
              { icon: Award, value: "18", label: "Years Experience" },
              { icon: TrendingUp, value: "95%", label: "Client Satisfaction" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center group hover:scale-105"
              >
                <stat.icon className="w-12 h-12 mx-auto mb-4 text-celadon-600 group-hover:text-celadon-700 transition-colors" />
                <div className="font-heading text-5xl font-bold text-gray-900 mb-2">
                  {stat.value}
                </div>
                <div className="font-body text-gray-600 text-lg">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Specializations
            </h2>
            <p className="font-body text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive architectural solutions tailored to meet your unique requirements
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Healthcare Architecture",
                description: "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Vasant Kunj Design Workshop.",
                features: ["Comprehensive design documentation", "3D visualizations and renderings", "Project coordination and supervision"],
              },
              {
                title: "Hospitality Design",
                description: "Professional hospitality design services delivered with expertise, innovation, and attention to detail that defines Vasant Kunj Design Workshop.",
                features: ["Comprehensive design documentation", "3D visualizations and renderings", "Project coordination and supervision"],
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-celadon-50 to-white border border-celadon-200 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 group"
              >
                <h3 className="font-heading text-2xl font-bold text-gray-900 mb-4 group-hover:text-celadon-700 transition-colors">
                  {service.title}
                </h3>
                <p className="font-body text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 font-body text-gray-700">
                      <span className="text-celadon-600 mt-1">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-4 bg-celadon-600 hover:bg-celadon-700 text-white rounded-lg font-medium text-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              All Services
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-celadon-600 to-celadon-700 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="font-heading text-4xl md:text-5xl font-bold mb-6"
          >
            Ready to Transform Your Space?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="font-body text-xl mb-10 text-celadon-50"
          >
            Let's collaborate to bring your architectural vision to life. Contact us today for a free consultation.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-celadon-700 hover:bg-celadon-50 rounded-lg font-medium text-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Schedule Consultation
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
