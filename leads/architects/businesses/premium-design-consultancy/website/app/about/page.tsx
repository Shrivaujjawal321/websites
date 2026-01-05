"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AnimatedGrid } from "@/components/ui/animated-grid";
import { Target, Users, Award, TrendingUp, Heart, Lightbulb } from "lucide-react";
import Image from "next/image";

export default function About() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="min-h-[60vh] flex items-center justify-center relative overflow-hidden pt-20">
        <AnimatedGrid className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white"></div>
        </AnimatedGrid>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-fraunces text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-amaranth via-amaranth-dark to-amaranth bg-clip-text text-transparent">
              About Premium Design Consultancy
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Creating architecture that transcends the ordinary and enriches lives through thoughtful design and meticulous execution
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-fraunces text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                Our Story
              </h2>
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  Premium Design Consultancy was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Vasant Vihar, we have spent 19 years transforming this vision into reality through thoughtful design and meticulous execution.
                </p>
                <p>
                  Our philosophy centers on sustainable design that respects both environment and culture. We believe that great architecture should not only be visually stunning but also functionally superior and ecologically responsible.
                </p>
                <p>
                  With 114+ completed projects across Educational Spaces, Commercial Spaces, Healthcare Architecture, and Heritage Conservation, we have established ourselves as leaders in architectural innovation and excellence.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop"
                alt="Modern office architecture"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-amaranth/30 to-transparent"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-amaranth via-amaranth-dark to-amaranth-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-fraunces text-4xl md:text-5xl font-bold mb-4">Our Credentials</h2>
            <p className="text-amaranth-100 text-xl">Numbers that speak to our expertise</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { value: "114+", label: "Completed Projects", icon: Award },
              { value: "3", label: "Professional Team Members", icon: Users },
              { value: "19", label: "Years of Experience", icon: TrendingUp },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300"
              >
                <stat.icon className="w-16 h-16 mx-auto mb-4 text-amaranth-100" />
                <div className="font-fraunces text-5xl md:text-6xl font-bold mb-2">{stat.value}</div>
                <div className="text-amaranth-100 text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-gradient-to-br from-amaranth-50 to-white p-10 rounded-2xl shadow-lg border border-amaranth/10"
            >
              <Target className="w-16 h-16 text-amaranth mb-6" />
              <h3 className="font-fraunces text-3xl font-bold mb-4 text-gray-900">Our Mission</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                To create exceptional architectural solutions that harmonize aesthetics, functionality, and sustainability. We strive to exceed client expectations while maintaining our commitment to environmental stewardship and cultural sensitivity.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-gradient-to-br from-amaranth-50 to-white p-10 rounded-2xl shadow-lg border border-amaranth/10"
            >
              <Lightbulb className="w-16 h-16 text-amaranth mb-6" />
              <h3 className="font-fraunces text-3xl font-bold mb-4 text-gray-900">Our Vision</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                To be recognized as the leading architectural consultancy in Delhi NCR, known for transformative designs that inspire communities and set new standards in sustainable architecture. We envision a future where every space we create enriches lives.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-gradient-to-b from-white to-amaranth-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-fraunces text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Principles that guide every project we undertake
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Excellence",
                description: "Unwavering commitment to the highest standards in every aspect of our work",
                icon: Award,
              },
              {
                title: "Sustainability",
                description: "Environmental consciousness integrated into every design decision",
                icon: Heart,
              },
              {
                title: "Innovation",
                description: "Embracing cutting-edge technology and creative solutions",
                icon: Lightbulb,
              },
              {
                title: "Integrity",
                description: "Transparent, honest relationships with clients and partners",
                icon: Target,
              },
              {
                title: "Collaboration",
                description: "Working together with clients to realize their vision",
                icon: Users,
              },
              {
                title: "Cultural Respect",
                description: "Honoring heritage and local context in our designs",
                icon: TrendingUp,
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-amaranth/10 hover:border-amaranth/30"
              >
                <value.icon className="w-12 h-12 text-amaranth mb-4" />
                <h3 className="font-fraunces text-2xl font-bold mb-3 text-gray-900">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-fraunces text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                Located in Vasant Vihar
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Our office in Vasant Vihar, Delhi NCR, serves as the hub for our creative and technical operations. This strategic location allows us to serve clients across the region while maintaining close connections with the vibrant architectural community of Delhi.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-amaranth rounded-full mt-2"></div>
                  <div>
                    <p className="font-semibold text-gray-900">Address</p>
                    <p className="text-gray-600">Vasant Vihar, Delhi NCR</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-amaranth rounded-full mt-2"></div>
                  <div>
                    <p className="font-semibold text-gray-900">Phone</p>
                    <p className="text-gray-600">+91-11-54595694</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-amaranth rounded-full mt-2"></div>
                  <div>
                    <p className="font-semibold text-gray-900">Email</p>
                    <p className="text-gray-600">contact@premiumdesignco@gmail.com</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop"
                alt="Vasant Vihar cityscape"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-amaranth/30 to-transparent"></div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
