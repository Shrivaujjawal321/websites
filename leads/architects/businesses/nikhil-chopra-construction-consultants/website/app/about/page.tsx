"use client";

import { motion } from "framer-motion";
import { Building2, Users, Award, Target, Eye, Heart } from "lucide-react";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-bronze-900 text-white overflow-hidden">
        <AnimatedGridPattern
          numSquares={40}
          maxOpacity={0.15}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%]"
          )}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bodoni font-bold mb-6">
              About Nikhil Chopra Construction Consultants
            </h1>
            <p className="text-xl md:text-2xl text-bronze-200 max-w-3xl mx-auto">
              Creating architecture that transcends the ordinary and enriches lives
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bodoni font-bold text-bronze-700 mb-6">Our Story</h2>
              <p className="text-lg text-bronze-600 mb-4">
                Nikhil Chopra Construction Consultants was founded with a singular vision: to create
                architecture that transcends the ordinary and enriches lives. Based in Noida Sector
                18, we have spent 13 years transforming this vision into reality through thoughtful
                design and meticulous execution.
              </p>
              <p className="text-lg text-bronze-600 mb-6">
                Our approach centers on human-centric design focused on user experience, ensuring
                that every space we create serves its occupants beautifully and functionally.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-bronze-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Building2 className="text-bronze-500" size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bodoni font-semibold text-bronze-700">
                      116+ Projects
                    </h3>
                    <p className="text-bronze-600">Successfully completed across diverse sectors</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-bronze-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="text-bronze-500" size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bodoni font-semibold text-bronze-700">
                      9 Team Members
                    </h3>
                    <p className="text-bronze-600">Dedicated professionals with diverse expertise</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-bronze-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Award className="text-bronze-500" size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bodoni font-semibold text-bronze-700">
                      13 Years Experience
                    </h3>
                    <p className="text-bronze-600">
                      Over a decade of architectural excellence
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80"
                alt="Architecture Studio"
                className="rounded-lg shadow-2xl w-full"
              />
              <div className="absolute -bottom-6 -left-6 bg-bronze-500 text-white p-6 rounded-lg shadow-xl">
                <p className="text-4xl font-bodoni font-bold">13+</p>
                <p className="text-bronze-100">Years of Excellence</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-bronze-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bodoni font-bold text-bronze-700 mb-4">
              Our Vision & Mission
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              <div className="w-16 h-16 bg-bronze-100 rounded-full flex items-center justify-center mb-6">
                <Eye className="text-bronze-500" size={32} />
              </div>
              <h3 className="text-2xl font-bodoni font-semibold text-bronze-700 mb-4">
                Our Vision
              </h3>
              <p className="text-bronze-600">
                To be recognized as a leading architectural firm that sets the standard for
                innovative, sustainable, and human-centric design in India and beyond.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              <div className="w-16 h-16 bg-bronze-100 rounded-full flex items-center justify-center mb-6">
                <Target className="text-bronze-500" size={32} />
              </div>
              <h3 className="text-2xl font-bodoni font-semibold text-bronze-700 mb-4">
                Our Mission
              </h3>
              <p className="text-bronze-600">
                To create architectural spaces that enhance the quality of life through thoughtful
                design, sustainable practices, and unwavering attention to detail.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              <div className="w-16 h-16 bg-bronze-100 rounded-full flex items-center justify-center mb-6">
                <Heart className="text-bronze-500" size={32} />
              </div>
              <h3 className="text-2xl font-bodoni font-semibold text-bronze-700 mb-4">
                Our Values
              </h3>
              <p className="text-bronze-600">
                Excellence, integrity, innovation, sustainability, and a deep commitment to
                understanding and fulfilling our clients' unique needs and aspirations.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bodoni font-bold text-bronze-700 mb-4">
              Our Approach
            </h2>
            <p className="text-xl text-bronze-600 max-w-3xl mx-auto">
              We believe great architecture begins with understanding people
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Discovery & Research",
                description:
                  "We begin every project by deeply understanding your needs, aspirations, and the context of your space.",
              },
              {
                title: "Conceptual Design",
                description:
                  "Our team develops innovative concepts that balance aesthetics, functionality, and sustainability.",
              },
              {
                title: "Detailed Planning",
                description:
                  "We create comprehensive documentation, 3D visualizations, and technical drawings for seamless execution.",
              },
              {
                title: "Project Execution",
                description:
                  "Our experts oversee every phase of construction, ensuring quality and adherence to design intent.",
              },
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-bronze-50 p-8 rounded-lg border-l-4 border-bronze-500"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-bronze-500 text-white rounded-full flex items-center justify-center font-bodoni font-bold text-xl">
                    {index + 1}
                  </div>
                  <h3 className="text-2xl font-bodoni font-semibold text-bronze-700">
                    {step.title}
                  </h3>
                </div>
                <p className="text-bronze-600 ml-16">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-bronze-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bodoni font-bold mb-6">
              Let's Create Something Extraordinary
            </h2>
            <p className="text-xl mb-8 text-bronze-100">
              Partner with us to transform your architectural vision into reality
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-white text-bronze-700 rounded-lg hover:bg-bronze-50 transition-all duration-300 font-medium shadow-lg"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
