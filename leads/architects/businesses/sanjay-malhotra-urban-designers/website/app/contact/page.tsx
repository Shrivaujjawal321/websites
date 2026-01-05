"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Clock, Linkedin, Twitter, Facebook } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We'll get back to you soon.");
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-palatinate to-palatinate-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-philosopher font-bold mb-6">
              Get In Touch
            </h1>
            <p className="text-xl text-palatinate-100 font-exo">
              Let's discuss how we can transform your urban design vision into reality
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-philosopher font-bold text-palatinate mb-6">
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-gray-700 font-exo font-medium mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-palatinate focus:border-transparent font-exo"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-gray-700 font-exo font-medium mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-palatinate focus:border-transparent font-exo"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-gray-700 font-exo font-medium mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-palatinate focus:border-transparent font-exo"
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-gray-700 font-exo font-medium mb-2">
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-palatinate focus:border-transparent font-exo"
                  >
                    <option value="">Select a subject</option>
                    <option value="urban-planning">Urban Planning</option>
                    <option value="architectural-design">Architectural Design</option>
                    <option value="landscape-design">Landscape Design</option>
                    <option value="residential">Residential Projects</option>
                    <option value="commercial">Commercial Development</option>
                    <option value="consultation">Consultation Services</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-gray-700 font-exo font-medium mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-palatinate focus:border-transparent font-exo resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-palatinate hover:bg-palatinate-dark text-white px-8 py-4 rounded-lg font-exo font-semibold transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  Send Message
                  <Send size={20} />
                </button>
              </form>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-philosopher font-bold text-palatinate mb-6">
                  Contact Information
                </h2>
                <p className="text-gray-600 font-exo mb-8">
                  Have questions? We're here to help. Reach out to us through any of
                  the following channels.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-palatinate-50 to-white rounded-lg border border-palatinate-100">
                  <MapPin className="text-palatinate flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-philosopher font-bold text-palatinate mb-2">
                      Office Address
                    </h3>
                    <p className="text-gray-600 font-exo">
                      123 Design Street<br />
                      Urban Center, City 110001<br />
                      India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-palatinate-50 to-white rounded-lg border border-palatinate-100">
                  <Phone className="text-palatinate flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-philosopher font-bold text-palatinate mb-2">
                      Phone
                    </h3>
                    <p className="text-gray-600 font-exo">
                      <a href="tel:+919876543210" className="hover:text-palatinate transition-colors">
                        +91 98765 43210
                      </a>
                    </p>
                    <p className="text-gray-600 font-exo">
                      <a href="tel:+919876543211" className="hover:text-palatinate transition-colors">
                        +91 98765 43211
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-palatinate-50 to-white rounded-lg border border-palatinate-100">
                  <Mail className="text-palatinate flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-philosopher font-bold text-palatinate mb-2">
                      Email
                    </h3>
                    <p className="text-gray-600 font-exo">
                      <a href="mailto:info@sanjaymalhotra.com" className="hover:text-palatinate transition-colors">
                        info@sanjaymalhotra.com
                      </a>
                    </p>
                    <p className="text-gray-600 font-exo">
                      <a href="mailto:projects@sanjaymalhotra.com" className="hover:text-palatinate transition-colors">
                        projects@sanjaymalhotra.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-palatinate-50 to-white rounded-lg border border-palatinate-100">
                  <Clock className="text-palatinate flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-philosopher font-bold text-palatinate mb-2">
                      Business Hours
                    </h3>
                    <p className="text-gray-600 font-exo">
                      Monday - Friday: 9:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 4:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="pt-6">
                <h3 className="font-philosopher font-bold text-palatinate mb-4">
                  Connect With Us
                </h3>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="w-12 h-12 bg-palatinate hover:bg-palatinate-dark text-white rounded-full flex items-center justify-center transition-colors duration-200"
                  >
                    <Linkedin size={20} />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 bg-palatinate hover:bg-palatinate-dark text-white rounded-full flex items-center justify-center transition-colors duration-200"
                  >
                    <Twitter size={20} />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 bg-palatinate hover:bg-palatinate-dark text-white rounded-full flex items-center justify-center transition-colors duration-200"
                  >
                    <Facebook size={20} />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-gradient-to-br from-palatinate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-philosopher font-bold text-palatinate mb-4">
              Visit Our Office
            </h2>
            <p className="text-gray-600 font-exo text-lg">
              We'd love to meet you in person to discuss your project
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-palatinate-100 to-palatinate-50 rounded-lg overflow-hidden h-96 flex items-center justify-center border border-palatinate-200"
          >
            <div className="text-center p-8">
              <MapPin className="text-palatinate mx-auto mb-4" size={48} />
              <p className="text-gray-600 font-exo">
                Map integration placeholder<br />
                123 Design Street, Urban Center, City 110001
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-philosopher font-bold text-palatinate mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                question: "How do I get started with a project?",
                answer: "Simply fill out the contact form above or give us a call. We'll schedule a free initial consultation to discuss your vision, requirements, and project goals.",
              },
              {
                question: "What is the typical project timeline?",
                answer: "Project timelines vary depending on scope and complexity. A typical residential project takes 6-12 months from initial consultation to completion, while larger commercial or urban planning projects may take 12-24 months.",
              },
              {
                question: "Do you work on projects outside your local area?",
                answer: "Yes, we work on projects across India and internationally. We have successfully completed projects in over 15 cities.",
              },
              {
                question: "What are your fees?",
                answer: "Our fees are project-specific and depend on scope, complexity, and deliverables. We provide detailed proposals with transparent pricing during the consultation phase.",
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-palatinate-50 to-white p-6 rounded-lg border border-palatinate-100"
              >
                <h3 className="text-xl font-philosopher font-bold text-palatinate mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-600 font-exo">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
