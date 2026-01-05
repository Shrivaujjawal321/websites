"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Users, Award, Briefcase, Target } from "lucide-react";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";

export default function About() {
  const credentials = [
    { icon: Briefcase, value: "132+", label: "Completed Projects" },
    { icon: Users, value: "11", label: "Team Members" },
    { icon: Award, value: "10", label: "Years of Experience" },
  ];

  const values = [
    {
      icon: Target,
      title: "Our Vision",
      description: "To create architecture that transcends the ordinary and enriches lives through thoughtful design and meticulous execution.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We are committed to delivering excellence in every project, combining innovative design with sustainable practices.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "We work closely with our clients to understand their vision and bring it to life with precision and creativity.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-eigengrau-primary">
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

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
              About Urban Architecture Studio
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Timeless architecture rooted in contextual sensitivity
            </p>
          </motion.div>

          {/* Credentials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {credentials.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-eigengrau-dark/50 backdrop-blur-sm border border-eigengrau-light/20 p-8 rounded-lg text-center"
              >
                <item.icon className="w-12 h-12 text-eigengrau-muted mx-auto mb-4" />
                <div className="text-4xl font-heading font-bold mb-2">
                  {item.value}
                </div>
                <div className="text-gray-400">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-eigengrau-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  Urban Architecture Studio was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Greater Kailash, we have spent 10 years transforming this vision into reality through thoughtful design and meticulous execution.
                </p>
                <p>
                  Our approach combines contemporary design principles with a deep understanding of local context and environmental considerations. Every project we undertake reflects our commitment to excellence and our passion for creating spaces that inspire.
                </p>
                <p>
                  With a team of 11 dedicated professionals, we have successfully completed over 132 projects, each one a testament to our dedication to quality and innovation in architectural design.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-[400px] rounded-lg overflow-hidden"
            >
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
                alt="Our Office"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-eigengrau-dark/20" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-eigengrau-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              Our Values
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              The principles that guide our work and relationships
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-eigengrau-dark/50 backdrop-blur-sm border border-eigengrau-light/20 p-8 rounded-lg"
              >
                <value.icon className="w-12 h-12 text-eigengrau-muted mb-4" />
                <h3 className="text-2xl font-heading font-semibold mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-400">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-20 bg-eigengrau-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              Based in Greater Kailash
            </h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Serving clients across Delhi NCR with innovative architectural solutions
            </p>
            <div className="bg-eigengrau-primary/50 backdrop-blur-sm border border-eigengrau-light/20 p-8 rounded-lg max-w-2xl mx-auto">
              <p className="text-lg text-gray-300">
                <strong className="text-white">Office Location:</strong><br />
                Greater Kailash, Delhi NCR
              </p>
              <p className="text-lg text-gray-300 mt-4">
                <strong className="text-white">Contact:</strong><br />
                +91-11-86819597
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
