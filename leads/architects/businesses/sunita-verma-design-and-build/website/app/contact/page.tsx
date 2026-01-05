"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We will get back to you soon.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-jasper-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-arvo text-gray-900 mb-6">
              Get In{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-jasper-700 to-jasper-500">
                Touch
              </span>
            </h1>
            <p className="text-xl text-gray-700 font-lato leading-relaxed">
              Let's discuss your project and bring your architectural vision to life
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold font-arvo text-gray-900 mb-6">
                Contact Information
              </h2>
              <p className="text-lg text-gray-700 font-lato mb-8 leading-relaxed">
                We're here to answer your questions and discuss your project requirements. Reach out to us through any of the following channels.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-jasper-100 rounded-lg flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-jasper-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold font-arvo text-gray-900 mb-1">
                      Our Location
                    </h3>
                    <p className="text-gray-600 font-lato">
                      Vasant Kunj, Delhi NCR
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-jasper-100 rounded-lg flex items-center justify-center">
                    <Phone className="h-6 w-6 text-jasper-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold font-arvo text-gray-900 mb-1">
                      Phone Number
                    </h3>
                    <a
                      href="tel:+911172504667"
                      className="text-gray-600 font-lato hover:text-jasper-600 transition-colors"
                    >
                      +91-11-72504667
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-jasper-100 rounded-lg flex items-center justify-center">
                    <Mail className="h-6 w-6 text-jasper-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold font-arvo text-gray-900 mb-1">
                      Email Address
                    </h3>
                    <a
                      href="mailto:contact@sunitavermadesi@yahoo.com"
                      className="text-gray-600 font-lato hover:text-jasper-600 transition-colors break-all"
                    >
                      contact@sunitavermadesi@yahoo.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-jasper-100 rounded-lg flex items-center justify-center">
                    <Clock className="h-6 w-6 text-jasper-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold font-arvo text-gray-900 mb-1">
                      Business Hours
                    </h3>
                    <p className="text-gray-600 font-lato">
                      Monday - Saturday: 9:00 AM - 6:00 PM
                    </p>
                    <p className="text-gray-600 font-lato">Sunday: By Appointment</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-6 bg-jasper-50 rounded-xl">
                <h3 className="text-xl font-bold font-arvo text-gray-900 mb-3">
                  Why Choose Us?
                </h3>
                <ul className="space-y-2 text-gray-700 font-lato">
                  <li>✓ 13 years of proven excellence</li>
                  <li>✓ 66+ successful projects</li>
                  <li>✓ Human-centric design approach</li>
                  <li>✓ Expert team of 11 professionals</li>
                  <li>✓ 95% client satisfaction rate</li>
                </ul>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-gray-50 p-8 rounded-2xl shadow-lg"
            >
              <h2 className="text-3xl font-bold font-arvo text-gray-900 mb-6">
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold font-lato text-gray-700 mb-2"
                  >
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-jasper-600 focus:ring-2 focus:ring-jasper-200 outline-none transition-all font-lato"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold font-lato text-gray-700 mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-jasper-600 focus:ring-2 focus:ring-jasper-200 outline-none transition-all font-lato"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold font-lato text-gray-700 mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-jasper-600 focus:ring-2 focus:ring-jasper-200 outline-none transition-all font-lato"
                    placeholder="+91-XXX-XXXXXXX"
                  />
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="block text-sm font-semibold font-lato text-gray-700 mb-2"
                  >
                    Service Interested In *
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-jasper-600 focus:ring-2 focus:ring-jasper-200 outline-none transition-all font-lato"
                  >
                    <option value="">Select a service</option>
                    <option value="educational">Educational Spaces</option>
                    <option value="landscape">Landscape Architecture</option>
                    <option value="hospitality">Hospitality Design</option>
                    <option value="urban">Urban Planning</option>
                    <option value="consultation">General Consultation</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold font-lato text-gray-700 mb-2"
                  >
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-jasper-600 focus:ring-2 focus:ring-jasper-200 outline-none transition-all font-lato resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-jasper-600 text-white px-8 py-4 rounded-lg hover:bg-jasper-700 transition-all font-lato font-semibold text-lg shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  Send Message <Send className="h-5 w-5" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-6xl mx-auto"
          >
            <h2 className="text-4xl font-bold font-arvo text-gray-900 mb-8 text-center">
              Find Us
            </h2>
            <div className="bg-gray-300 rounded-2xl overflow-hidden shadow-lg h-96 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-16 w-16 text-jasper-600 mx-auto mb-4" />
                <p className="text-gray-700 font-lato text-lg">
                  Vasant Kunj, Delhi NCR
                </p>
                <p className="text-gray-600 font-lato mt-2">
                  Interactive map would be displayed here
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-arvo text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                q: "What is your typical project timeline?",
                a: "Project timelines vary based on scope and complexity, typically ranging from 3-12 months from initial consultation to completion.",
              },
              {
                q: "Do you provide 3D visualizations?",
                a: "Yes, we provide comprehensive 3D visualizations and renderings for all our projects to help you visualize the final outcome.",
              },
              {
                q: "What areas do you serve?",
                a: "We primarily serve Delhi NCR including Vasant Kunj, Gurgaon, Noida, and surrounding areas.",
              },
              {
                q: "How do you charge for your services?",
                a: "Our pricing is project-specific based on scope, complexity, and requirements. Contact us for a detailed quote.",
              },
            ].map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-gray-50 p-6 rounded-xl"
              >
                <h3 className="text-xl font-bold font-arvo text-gray-900 mb-2">
                  {faq.q}
                </h3>
                <p className="text-gray-700 font-lato">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
