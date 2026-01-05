"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BackgroundPaths } from "@/components/ui/background-paths";

export default function Contact() {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Location",
      details: ["Paschim Vihar", "Delhi NCR, India"],
    },
    {
      icon: Phone,
      title: "Phone",
      details: ["+91-11-91708154"],
      link: "tel:+911191708154",
    },
    {
      icon: Mail,
      title: "Email",
      details: ["vikramkhannaarc@yahoo.com"],
      link: "mailto:vikramkhannaarc@yahoo.com",
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Monday - Saturday", "9:00 AM - 6:00 PM"],
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <BackgroundPaths>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-4 py-32 text-center"
        >
          <h1 className="font-heading text-5xl md:text-7xl font-bold text-cordovan-600 mb-6">
            Get In Touch
          </h1>
          <p className="font-body text-xl md:text-2xl text-burgundy-800 max-w-3xl mx-auto">
            Let's discuss how we can bring your architectural vision to life
          </p>
        </motion.div>
      </BackgroundPaths>

      {/* Contact Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-heading text-3xl font-bold text-cordovan-600 mb-6">
                Send Us a Message
              </h2>
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block font-body font-medium text-burgundy-800 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 rounded-lg border-2 border-cordovan-200 focus:border-cordovan-600 focus:outline-none transition-colors font-body"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block font-body font-medium text-burgundy-800 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 rounded-lg border-2 border-cordovan-200 focus:border-cordovan-600 focus:outline-none transition-colors font-body"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block font-body font-medium text-burgundy-800 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 rounded-lg border-2 border-cordovan-200 focus:border-cordovan-600 focus:outline-none transition-colors font-body"
                    placeholder="+91 XXX XXX XXXX"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block font-body font-medium text-burgundy-800 mb-2">
                    Service Interested In
                  </label>
                  <select
                    id="service"
                    name="service"
                    className="w-full px-4 py-3 rounded-lg border-2 border-cordovan-200 focus:border-cordovan-600 focus:outline-none transition-colors font-body"
                  >
                    <option value="">Select a service</option>
                    <option value="educational">Educational Spaces</option>
                    <option value="healthcare">Healthcare Architecture</option>
                    <option value="residential">Residential Design</option>
                    <option value="commercial">Commercial Projects</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block font-body font-medium text-burgundy-800 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    className="w-full px-4 py-3 rounded-lg border-2 border-cordovan-200 focus:border-cordovan-600 focus:outline-none transition-colors font-body resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Send Message
                </Button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div>
                <h2 className="font-heading text-3xl font-bold text-cordovan-600 mb-6">
                  Contact Information
                </h2>
                <p className="font-body text-lg text-burgundy-800 mb-8">
                  Reach out to us through any of the following channels. We're here to help bring your architectural dreams to life.
                </p>
              </div>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-start gap-4 p-6 bg-gradient-to-br from-burgundy-50 to-white rounded-xl border border-cordovan-100"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-cordovan-600 to-burgundy-700 rounded-lg flex items-center justify-center flex-shrink-0">
                      <info.icon className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-bold text-cordovan-600 mb-2">
                        {info.title}
                      </h3>
                      {info.link ? (
                        <a
                          href={info.link}
                          className="font-body text-burgundy-700 hover:text-cordovan-600 transition-colors"
                        >
                          {info.details.map((detail, idx) => (
                            <div key={idx}>{detail}</div>
                          ))}
                        </a>
                      ) : (
                        <div className="font-body text-burgundy-700">
                          {info.details.map((detail, idx) => (
                            <div key={idx}>{detail}</div>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Map Placeholder */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="h-64 bg-gradient-to-br from-cordovan-200 to-burgundy-200 rounded-xl overflow-hidden border border-cordovan-100"
              >
                <div className="w-full h-full flex items-center justify-center">
                  <MapPin className="text-cordovan-600" size={48} />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-cordovan-600 via-burgundy-800 to-wine-900 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="font-body text-xl text-burgundy-100 mb-8">
              Schedule a free consultation with our team to discuss your architectural needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary">
                <a href="tel:+911191708154">Call Us Now</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-cordovan-600">
                <a href="mailto:vikramkhannaarc@yahoo.com">Email Us</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
