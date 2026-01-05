"use client";

import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle2, Users, Award, Target } from "lucide-react";

export default function AboutPage() {
  return (
    <main>
      <Navbar />

      {/* Hero with Background Paths */}
      <BackgroundPaths title="Our Story" />

      {/* About Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 font-vidaloka text-plum-950">
                About Neha Bhatia Design Consultancy
              </h2>
              <p className="text-lg text-plum-800 mb-6 font-rubik leading-relaxed">
                Neha Bhatia Design Consultancy was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Civil Lines, we have spent 13 years transforming this vision into reality through thoughtful design and meticulous execution.
              </p>
              <p className="text-lg text-plum-800 mb-6 font-rubik leading-relaxed">
                Our approach combines innovative design thinking with a deep understanding of spatial relationships, material science, and sustainable practices. We believe that great architecture is not just about aesthetics—it&apos;s about creating environments that enhance the human experience.
              </p>
              <p className="text-lg text-plum-700 font-rubik font-medium italic">
                Innovative solutions for modern living challenges
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80"
                alt="About Neha Bhatia Design Consultancy"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 bg-plum-50">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 font-vidaloka text-plum-950">
            Our Credentials
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: CheckCircle2,
                value: "85+",
                label: "Completed Projects",
                description: "Successfully delivered projects across various sectors",
              },
              {
                icon: Users,
                value: "4",
                label: "Professional Team Members",
                description: "Expert architects and designers dedicated to excellence",
              },
              {
                icon: Award,
                value: "13",
                label: "Years of Experience",
                description: "Over a decade of architectural innovation and expertise",
              },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                <item.icon className="w-12 h-12 text-plum-700 mb-4" />
                <div className="text-5xl font-bold text-plum-900 mb-2 font-vidaloka">
                  {item.value}
                </div>
                <h3 className="text-xl font-bold mb-2 font-vidaloka text-plum-950">
                  {item.label}
                </h3>
                <p className="text-plum-700 font-rubik">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 font-vidaloka text-plum-950">
            Our Values
          </h2>
          <p className="text-center text-plum-700 mb-16 max-w-2xl mx-auto font-rubik text-lg">
            The principles that guide our work and define our approach
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Target,
                title: "Innovation",
                description: "Pushing boundaries with creative design solutions",
              },
              {
                icon: CheckCircle2,
                title: "Quality",
                description: "Unwavering commitment to excellence in every detail",
              },
              {
                icon: Users,
                title: "Collaboration",
                description: "Working closely with clients to realize their vision",
              },
              {
                icon: Award,
                title: "Sustainability",
                description: "Designing with environmental responsibility in mind",
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="bg-plum-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-plum-700 transition-colors">
                  <value.icon className="w-10 h-10 text-plum-700 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold mb-2 font-vidaloka text-plum-950">
                  {value.title}
                </h3>
                <p className="text-plum-700 font-rubik">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-plum-900 to-berry-900 text-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-vidaloka">
              Let&apos;s Create Something Extraordinary
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-plum-100 font-rubik">
              Partner with us to transform your architectural vision into reality
            </p>
            <a
              href="/contact"
              className="bg-white text-plum-900 px-8 py-4 rounded-lg hover:bg-plum-100 transition-all font-rubik font-medium text-lg shadow-lg hover:shadow-xl inline-block"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
