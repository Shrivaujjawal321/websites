"use client";

import { motion } from "framer-motion";
import { Award, Users, Target, TrendingUp } from "lucide-react";
import Image from "next/image";

export default function About() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-indanthrone-50 to-white">
        <div className="container mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold text-center mb-6 text-indanthrone"
          >
            About Premium Construction Consultants
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-center text-indanthrone-dark/70 max-w-3xl mx-auto"
          >
            Timeless architecture rooted in contextual sensitivity
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6 text-indanthrone">
                Our Story
              </h2>
              <p className="text-lg text-indanthrone-dark/80 mb-4 leading-relaxed">
                Premium Construction Consultants was founded with a singular
                vision: to create architecture that transcends the ordinary and
                enriches lives. Based in Hauz Khas, we have spent 21 years
                transforming this vision into reality through thoughtful design
                and meticulous execution.
              </p>
              <p className="text-lg text-indanthrone-dark/80 mb-6 leading-relaxed">
                Our approach combines contemporary design principles with deep
                respect for context, creating spaces that are both innovative
                and timeless. Every project is an opportunity to push
                boundaries while honoring the unique requirements of our
                clients and their environments.
              </p>
              <div className="bg-indanthrone-50 p-6 rounded-lg border-l-4 border-indanthrone">
                <p className="text-indanthrone font-semibold italic text-lg">
                  "Timeless architecture rooted in contextual sensitivity"
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-96 rounded-lg overflow-hidden shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indanthrone to-indanthrone-light opacity-20"></div>
              <div className="absolute inset-0 flex items-center justify-center text-white text-6xl font-bold">
                21 Years
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-indanthrone-50">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-12 text-indanthrone"
          >
            Our Values
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <ValueCard
              icon={Target}
              title="Excellence"
              description="Committed to delivering exceptional quality in every project we undertake"
              delay={0}
            />
            <ValueCard
              icon={Users}
              title="Collaboration"
              description="Working closely with clients to bring their vision to life"
              delay={0.1}
            />
            <ValueCard
              icon={TrendingUp}
              title="Innovation"
              description="Pushing boundaries with creative and sustainable design solutions"
              delay={0.2}
            />
            <ValueCard
              icon={Award}
              title="Integrity"
              description="Building trust through transparency and honest communication"
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-12 text-indanthrone"
          >
            Our Credentials
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <CredentialCard
              number="98+"
              label="Completed Projects"
              description="Successfully delivered across various sectors"
              delay={0}
            />
            <CredentialCard
              number="14"
              label="Professional Team Members"
              description="Experienced architects and designers"
              delay={0.2}
            />
            <CredentialCard
              number="21"
              label="Years of Experience"
              description="Established reputation in Delhi NCR"
              delay={0.4}
            />
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-b from-indanthrone to-indanthrone-dark text-white">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-6"
          >
            Based in Hauz Khas
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl text-center text-indanthrone-light max-w-3xl mx-auto mb-12"
          >
            Serving Delhi NCR and beyond with world-class architectural services
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <p className="text-lg mb-4">
              Our team of 14 dedicated professionals brings together diverse
              expertise in interior architecture, landscape architecture,
              heritage conservation, and educational space design.
            </p>
            <p className="text-indanthrone-light">
              We believe in creating spaces that inspire, function beautifully,
              and stand the test of time.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function ValueCard({
  icon: Icon,
  title,
  description,
  delay,
}: {
  icon: any;
  title: string;
  description: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
    >
      <Icon className="w-12 h-12 text-indanthrone mb-4" />
      <h3 className="text-xl font-bold text-indanthrone mb-2">{title}</h3>
      <p className="text-indanthrone-dark/70">{description}</p>
    </motion.div>
  );
}

function CredentialCard({
  number,
  label,
  description,
  delay,
}: {
  number: string;
  label: string;
  description: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      className="bg-indanthrone-50 p-8 rounded-lg text-center border-2 border-indanthrone/20 hover:border-indanthrone/50 transition-all"
    >
      <div className="text-5xl font-bold text-indanthrone mb-2">{number}</div>
      <h3 className="text-xl font-bold text-indanthrone-dark mb-2">{label}</h3>
      <p className="text-indanthrone-dark/70">{description}</p>
    </motion.div>
  );
}
