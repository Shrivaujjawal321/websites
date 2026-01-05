"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-verdigris-50 via-white to-teal-50 overflow-hidden">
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

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-verdigris-900 mb-6">
              Get In Touch
            </h1>
            <p className="text-xl text-gray-700 leading-relaxed">
              Let's discuss how we can bring your architectural vision to life
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-verdigris-50 to-teal-50 p-8 rounded-2xl border-2 border-verdigris-200"
            >
              <h2 className="text-3xl font-heading font-bold text-verdigris-900 mb-6">
                Send Us a Message
              </h2>

              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 rounded-lg border-2 border-verdigris-200 focus:border-verdigris-500 focus:outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-lg border-2 border-verdigris-200 focus:border-verdigris-500 focus:outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full px-4 py-3 rounded-lg border-2 border-verdigris-200 focus:border-verdigris-500 focus:outline-none transition-colors"
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div>
                  <label htmlFor="project" className="block text-sm font-medium text-gray-700 mb-2">
                    Project Type
                  </label>
                  <select
                    id="project"
                    className="w-full px-4 py-3 rounded-lg border-2 border-verdigris-200 focus:border-verdigris-500 focus:outline-none transition-colors"
                  >
                    <option>Commercial Spaces</option>
                    <option>Urban Planning</option>
                    <option>Residential Design</option>
                    <option>Interior Design</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border-2 border-verdigris-200 focus:border-verdigris-500 focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Send Message
                  <Send className="ml-2 w-4 h-4" />
                </Button>
              </form>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-heading font-bold text-verdigris-900 mb-6">
                  Contact Information
                </h2>
                <p className="text-gray-700 leading-relaxed mb-8">
                  We're here to answer your questions and discuss your project. Reach out to us through any of the following channels.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 bg-gradient-to-br from-verdigris-50 to-teal-50 rounded-lg border border-verdigris-200">
                  <div className="w-12 h-12 bg-gradient-to-br from-verdigris-500 to-teal-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-verdigris-900 mb-1">
                      Our Office
                    </h3>
                    <p className="text-gray-700">
                      Gurugram DLF Phase 1<br />
                      Delhi NCR, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-gradient-to-br from-verdigris-50 to-teal-50 rounded-lg border border-verdigris-200">
                  <div className="w-12 h-12 bg-gradient-to-br from-verdigris-500 to-teal-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-verdigris-900 mb-1">
                      Phone
                    </h3>
                    <a href="tel:+911140272441" className="text-verdigris-600 hover:text-verdigris-800 transition-colors">
                      +91-11-40272441
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-gradient-to-br from-verdigris-50 to-teal-50 rounded-lg border border-verdigris-200">
                  <div className="w-12 h-12 bg-gradient-to-br from-verdigris-500 to-teal-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-verdigris-900 mb-1">
                      Email
                    </h3>
                    <a href="mailto:contact@vikrammalhotrai@rediffmail.com" className="text-verdigris-600 hover:text-verdigris-800 transition-colors break-all">
                      contact@vikrammalhotrai@rediffmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-gradient-to-br from-verdigris-50 to-teal-50 rounded-lg border border-verdigris-200">
                  <div className="w-12 h-12 bg-gradient-to-br from-verdigris-500 to-teal-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-verdigris-900 mb-1">
                      Business Hours
                    </h3>
                    <p className="text-gray-700">
                      Monday - Friday: 9:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 4:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section Placeholder */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-verdigris-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-6xl mx-auto"
          >
            <div className="bg-gradient-to-br from-verdigris-100 to-teal-100 h-96 rounded-2xl border-2 border-verdigris-300 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-verdigris-600 mx-auto mb-4" />
                <p className="text-xl font-heading font-semibold text-verdigris-900">
                  Visit Our Office
                </p>
                <p className="text-gray-700 mt-2">
                  Gurugram DLF Phase 1, Delhi NCR
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
