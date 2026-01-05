"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IconCloud } from "@/components/ui/icon-cloud";

const iconSlugs = [
  "typescript",
  "javascript",
  "react",
  "html5",
  "css3",
  "nodedotjs",
  "nextdotjs",
  "figma",
  "adobephotoshop",
  "adobeillustrator",
  "sketch",
  "blender",
  "autocad",
  "archicad",
];

export default function ContactPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-cormorant text-6xl md:text-7xl font-bold mb-6">
              Get in Touch
            </h1>
            <p className="text-xl text-primary-100 leading-relaxed">
              We'd love to hear about your project. Let's create something extraordinary together.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-cormorant text-4xl md:text-5xl font-bold mb-8 text-primary-600">
                Contact Information
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl">
                  <MapPin className="w-6 h-6 text-primary-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1 text-gray-800">Address</h3>
                    <p className="text-gray-600">
                      Karol Bagh<br />
                      Delhi NCR, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl">
                  <Phone className="w-6 h-6 text-primary-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1 text-gray-800">Phone</h3>
                    <p className="text-gray-600">
                      <a href="tel:+911189195152" className="hover:text-primary-600 transition-colors">
                        +91-11-89195152
                      </a>
                      <br />
                      <a href="tel:+919955349318" className="hover:text-primary-600 transition-colors">
                        +91-99553-49318
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl">
                  <Mail className="w-6 h-6 text-primary-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1 text-gray-800">Email</h3>
                    <p className="text-gray-600">
                      <a href="mailto:contact@rohitpateldesig@yahoo.com" className="hover:text-primary-600 transition-colors break-all">
                        contact@rohitpateldesig@yahoo.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl">
                  <Clock className="w-6 h-6 text-primary-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1 text-gray-800">Business Hours</h3>
                    <p className="text-gray-600">
                      Monday - Friday: 10:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 2:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-gradient-to-br from-primary-600 to-primary-800 p-8 rounded-2xl shadow-2xl">
                <h2 className="font-cormorant text-4xl font-bold mb-6 text-white">
                  Send Us a Message
                </h2>

                <form className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-white mb-2 font-medium">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
                      placeholder="John Doe"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-white mb-2 font-medium">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
                      placeholder="john@example.com"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-white mb-2 font-medium">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
                      placeholder="+91-XXXXXXXXXX"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="project-type" className="block text-white mb-2 font-medium">
                      Project Type
                    </label>
                    <select
                      id="project-type"
                      name="project-type"
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
                      required
                    >
                      <option value="" className="text-gray-800">Select Project Type</option>
                      <option value="educational" className="text-gray-800">Educational Spaces</option>
                      <option value="landscape" className="text-gray-800">Landscape Architecture</option>
                      <option value="heritage" className="text-gray-800">Heritage Conservation</option>
                      <option value="other" className="text-gray-800">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-white mb-2 font-medium">
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all resize-none"
                      placeholder="Tell us about your project..."
                      required
                    ></textarea>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-white text-primary-600 hover:bg-primary-50 text-lg py-6 font-semibold"
                    size="lg"
                  >
                    Send Message
                    <Send className="ml-2" size={20} />
                  </Button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Icon Cloud Section */}
      <section className="py-20 bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-cormorant text-5xl md:text-6xl font-bold mb-4 text-primary-600">
              Our Expertise
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We use cutting-edge tools and technologies to bring your vision to life
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <IconCloud iconSlugs={iconSlugs} />
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-cormorant text-5xl md:text-6xl font-bold mb-4 text-primary-600">
              Visit Our Office
            </h2>
            <p className="text-xl text-gray-600">
              Located in the heart of Karol Bagh, Delhi NCR
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-2xl overflow-hidden shadow-2xl h-96 bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center"
          >
            <p className="text-gray-600 text-lg">
              Google Maps Integration (Karol Bagh, Delhi NCR)
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
