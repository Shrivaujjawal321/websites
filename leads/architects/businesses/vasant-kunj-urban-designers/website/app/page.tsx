"use client";
import { Vortex } from "@/components/ui/vortex";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Users, Award, Calendar } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Vortex */}
      <section className="relative h-screen w-full overflow-hidden">
        <Vortex
          backgroundColor="#2C1810"
          baseHue={25}
          particleCount={500}
          rangeY={800}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-background mb-6">
              Vasant Kunj Urban Designers
            </h1>
            <p className="text-lg md:text-2xl text-background/90 mb-8 max-w-2xl mx-auto">
              Transforming Spaces with Neo-Classical Design
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/portfolio"
                className="px-8 py-4 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-all duration-300 font-semibold flex items-center gap-2 shadow-lg hover:shadow-xl"
              >
                View Our Projects
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 bg-background/10 backdrop-blur-sm text-background border-2 border-background/30 rounded-md hover:bg-background/20 transition-all duration-300 font-semibold"
              >
                Get Consultation
              </Link>
            </div>
          </motion.div>
        </Vortex>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="flex justify-center mb-4">
                <CheckCircle2 size={48} />
              </div>
              <div className="text-4xl md:text-5xl font-bold mb-2">144+</div>
              <div className="text-primary-foreground/80 font-body">Projects Completed</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <div className="flex justify-center mb-4">
                <Calendar size={48} />
              </div>
              <div className="text-4xl md:text-5xl font-bold mb-2">24</div>
              <div className="text-primary-foreground/80 font-body">Years Experience</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <div className="flex justify-center mb-4">
                <Users size={48} />
              </div>
              <div className="text-4xl md:text-5xl font-bold mb-2">8</div>
              <div className="text-primary-foreground/80 font-body">Team Members</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-center"
            >
              <div className="flex justify-center mb-4">
                <Award size={48} />
              </div>
              <div className="text-4xl md:text-5xl font-bold mb-2">95%</div>
              <div className="text-primary-foreground/80 font-body">Client Satisfaction</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Our Services
            </h2>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 bg-muted rounded-lg border-2 border-border hover:border-primary transition-all duration-300 group"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <CheckCircle2 size={32} className="text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">
                Sustainable Architecture
              </h3>
              <p className="text-foreground/70 mb-6">
                Expert sustainable architecture solutions delivered with expertise, innovation, and attention to detail that defines our work.
              </p>
              <Link
                href="/services"
                className="text-primary font-semibold flex items-center gap-2 hover:gap-3 transition-all"
              >
                Learn More
                <ArrowRight size={20} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 bg-muted rounded-lg border-2 border-border hover:border-primary transition-all duration-300 group"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <CheckCircle2 size={32} className="text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">
                Healthcare Architecture
              </h3>
              <p className="text-foreground/70 mb-6">
                Professional healthcare architecture services combining functionality with healing environments for optimal patient care.
              </p>
              <Link
                href="/services"
                className="text-primary font-semibold flex items-center gap-2 hover:gap-3 transition-all"
              >
                Learn More
                <ArrowRight size={20} />
              </Link>
            </motion.div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-block px-8 py-4 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-md transition-all duration-300 font-semibold"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-secondary via-primary to-accent text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-primary-foreground/90">
              Let's collaborate to bring your architectural vision to life. Contact us today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 py-4 bg-background text-foreground rounded-md hover:bg-background/90 transition-all duration-300 font-semibold shadow-lg"
              >
                Schedule Consultation
              </Link>
              <a
                href="tel:+911198218282"
                className="px-8 py-4 border-2 border-background text-background hover:bg-background/10 rounded-md transition-all duration-300 font-semibold"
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
