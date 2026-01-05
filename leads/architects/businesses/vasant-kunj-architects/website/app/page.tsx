"use client";

import Link from "next/link";
import { Vortex } from "@/components/ui/vortex";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { AnimatePresence, motion } from "framer-motion";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { Building2, Compass, Home, ArrowRight } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function HomePage() {
  return (
    <div className="pt-20">
      {/* Hero Section with Vortex */}
      <section className="relative h-[90vh] overflow-hidden">
        <Vortex
          backgroundColor="#2A1E14"
          rangeY={800}
          particleCount={500}
          baseHue={30}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-coffee-100 mb-6">
              Vasant Kunj Architects
            </h1>
            <p className="text-xl md:text-2xl text-coffee-300 mb-8">
              Transforming Spaces with Neo-Classical Design
            </p>
            <p className="text-lg text-coffee-400 mb-12 max-w-2xl mx-auto">
              Human-centric design focused on user experience. Creating architecture that transcends the ordinary and enriches lives.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/portfolio"
                className="px-8 py-4 bg-coffee-600 hover:bg-coffee-700 transition duration-200 rounded-lg text-white shadow-lg font-work text-sm uppercase tracking-wider"
              >
                View Projects
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 border-2 border-coffee-500 text-coffee-200 hover:bg-coffee-800/50 transition duration-200 rounded-lg font-work text-sm uppercase tracking-wider"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </Vortex>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-coffee-800 text-coffee-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <div className="text-5xl font-bold text-coffee-400 mb-2">43+</div>
              <div className="text-coffee-300 font-work">Projects Completed</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <div className="text-5xl font-bold text-coffee-400 mb-2">22</div>
              <div className="text-coffee-300 font-work">Years Experience</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-center"
            >
              <div className="text-5xl font-bold text-coffee-400 mb-2">7</div>
              <div className="text-coffee-300 font-work">Team Members</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-center"
            >
              <div className="text-5xl font-bold text-coffee-400 mb-2">95%</div>
              <div className="text-coffee-300 font-work">Client Satisfaction</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section with Canvas Reveal */}
      <section className="py-20 bg-coffee-50 relative overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.1}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12",
          )}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-coffee-900 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-coffee-700 max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ServiceCard
              title="Educational Spaces"
              description="Expert educational spaces solutions for your project"
              icon={<Building2 className="w-8 h-8" />}
              colors={[[111, 78, 55], [155, 122, 93]]}
            />
            <ServiceCard
              title="Urban Planning"
              description="Expert urban planning solutions for your project"
              icon={<Compass className="w-8 h-8" />}
              colors={[[74, 52, 36], [111, 78, 55]]}
            />
            <ServiceCard
              title="Residential Design"
              description="Expert residential design solutions for your project"
              icon={<Home className="w-8 h-8" />}
              colors={[[155, 122, 93], [197, 171, 148]]}
            />
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-4 bg-coffee-700 hover:bg-coffee-800 text-coffee-100 rounded-lg transition-colors font-work text-sm uppercase tracking-wider"
            >
              All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-coffee-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-coffee-900 mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-coffee-700 max-w-2xl mx-auto">
              Explore our portfolio of award-winning architectural designs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Commercial Excellence",
                description: "Modern commercial space with sustainable design principles",
                image: "/images/project-1.png",
                category: "Commercial",
              },
              {
                title: "Residential Harmony",
                description: "Luxurious family home blending comfort with elegance",
                image: "/images/project-2.png",
                category: "Residential",
              },
              {
                title: "Urban Innovation",
                description: "Contemporary urban development with smart integration",
                image: "/images/project-3.png",
                category: "Mixed Use",
              },
            ].map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden bg-coffee-200">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-coffee-900 via-coffee-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="text-sm font-work text-coffee-400 mb-2">
                      {project.category}
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                    <p className="text-coffee-300 text-sm">{project.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-8 py-4 bg-coffee-700 hover:bg-coffee-800 text-coffee-100 rounded-lg transition-colors font-work text-sm uppercase tracking-wider"
            >
              View All Projects
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-coffee-900 text-coffee-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-coffee-300 mb-8 max-w-2xl mx-auto">
              Let's collaborate to bring your architectural vision to life. Contact us today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="px-8 py-4 bg-coffee-600 hover:bg-coffee-700 transition duration-200 rounded-lg text-white shadow-lg font-work text-sm uppercase tracking-wider"
              >
                Schedule Consultation
              </Link>
              <a
                href="tel:+911196968909"
                className="px-8 py-4 border-2 border-coffee-500 text-coffee-200 hover:bg-coffee-800/50 transition duration-200 rounded-lg font-work text-sm uppercase tracking-wider"
              >
                Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

// Service Card Component with Canvas Reveal
function ServiceCard({
  title,
  description,
  icon,
  colors,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  colors: number[][];
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative border-2 border-coffee-300 group flex items-center justify-center max-w-sm w-full mx-auto p-8 h-[25rem] rounded-lg overflow-hidden"
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full w-full absolute inset-0"
          >
            <CanvasRevealEffect
              animationSpeed={3}
              containerClassName="bg-coffee-800"
              colors={colors}
              dotSize={2}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20 text-center">
        <div className="text-coffee-700 group-hover:text-coffee-100 transition duration-200 w-full mx-auto flex items-center justify-center mb-4">
          {icon}
        </div>
        <h3 className="text-2xl font-bold text-coffee-900 group-hover:text-coffee-100 transition duration-200 mb-3">
          {title}
        </h3>
        <p className="text-coffee-700 group-hover:text-coffee-300 transition duration-200 font-work text-sm">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
