"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Award, Users, Building2, CheckCircle2 } from "lucide-react";
import { Boxes } from "@/components/ui/background-boxes";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { AnimatedGrid } from "@/components/ui/animated-grid";
import { Button } from "@/components/ui/button";

export default function Home() {
  const services = [
    {
      title: "Sustainable Architecture",
      description: "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
      icon: Building2,
    },
    {
      title: "Healthcare Architecture",
      description: "Professional healthcare architecture services delivered with expertise and attention to detail.",
      icon: Building2,
    },
    {
      title: "Interior Architecture",
      description: "Professional interior architecture services delivered with expertise and attention to detail.",
      icon: Building2,
    },
    {
      title: "Hospitality Design",
      description: "Create memorable hospitality experiences through architecture that delights guests and drives business.",
      icon: Building2,
    },
  ];

  const stats = [
    { label: "Years Experience", value: "19+" },
    { label: "Projects Completed", value: "100+" },
    { label: "Team Members", value: "5" },
    { label: "Industry Awards", value: "3" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with Background Boxes */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-razzmatazz-900 via-razzmatazz-700 to-razzmatazz-600">
        <div className="absolute inset-0 w-full h-full bg-razzmatazz-900 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />

        <div className="container mx-auto px-4 md:px-6 relative z-30">
          <div className="max-w-5xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-white mb-6 tracking-tight">
                Urban Design Workshop
              </h1>
              <p className="text-xl md:text-2xl lg:text-3xl font-heading text-razzmatazz-100 mb-4">
                Designing Your Dreams
              </p>
              <p className="text-lg md:text-xl text-razzmatazz-200 max-w-3xl mx-auto mb-8 font-body leading-relaxed">
                With 19 years of architectural excellence in Saket, we transform visions into iconic structures. Creating spaces that inspire, function flawlessly, and stand the test of time.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link href="/contact">
                  <Button
                    size="lg"
                    className="bg-white text-razzmatazz-600 hover:bg-razzmatazz-50 font-body font-semibold text-lg px-8 py-6 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300"
                  >
                    Start Your Project
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/portfolio">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-white text-white hover:bg-white/10 font-body font-semibold text-lg px-8 py-6 rounded-xl backdrop-blur-sm"
                  >
                    View Portfolio
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-30"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2"
          >
            <motion.div className="w-1 h-2 bg-white rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <h3 className="text-4xl md:text-5xl font-heading font-bold text-razzmatazz-600 mb-2">
                  {stat.value}
                </h3>
                <p className="text-gray-600 font-body">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section with Background Paths */}
      <section className="relative py-24 bg-gradient-to-b from-white to-razzmatazz-50 overflow-hidden">
        <BackgroundPaths />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-gray-900 mb-4">
              What We Do
            </h2>
            <p className="text-xl text-gray-600 font-body max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-razzmatazz-100"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-razzmatazz-500 to-razzmatazz-600 rounded-xl flex items-center justify-center mb-6">
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-heading font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 font-body leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/services">
              <Button
                size="lg"
                className="bg-razzmatazz-600 hover:bg-razzmatazz-700 text-white font-body font-semibold px-8 py-6 rounded-xl shadow-lg"
              >
                Explore All Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section with Animated Grid */}
      <section className="relative py-24 bg-gray-900 text-white overflow-hidden">
        <AnimatedGrid />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4">
              Why Urban Design Workshop?
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {[
              {
                icon: Award,
                title: "19+ Years Experience",
                description: "Proven track record with 100+ successful projects across Saket and beyond.",
              },
              {
                icon: Award,
                title: "Award-Winning Design",
                description: "Recognized with 3 industry awards for design excellence and innovation.",
              },
              {
                icon: Users,
                title: "Expert Team",
                description: "5 dedicated professionals including 4 licensed architects working on your project.",
              },
              {
                icon: CheckCircle2,
                title: "Client-Centric Approach",
                description: "Creating spaces that blend functionality with aesthetic appeal.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-razzmatazz-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-heading font-bold mb-3">{item.title}</h3>
                <p className="text-gray-300 font-body leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-24 bg-gradient-to-br from-razzmatazz-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-12">
              What Our Clients Say
            </h2>
            <div className="bg-white p-12 rounded-3xl shadow-xl border border-razzmatazz-100">
              <svg
                className="w-12 h-12 text-razzmatazz-400 mx-auto mb-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className="text-xl md:text-2xl font-body text-gray-700 mb-8 leading-relaxed italic">
                "Working with Urban Design Workshop was an exceptional experience. Their attention to detail and understanding of our vision resulted in a space that exceeded our expectations."
              </p>
              <div className="border-t border-gray-200 pt-6">
                <p className="font-heading font-bold text-lg text-gray-900">Satisfied Client</p>
                <p className="text-gray-600 font-body">Residential Project, Saket</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-gradient-to-br from-razzmatazz-600 via-razzmatazz-700 to-razzmatazz-800 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <AnimatedGrid />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl md:text-2xl text-razzmatazz-100 mb-10 font-body">
              Let's discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-white text-razzmatazz-600 hover:bg-razzmatazz-50 font-body font-bold text-lg px-10 py-7 rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105"
              >
                Schedule a Consultation
                <ArrowRight className="ml-2 h-6 w-6" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
