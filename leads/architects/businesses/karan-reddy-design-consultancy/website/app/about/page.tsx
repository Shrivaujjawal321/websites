"use client";

import { motion } from "framer-motion";
import { Target, Eye, Award, Users } from "lucide-react";

function FloatingPaths({ position }: { position: number }) {
  const paths = Array.from({ length: 36 }, (_, i) => ({
    id: i,
    d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${380 - i * 5 * position} -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${152 - i * 5 * position} ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${684 - i * 5 * position} ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
    width: 0.5 + i * 0.03,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none">
      <svg className="w-full h-full text-ash-200" viewBox="0 0 696 316" fill="none">
        <title>Background Paths</title>
        {paths.map((path) => (
          <motion.path
            key={path.id}
            d={path.d}
            stroke="currentColor"
            strokeWidth={path.width}
            strokeOpacity={0.1 + path.id * 0.02}
            initial={{ pathLength: 0.3, opacity: 0.6 }}
            animate={{
              pathLength: 1,
              opacity: [0.3, 0.6, 0.3],
              pathOffset: [0, 1, 0],
            }}
            transition={{
              duration: 20 + Math.random() * 10,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
        ))}
      </svg>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div>
      {/* Hero Section with Background Paths */}
      <section className="relative min-h-[70vh] w-full flex items-center justify-center overflow-hidden bg-white">
        <div className="absolute inset-0">
          <FloatingPaths position={1} />
          <FloatingPaths position={-1} />
        </div>

        <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="max-w-4xl mx-auto"
          >
            <motion.h1
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 tracking-tight bg-gradient-to-r from-dark to-pewter bg-clip-text text-transparent"
            >
              About Us
            </motion.h1>
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-pewter text-lg md:text-xl"
            >
              Creating spaces that blend functionality with aesthetic appeal
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-ash-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-dark mb-6">Our Story</h2>
              <p className="text-pewter text-lg mb-4">
                Karan Reddy Design Consultancy was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Punjabi Bagh, we have spent 16 years transforming this vision into reality through thoughtful design and meticulous execution.
              </p>
              <p className="text-pewter text-lg mb-6">
                Our approach combines Neo-Classical design principles with modern functionality, creating spaces that are both timeless and contemporary. Every project we undertake is a testament to our commitment to excellence and innovation.
              </p>
              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-ash mb-2">119+</div>
                  <div className="text-pewter text-sm">Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-ash mb-2">16</div>
                  <div className="text-pewter text-sm">Years</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-ash mb-2">4</div>
                  <div className="text-pewter text-sm">Team</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative h-96 bg-gradient-to-br from-ash-200 to-ash-400 rounded-lg shadow-xl"
            ></motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-dark mb-4">Our Values</h2>
            <p className="text-pewter text-lg max-w-2xl mx-auto">
              The principles that guide our work and define our approach
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Target size={48} />,
                title: "Excellence",
                description: "We pursue perfection in every detail, from concept to completion.",
              },
              {
                icon: <Eye size={48} />,
                title: "Vision",
                description: "We see beyond the present to create spaces for the future.",
              },
              {
                icon: <Award size={48} />,
                title: "Quality",
                description: "We never compromise on materials, craftsmanship, or design integrity.",
              },
              {
                icon: <Users size={48} />,
                title: "Collaboration",
                description: "We work closely with clients to bring their dreams to life.",
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 rounded-lg hover:bg-ash-50 transition-colors"
              >
                <div className="text-ash mb-4 flex justify-center">{value.icon}</div>
                <h3 className="text-xl font-bold text-dark mb-3">{value.title}</h3>
                <p className="text-pewter">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-dark text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Our Team</h2>
            <p className="text-ash-200 text-lg max-w-2xl mx-auto">
              A dedicated team of 4 professionals bringing expertise and passion to every project
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <p className="text-ash-200 text-lg leading-relaxed">
              Our compact team of skilled architects and designers brings together decades of combined experience.
              Each member contributes unique expertise in healthcare architecture, urban planning, landscape design,
              and interior architecture, ensuring comprehensive solutions for every project.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-ash text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">Let's Create Together</h2>
            <p className="text-ash-200 text-lg mb-8 max-w-2xl mx-auto">
              Ready to transform your space? Get in touch with us today.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-white text-dark rounded-lg hover:bg-ash-100 transition-colors font-semibold"
            >
              Contact Us
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
