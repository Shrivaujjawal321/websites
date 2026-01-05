"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { DottedSurface } from "@/components/ui/dotted-surface";
import { Award, Users, Briefcase } from "lucide-react";

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-slate-950 overflow-hidden">
        <DottedSurface className="absolute inset-0" dotColor="rgba(94, 234, 212, 0.08)" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-6xl font-bold font-josefin mb-6 text-transparent bg-clip-text bg-gradient-to-r from-mint-400 via-mint-300 to-mint-500">
              About Connaught Place Architecture Studio
            </h1>
            <p className="text-xl text-slate-300 font-openSans max-w-3xl mx-auto">
              23 years of architectural excellence in Malviya Nagar
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold font-josefin mb-6 text-mint-400">
                Our Story
              </h2>
              <p className="text-slate-300 mb-4 font-openSans leading-relaxed">
                Connaught Place Architecture Studio was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Malviya Nagar, we have spent 23 years transforming this vision into reality through thoughtful design and meticulous execution.
              </p>
              <p className="text-slate-300 mb-6 font-openSans leading-relaxed">
                Innovative solutions for modern living challenges guide our approach to every project. We believe that great architecture should not only be beautiful but also functional, sustainable, and deeply connected to the community it serves.
              </p>

              <h3 className="text-2xl font-bold font-josefin mb-4 text-white">
                Our Credentials
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-slate-300 font-openSans">
                  <div className="w-2 h-2 bg-mint-400 rounded-full" />
                  <span>113+ Completed Projects</span>
                </li>
                <li className="flex items-center gap-3 text-slate-300 font-openSans">
                  <div className="w-2 h-2 bg-mint-400 rounded-full" />
                  <span>6 Professional Team Members</span>
                </li>
                <li className="flex items-center gap-3 text-slate-300 font-openSans">
                  <div className="w-2 h-2 bg-mint-400 rounded-full" />
                  <span>23 Years of Experience</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative h-[500px] rounded-2xl overflow-hidden"
            >
              <Image
                src="/images/about-hero.png"
                alt="About Connaught Place Architecture Studio"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-slate-950 relative">
        <DottedSurface className="absolute inset-0 opacity-20" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center bg-slate-900 p-8 rounded-xl border border-slate-800"
            >
              <Award className="w-12 h-12 text-mint-400 mx-auto mb-4" />
              <h3 className="text-5xl font-bold font-josefin text-white mb-2">23</h3>
              <p className="text-slate-400 font-openSans">Years of Experience</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center bg-slate-900 p-8 rounded-xl border border-slate-800"
            >
              <Briefcase className="w-12 h-12 text-mint-400 mx-auto mb-4" />
              <h3 className="text-5xl font-bold font-josefin text-white mb-2">113+</h3>
              <p className="text-slate-400 font-openSans">Completed Projects</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center bg-slate-900 p-8 rounded-xl border border-slate-800"
            >
              <Users className="w-12 h-12 text-mint-400 mx-auto mb-4" />
              <h3 className="text-5xl font-bold font-josefin text-white mb-2">6</h3>
              <p className="text-slate-400 font-openSans">Professional Team</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-slate-800 p-8 rounded-xl border border-slate-700"
            >
              <h3 className="text-3xl font-bold font-josefin text-mint-400 mb-4">
                Our Mission
              </h3>
              <p className="text-slate-300 font-openSans leading-relaxed">
                To create architectural solutions that seamlessly blend form and function, delivering spaces that inspire, perform, and endure. We are committed to sustainability, innovation, and exceeding our clients&apos; expectations through collaborative design processes.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-slate-800 p-8 rounded-xl border border-slate-700"
            >
              <h3 className="text-3xl font-bold font-josefin text-mint-400 mb-4">
                Our Vision
              </h3>
              <p className="text-slate-300 font-openSans leading-relaxed">
                To be recognized as the leading architectural firm in the region, known for transforming spaces and communities through innovative, sustainable, and human-centered design. We envision a future where architecture creates meaningful connections between people and their environments.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
