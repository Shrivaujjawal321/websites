"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Award, Users, Target, Heart } from "lucide-react";
import Image from "next/image";

export default function About() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-bistre-dark via-bistre to-bistre-light text-[#FBF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-heading text-5xl md:text-7xl mb-6">
              About Premium Interior Architects
            </h1>
            <p className="text-xl md:text-2xl text-bistre-light max-w-3xl mx-auto font-body">
              Crafting timeless architecture rooted in contextual sensitivity
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-[#FBF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="font-heading text-4xl md:text-5xl text-bistre mb-6">
                Our Story
              </h2>
              <p className="text-bistre-light text-lg mb-4 font-body">
                Premium Interior Architects was founded with a singular vision: to create architecture
                that transcends the ordinary and enriches lives. Based in Karol Bagh, we have spent
                9 years transforming this vision into reality through thoughtful design and meticulous execution.
              </p>
              <p className="text-bistre-light text-lg mb-6 font-body">
                Our approach is rooted in contextual sensitivity – understanding the unique character
                of each site, the aspirations of our clients, and the broader environmental and cultural
                context. This philosophy guides every project we undertake, from intimate residential
                spaces to expansive landscape designs.
              </p>
              <div className="bg-bistre/5 p-6 rounded-lg border-l-4 border-bistre">
                <p className="font-heading text-2xl text-bistre italic">
                  "Timeless architecture rooted in contextual sensitivity"
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=1000&fit=crop"
                alt="Architecture workspace"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-bistre-dark text-[#FBF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl mb-4">
              Our Core Values
            </h2>
            <p className="text-bistre-light text-lg max-w-2xl mx-auto font-body">
              The principles that guide our work and relationships
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Target size={40} />,
                title: "Excellence",
                description: "Unwavering commitment to quality in every detail",
              },
              {
                icon: <Users size={40} />,
                title: "Collaboration",
                description: "Working closely with clients to realize their vision",
              },
              {
                icon: <Heart size={40} />,
                title: "Passion",
                description: "Deep love for architecture drives everything we do",
              },
              {
                icon: <Award size={40} />,
                title: "Innovation",
                description: "Pushing boundaries while respecting tradition",
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-bistre p-8 rounded-lg text-center hover:bg-bistre-light transition-colors"
              >
                <div className="w-20 h-20 bg-bistre-accent text-[#FBF8F3] rounded-full flex items-center justify-center mx-auto mb-6">
                  {value.icon}
                </div>
                <h3 className="font-heading text-2xl mb-3">{value.title}</h3>
                <p className="text-bistre-light font-body">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 bg-[#FBF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-bistre mb-4">
              Our Credentials
            </h2>
            <p className="text-bistre-light text-lg max-w-2xl mx-auto font-body">
              A track record of excellence and growth
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                number: "29+",
                label: "Completed Projects",
                description: "Successfully delivered architectural solutions",
              },
              {
                number: "13",
                label: "Professional Team Members",
                description: "Experienced architects and designers",
              },
              {
                number: "9",
                label: "Years of Experience",
                description: "Serving clients since 2016",
              },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-lg shadow-lg text-center border border-bistre/10 hover:shadow-2xl transition-shadow"
              >
                <div className="font-heading text-6xl text-bistre mb-3">{stat.number}</div>
                <h3 className="font-heading text-2xl text-bistre-dark mb-2">{stat.label}</h3>
                <p className="text-bistre-light font-body">{stat.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-bistre text-[#FBF8F3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-4xl md:text-5xl mb-6">
              Let's Create Something Extraordinary
            </h2>
            <p className="text-xl mb-8 text-bistre-light font-body">
              Partner with us to bring your architectural vision to life
            </p>
            <a
              href="/contact"
              className="inline-block bg-bistre-accent text-[#FBF8F3] px-8 py-4 rounded-full hover:bg-bistre-light transition-colors font-body text-lg"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
