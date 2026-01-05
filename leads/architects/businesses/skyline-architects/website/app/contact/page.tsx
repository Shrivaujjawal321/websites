"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We will get back to you soon.");
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Address",
      details: ["South Extension", "Delhi NCR, India"],
    },
    {
      icon: Phone,
      title: "Phone",
      details: ["+91-11-37491087", "+91-8890770762"],
    },
    {
      icon: Mail,
      title: "Email",
      details: ["contact@skylinearchitec@outlook.com"],
    },
    {
      icon: Clock,
      title: "Hours",
      details: ["Mon-Fri: 10AM - 6PM", "Sat: 10AM - 2PM"],
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-charcoal-50 via-white to-charcoal-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl sm:text-6xl font-typewriter font-bold text-charcoal-900 mb-6">
              Contact Us
            </h1>
            <p className="text-xl text-charcoal-600">
              We'd love to hear about your project. Get in touch with us today.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information & Form Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-typewriter font-bold text-charcoal-900 mb-8">
                Get in Touch
              </h2>

              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-start gap-4 p-6 bg-charcoal-50 rounded-xl hover:bg-charcoal-100 transition-colors"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-charcoal-800 text-white flex items-center justify-center">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-typewriter font-semibold text-charcoal-900 mb-2">
                        {item.title}
                      </h3>
                      {item.details.map((detail, idx) => (
                        <p key={idx} className="text-charcoal-600">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Additional Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-8 p-6 bg-charcoal-900 text-white rounded-xl"
              >
                <h3 className="text-xl font-typewriter font-bold mb-3">
                  Why Choose Skyline Architects?
                </h3>
                <ul className="space-y-2 text-charcoal-100">
                  <li>✓ 14 years of architectural excellence</li>
                  <li>✓ 123+ successfully completed projects</li>
                  <li>✓ Expert team of 13 professionals</li>
                  <li>✓ Comprehensive design solutions</li>
                  <li>✓ Client-focused approach</li>
                </ul>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-charcoal-50 p-8 rounded-2xl shadow-lg">
                <h2 className="text-3xl font-typewriter font-bold text-charcoal-900 mb-6">
                  Send us a Message
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold text-charcoal-700 mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-charcoal-300 focus:border-charcoal-600 focus:ring-2 focus:ring-charcoal-200 outline-none transition-all bg-white"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-charcoal-700 mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-charcoal-300 focus:border-charcoal-600 focus:ring-2 focus:ring-charcoal-200 outline-none transition-all bg-white"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold text-charcoal-700 mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-charcoal-300 focus:border-charcoal-600 focus:ring-2 focus:ring-charcoal-200 outline-none transition-all bg-white"
                      placeholder="+91-XXXXXXXXXX"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="projectType"
                      className="block text-sm font-semibold text-charcoal-700 mb-2"
                    >
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      required
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-charcoal-300 focus:border-charcoal-600 focus:ring-2 focus:ring-charcoal-200 outline-none transition-all bg-white"
                    >
                      <option value="">Select Project Type</option>
                      <option value="commercial">Commercial Spaces</option>
                      <option value="hospitality">Hospitality Design</option>
                      <option value="educational">Educational Spaces</option>
                      <option value="residential">Residential</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-charcoal-700 mb-2"
                    >
                      Your Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-charcoal-300 focus:border-charcoal-600 focus:ring-2 focus:ring-charcoal-200 outline-none transition-all resize-none bg-white"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-charcoal-800 hover:bg-charcoal-700 text-white py-6 text-lg font-semibold group"
                  >
                    Send Message
                    <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section - Placeholder */}
      <section className="h-96 bg-charcoal-100">
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-center">
            <MapPin className="h-16 w-16 text-charcoal-400 mx-auto mb-4" />
            <p className="text-xl font-typewriter font-semibold text-charcoal-700">
              South Extension, Delhi NCR
            </p>
            <p className="text-charcoal-600 mt-2">Map integration available upon request</p>
          </div>
        </div>
      </section>
    </div>
  );
}
