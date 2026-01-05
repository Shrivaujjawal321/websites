"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";

export default function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-serif font-bold text-slate-50 mb-6"
          >
            Get in <span className="text-yellow-500">Touch</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto"
          >
            We'd love to hear about your project. Let's create something amazing together.
          </motion.p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="relative py-24 overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.1}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12 fill-yellow-500/10 stroke-yellow-500/10"
          )}
        />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-4xl font-serif font-bold text-slate-50 mb-6">
                  Contact <span className="text-yellow-500">Information</span>
                </h2>
                <p className="text-lg text-slate-400 leading-relaxed">
                  Reach out to us for consultations, project inquiries, or just to say hello. Our team is here to help bring your architectural vision to life.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4 p-6 bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-lg">
                  <MapPin size={24} className="text-yellow-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-slate-50 mb-2">Address</h3>
                    <p className="text-slate-300">Civil Lines, Delhi NCR, India</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-lg">
                  <Phone size={24} className="text-yellow-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-slate-50 mb-2">Phone</h3>
                    <p className="text-slate-300">+91-11-85876935</p>
                    <p className="text-slate-300">+91-9885846679</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-lg">
                  <Mail size={24} className="text-yellow-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-slate-50 mb-2">Email</h3>
                    <p className="text-slate-300 break-all">contact@arunchopraarchi@rediffmail.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-lg">
                  <Clock size={24} className="text-yellow-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-slate-50 mb-2">Office Hours</h3>
                    <p className="text-slate-300">Monday - Friday: 10:00 AM - 6:00 PM</p>
                    <p className="text-slate-300">Saturday: 10:00 AM - 2:00 PM</p>
                    <p className="text-slate-300">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="p-8 bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-lg"
            >
              <h2 className="text-3xl font-serif font-bold text-slate-50 mb-6">
                Send us a <span className="text-yellow-500">Message</span>
              </h2>

              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 bg-slate-950/50 border border-slate-700 rounded-md text-slate-50 placeholder-slate-500 focus:outline-none focus:border-yellow-600 transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 bg-slate-950/50 border border-slate-700 rounded-md text-slate-50 placeholder-slate-500 focus:outline-none focus:border-yellow-600 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-300 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="w-full px-4 py-3 bg-slate-950/50 border border-slate-700 rounded-md text-slate-50 placeholder-slate-500 focus:outline-none focus:border-yellow-600 transition-colors"
                    placeholder="+91 1234567890"
                  />
                </div>

                <div>
                  <label htmlFor="project-type" className="block text-sm font-medium text-slate-300 mb-2">
                    Project Type
                  </label>
                  <select
                    id="project-type"
                    name="project-type"
                    required
                    className="w-full px-4 py-3 bg-slate-950/50 border border-slate-700 rounded-md text-slate-50 focus:outline-none focus:border-yellow-600 transition-colors"
                  >
                    <option value="">Select Project Type</option>
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="heritage">Heritage Conservation</option>
                    <option value="educational">Educational</option>
                    <option value="healthcare">Healthcare</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="w-full px-4 py-3 bg-slate-950/50 border border-slate-700 rounded-md text-slate-50 placeholder-slate-500 focus:outline-none focus:border-yellow-600 transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-yellow-600 text-slate-950 font-semibold rounded-md hover:bg-yellow-500 transition-all duration-300"
                >
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section - Placeholder */}
      <section className="relative h-96 bg-slate-900/30">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin size={48} className="text-yellow-500 mx-auto mb-4" />
            <p className="text-slate-400">Civil Lines, Delhi NCR, India</p>
          </div>
        </div>
      </section>
    </>
  );
}
