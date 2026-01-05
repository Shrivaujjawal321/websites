"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Award, Users, Target, Lightbulb, Heart, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-persianrose-50 via-white to-persianrose-100">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.15}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12",
          )}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-heading text-6xl md:text-7xl font-bold text-gray-900 mb-6"
          >
            About <span className="text-persianrose-600">Our Studio</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            25+ years of architectural excellence in Delhi NCR
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-lg text-gray-600">
                <p>
                  Founded in 2000, Shweta Jain Architect & Associates has been at the forefront of architectural innovation in Delhi NCR for over two decades. Our journey began with a simple vision: to create spaces that seamlessly blend traditional Indian architectural elements with contemporary design principles.
                </p>
                <p>
                  Under the leadership of Principal Architect Shweta Jain, our firm has grown from a small studio to a recognized name in residential, commercial, and heritage conservation projects. We believe that architecture is not just about buildings—it's about creating experiences, preserving history, and shaping the future.
                </p>
                <p>
                  Today, with a portfolio of over 150 completed projects and 40+ industry awards, we continue to push boundaries while staying true to our core values of sustainability, innovation, and client-centric design.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80"
                alt="Architecture Studio"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-5xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ValueCard
              icon={<Target className="w-10 h-10" />}
              title="Excellence"
              description="We pursue excellence in every project, no matter the scale or complexity"
            />
            <ValueCard
              icon={<Lightbulb className="w-10 h-10" />}
              title="Innovation"
              description="Pushing boundaries with creative solutions and cutting-edge design"
            />
            <ValueCard
              icon={<Heart className="w-10 h-10" />}
              title="Sustainability"
              description="Building responsibly for a better tomorrow with eco-friendly practices"
            />
            <ValueCard
              icon={<Users className="w-10 h-10" />}
              title="Collaboration"
              description="Working closely with clients to bring their vision to life"
            />
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-5xl font-bold text-gray-900 mb-4">Leadership</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Meet the visionaries behind our success
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-persianrose-50 to-white rounded-2xl p-12 shadow-xl"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                <div className="relative h-80 md:h-96 rounded-2xl overflow-hidden shadow-xl">
                  <Image
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80"
                    alt="Shweta Jain"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="md:col-span-2">
                  <h3 className="font-heading text-3xl font-bold text-gray-900 mb-2">
                    Shweta Jain
                  </h3>
                  <p className="text-persianrose-600 font-semibold text-lg mb-4">
                    Principal Architect & Founder
                  </p>
                  <p className="text-gray-600 mb-6">
                    With over 25 years of experience in architecture and design, Shweta Jain has established herself as a leading voice in contemporary Indian architecture. Her expertise spans landscape architecture, heritage conservation, and interior design, with a particular focus on blending traditional and modern elements.
                  </p>
                  <p className="text-gray-600 mb-6">
                    Shweta's work has been recognized with numerous awards, and she regularly speaks at architecture conferences across India. She holds a Master's degree in Architecture and is a registered member of the Council of Architecture.
                  </p>
                  <div className="flex gap-4">
                    <Award className="w-6 h-6 text-persianrose-600" />
                    <div>
                      <p className="font-semibold text-gray-900">40+ Awards</p>
                      <p className="text-sm text-gray-600">Industry Recognition</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-24 bg-gradient-to-br from-persianrose-600 to-persianrose-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-5xl font-bold mb-4">Our Achievements</h2>
            <p className="text-xl text-white/90">
              A legacy of excellence and innovation
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <AchievementCard
              number="150+"
              title="Projects Completed"
              description="Across residential, commercial, and institutional sectors"
            />
            <AchievementCard
              number="40+"
              title="Awards & Recognition"
              description="For design excellence and sustainable practices"
            />
            <AchievementCard
              number="95%"
              title="Client Satisfaction"
              description="Maintained through personalized service and quality"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-5xl font-bold text-gray-900 mb-6">
              Let's Work Together
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Ready to start your architectural journey with us?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-persianrose-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-persianrose-700 transition-all shadow-xl hover:shadow-2xl"
            >
              Get in Touch
              <ArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function ValueCard({ icon, title, description }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-persianrose-400 transition-all hover:shadow-xl group"
    >
      <div className="w-16 h-16 rounded-full bg-persianrose-100 flex items-center justify-center mb-6 text-persianrose-600 group-hover:bg-persianrose-600 group-hover:text-white transition-colors">
        {icon}
      </div>
      <h3 className="font-heading text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  );
}

function AchievementCard({ number, title, description }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="text-center"
    >
      <div className="text-6xl font-bold mb-4">{number}</div>
      <h3 className="font-heading text-2xl font-bold mb-2">{title}</h3>
      <p className="text-white/80">{description}</p>
    </motion.div>
  );
}
