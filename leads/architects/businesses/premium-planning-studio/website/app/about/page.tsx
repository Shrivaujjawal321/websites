"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Target, Eye, Award, Users } from "lucide-react";

export default function About() {
  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-xanadu-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-6xl font-cardo font-bold text-xanadu-800 mb-6">
              About Us
            </h1>
            <p className="text-xl text-gray-600 font-quicksand max-w-3xl mx-auto">
              Creating sustainable architectural excellence in Vasant Kunj for over 17 years
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-cardo font-bold text-xanadu-800 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 font-quicksand leading-relaxed">
                <p>
                  Founded with a vision to create sustainable and culturally respectful
                  architecture, Premium Planning Studio has been transforming spaces in
                  Vasant Kunj and across Delhi NCR for over 17 years.
                </p>
                <p>
                  Our approach combines traditional architectural wisdom with modern
                  design elements, creating spaces that are not only aesthetically
                  pleasing but also environmentally responsible and functionally
                  superior.
                </p>
                <p>
                  With a team of passionate architects and designers, we have
                  successfully delivered over 150 projects, ranging from intimate
                  residential designs to large-scale commercial and hospitality
                  developments.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="bg-xanadu-100 p-6 rounded-lg">
                <div className="text-4xl font-cardo font-bold text-xanadu-700 mb-2">
                  150+
                </div>
                <div className="text-gray-700 font-quicksand">Projects Completed</div>
              </div>
              <div className="bg-xanadu-100 p-6 rounded-lg">
                <div className="text-4xl font-cardo font-bold text-xanadu-700 mb-2">
                  17+
                </div>
                <div className="text-gray-700 font-quicksand">Years Experience</div>
              </div>
              <div className="bg-xanadu-100 p-6 rounded-lg">
                <div className="text-4xl font-cardo font-bold text-xanadu-700 mb-2">
                  40+
                </div>
                <div className="text-gray-700 font-quicksand">Awards Won</div>
              </div>
              <div className="bg-xanadu-100 p-6 rounded-lg">
                <div className="text-4xl font-cardo font-bold text-xanadu-700 mb-2">
                  95%
                </div>
                <div className="text-gray-700 font-quicksand">Client Satisfaction</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-xanadu-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-cardo font-bold text-xanadu-800 mb-4">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 font-quicksand max-w-2xl mx-auto">
              The principles that guide our work and relationships
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Target,
                title: "Sustainability",
                description:
                  "Every design respects the environment and promotes sustainable practices",
              },
              {
                icon: Eye,
                title: "Innovation",
                description:
                  "We blend traditional wisdom with cutting-edge design solutions",
              },
              {
                icon: Award,
                title: "Excellence",
                description:
                  "We strive for the highest quality in every aspect of our work",
              },
              {
                icon: Users,
                title: "Collaboration",
                description:
                  "We work closely with clients to bring their vision to life",
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <value.icon className="h-12 w-12 text-xanadu-600 mb-4" />
                <h3 className="text-xl font-cardo font-bold text-xanadu-800 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600 font-quicksand">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-xanadu-700 text-white p-8 rounded-lg"
            >
              <h3 className="text-3xl font-cardo font-bold mb-4">Our Mission</h3>
              <p className="text-xanadu-100 font-quicksand leading-relaxed">
                To create sustainable, innovative, and culturally respectful
                architectural solutions that enhance the quality of life for our
                clients and communities while preserving environmental integrity.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-xanadu-600 text-white p-8 rounded-lg"
            >
              <h3 className="text-3xl font-cardo font-bold mb-4">Our Vision</h3>
              <p className="text-xanadu-100 font-quicksand leading-relaxed">
                To be recognized as a leading architectural firm that sets the
                standard for sustainable design, innovative solutions, and client
                satisfaction across India and beyond.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
