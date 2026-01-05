"use client";
import { motion } from "framer-motion";
import { Building2, Users, Award, Target, Lightbulb, Heart } from "lucide-react";

export default function About() {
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
              About Nexus Architects
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Transforming visions into iconic structures for over 19 years
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="font-playfair text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Nexus Architects was founded with a singular vision: to create
                architecture that transcends the ordinary and enriches lives.
                Based in Green Park, we have spent 19 years transforming this
                vision into reality through thoughtful design and meticulous
                execution.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our approach centers on human-centric design focused on user
                experience. We believe that great architecture doesn't just
                look beautiful—it enhances the lives of those who inhabit,
                work, and interact with our spaces.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                From sustainable residential projects to cutting-edge
                healthcare facilities, each design reflects our commitment to
                innovation, functionality, and timeless aesthetic excellence.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/3] bg-gradient-to-br from-malachite-500 to-malachite-700 rounded-2xl shadow-2xl overflow-hidden">
                <div className="w-full h-full flex items-center justify-center">
                  <Building2 className="w-64 h-64 text-white opacity-20" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4">
              Our Credentials
            </h2>
            <p className="text-xl text-gray-300">
              Numbers that reflect our commitment to excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Building2,
                number: "145+",
                label: "Completed Projects",
                description: "Diverse portfolio across multiple sectors",
              },
              {
                icon: Users,
                number: "13",
                label: "Professional Team Members",
                description: "Expert architects and designers",
              },
              {
                icon: Award,
                number: "19",
                label: "Years of Experience",
                description: "Nearly two decades of excellence",
              },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-8 rounded-xl bg-gray-800 border border-gray-700"
              >
                <stat.icon className="w-16 h-16 mx-auto mb-4 text-malachite-400" />
                <div className="font-playfair text-5xl font-bold text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-xl text-malachite-300 mb-3 font-semibold">
                  {stat.label}
                </div>
                <p className="text-gray-400">{stat.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: "Excellence",
                description:
                  "We strive for excellence in every project, from initial concept to final execution, ensuring quality that exceeds expectations.",
              },
              {
                icon: Lightbulb,
                title: "Innovation",
                description:
                  "Embracing cutting-edge design techniques and sustainable practices to create forward-thinking architectural solutions.",
              },
              {
                icon: Heart,
                title: "Human-Centric",
                description:
                  "Placing people at the heart of our designs, creating spaces that enhance user experience and enrich lives.",
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-gray-50 to-malachite-50 p-8 rounded-xl shadow-lg border border-gray-200"
              >
                <div className="w-16 h-16 bg-malachite-600 rounded-lg flex items-center justify-center mb-6">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 gradient-malachite">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6">
              Let's Create Something Extraordinary
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Ready to transform your vision into reality? Contact us to discuss
              your project.
            </p>
            <a
              href="/contact/"
              className="inline-block px-8 py-4 bg-white text-malachite-700 hover:bg-gray-100 rounded-lg font-semibold text-lg transition-colors shadow-xl"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
