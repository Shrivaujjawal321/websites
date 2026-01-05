"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Users, Award, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

function FloatingPaths({ position }: { position: number }) {
  const paths = Array.from({ length: 36 }, (_, i) => ({
    id: i,
    d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${
      380 - i * 5 * position
    } -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${
      152 - i * 5 * position
    } ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${
      684 - i * 5 * position
    } ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
    width: 0.5 + i * 0.03,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none">
      <svg
        className="w-full h-full text-charcoal-800"
        viewBox="0 0 696 316"
        fill="none"
      >
        <title>Background Paths</title>
        {paths.map((path) => (
          <motion.path
            key={path.id}
            d={path.d}
            stroke="currentColor"
            strokeWidth={path.width}
            strokeOpacity={0.05 + path.id * 0.01}
            initial={{ pathLength: 0.3, opacity: 0.4 }}
            animate={{
              pathLength: 1,
              opacity: [0.2, 0.4, 0.2],
              pathOffset: [0, 1, 0],
            }}
            transition={{
              duration: 20 + Math.random() * 10,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
        ))}
      </svg>
    </div>
  );
}

export default function Home() {
  const features = [
    {
      icon: Building2,
      title: "123+ Projects",
      description: "Successfully completed architectural projects across residential, commercial, and institutional sectors",
    },
    {
      icon: Users,
      title: "13 Team Members",
      description: "Expert professionals dedicated to bringing your architectural vision to life",
    },
    {
      icon: Award,
      title: "14 Years Experience",
      description: "Over a decade of architectural excellence and innovative design solutions",
    },
  ];

  const services = [
    {
      title: "Commercial Spaces",
      description: "Transforming business environments with innovative, functional design",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    },
    {
      title: "Hospitality Design",
      description: "Creating memorable experiences through thoughtful hospitality architecture",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    },
    {
      title: "Educational Spaces",
      description: "Designing inspiring learning environments for the next generation",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with Background Paths */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-charcoal-50 via-white to-charcoal-100">
        {/* Background Paths Animation */}
        <div className="absolute inset-0">
          <FloatingPaths position={1} />
          <FloatingPaths position={-1} />
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="text-center max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2 }}
            >
              <h1 className="text-5xl sm:text-6xl lg:text-8xl font-typewriter font-bold text-charcoal-900 mb-6 leading-tight tracking-tight">
                {"Skyline Architects".split(" ").map((word, wordIndex) => (
                  <span key={wordIndex} className="inline-block mr-4 last:mr-0">
                    {word.split("").map((letter, letterIndex) => (
                      <motion.span
                        key={`${wordIndex}-${letterIndex}`}
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{
                          delay: wordIndex * 0.1 + letterIndex * 0.03,
                          type: "spring",
                          stiffness: 150,
                          damping: 25,
                        }}
                        className="inline-block"
                      >
                        {letter}
                      </motion.span>
                    ))}
                  </span>
                ))}
              </h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-xl sm:text-2xl text-charcoal-600 mb-8 font-light"
              >
                Architecture Beyond Imagination
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="text-lg text-charcoal-500 mb-12 max-w-3xl mx-auto"
              >
                With 14 years of architectural excellence in South Extension, we specialize in Commercial Spaces, Hospitality Design, and Educational Spaces. Creating spaces that inspire, function flawlessly, and stand the test of time.
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link href="/portfolio">
                <Button
                  size="lg"
                  className="bg-charcoal-800 hover:bg-charcoal-700 text-white px-8 py-6 text-lg font-semibold group transition-all duration-300 hover:shadow-2xl hover:-translate-y-0.5"
                >
                  View Our Work
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-charcoal-800 text-charcoal-800 hover:bg-charcoal-800 hover:text-white px-8 py-6 text-lg font-semibold transition-all duration-300 hover:shadow-xl"
                >
                  Get In Touch
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-8 rounded-2xl bg-charcoal-50 hover:bg-charcoal-100 transition-colors group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-full bg-charcoal-800 text-white group-hover:scale-110 transition-transform">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-typewriter font-bold text-charcoal-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-charcoal-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-charcoal-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-typewriter font-bold text-charcoal-900 mb-4">
              Our Services
            </h2>
            <p className="text-xl text-charcoal-600 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative h-64 rounded-2xl overflow-hidden mb-6">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-charcoal-900/40 group-hover:bg-charcoal-900/60 transition-colors" />
                </div>
                <h3 className="text-2xl font-typewriter font-bold text-charcoal-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-charcoal-600 mb-4">
                  {service.description}
                </p>
                <Link
                  href="/services"
                  className="inline-flex items-center text-charcoal-800 font-semibold hover:text-charcoal-600 transition-colors"
                >
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-charcoal-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-typewriter font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-charcoal-200 mb-10 max-w-2xl mx-auto">
              Let's discuss your architectural vision and create something extraordinary together.
            </p>
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-white text-charcoal-900 hover:bg-charcoal-100 px-8 py-6 text-lg font-semibold group"
              >
                Contact Us Today
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
