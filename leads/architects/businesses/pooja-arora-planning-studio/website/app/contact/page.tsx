"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    details: ["Chanakyapuri", "Delhi NCR, India"],
  },
  {
    icon: Phone,
    title: "Call Us",
    details: ["+91-11-72156383", "+91-8775642185"],
  },
  {
    icon: Mail,
    title: "Email Us",
    details: ["contact@poojaaroraplann@rediffmail.com"],
  },
  {
    icon: Clock,
    title: "Working Hours",
    details: ["Mon-Fri: 10AM - 6PM", "Sat: 10AM - 2PM"],
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));

    alert("Thank you for your message! We'll get back to you soon.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      projectType: "",
      message: "",
    });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-carmine-50 via-white to-carmine-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-carmine-900 mb-6">
              Get In Touch
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 font-sans max-w-3xl mx-auto">
              We'd love to hear about your project. Let's start a conversation
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-carmine-50 to-white p-6 rounded-2xl border border-carmine-100 hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="w-12 h-12 bg-carmine-800 rounded-full flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-serif font-bold text-carmine-900 mb-2">
                    {info.title}
                  </h3>
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-gray-700 font-sans text-sm">
                      {detail}
                    </p>
                  ))}
                </motion.div>
              );
            })}
          </div>

          {/* Contact Form */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-carmine-900 mb-6">
                Send Us a Message
              </h2>
              <p className="text-gray-700 font-sans mb-8">
                Fill out the form below and we'll get back to you within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-sans font-medium text-gray-700 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-carmine-500 focus:border-transparent transition-all font-sans"
                    placeholder="John Doe"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-sans font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-carmine-500 focus:border-transparent transition-all font-sans"
                    placeholder="john@example.com"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-sans font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-carmine-500 focus:border-transparent transition-all font-sans"
                    placeholder="+91 98765 43210"
                  />
                </div>

                {/* Project Type */}
                <div>
                  <label htmlFor="projectType" className="block text-sm font-sans font-medium text-gray-700 mb-2">
                    Project Type *
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-carmine-500 focus:border-transparent transition-all font-sans"
                  >
                    <option value="">Select Project Type</option>
                    <option value="heritage">Heritage Conservation</option>
                    <option value="hospitality">Hospitality Design</option>
                    <option value="healthcare">Healthcare Architecture</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-sans font-medium text-gray-700 mb-2">
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-carmine-500 focus:border-transparent transition-all font-sans resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-carmine-800 text-white px-8 py-4 rounded-full hover:bg-carmine-900 transition-all duration-300 font-sans font-semibold shadow-xl flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <>
                      Send Message
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            </motion.div>

            {/* Map/Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:sticky lg:top-24"
            >
              <div className="bg-gradient-to-br from-carmine-900 via-carmine-800 to-carmine-900 rounded-2xl overflow-hidden shadow-2xl">
                <div className="p-8 text-white">
                  <h3 className="text-2xl font-serif font-bold mb-6">
                    Why Choose Us?
                  </h3>
                  <ul className="space-y-4 font-sans">
                    <li className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-carmine-300 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-carmine-900 text-sm font-bold">✓</span>
                      </div>
                      <span>25 years of architectural excellence and innovation</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-carmine-300 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-carmine-900 text-sm font-bold">✓</span>
                      </div>
                      <span>Award-winning designs recognized nationally</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-carmine-300 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-carmine-900 text-sm font-bold">✓</span>
                      </div>
                      <span>Expert team of 11 dedicated professionals</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-carmine-300 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-carmine-900 text-sm font-bold">✓</span>
                      </div>
                      <span>95% client satisfaction rate</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-carmine-300 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-carmine-900 text-sm font-bold">✓</span>
                      </div>
                      <span>Comprehensive project management from concept to completion</span>
                    </li>
                  </ul>
                </div>
                <div className="aspect-video">
                  <img
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop"
                    alt="Our Office"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Quick Contact */}
              <div className="mt-8 p-6 bg-gradient-to-br from-carmine-50 to-white rounded-2xl border border-carmine-100">
                <h4 className="text-lg font-serif font-bold text-carmine-900 mb-4">
                  Prefer to Talk?
                </h4>
                <p className="text-gray-700 font-sans mb-4">
                  Give us a call for immediate assistance
                </p>
                <a
                  href="tel:+911172156383"
                  className="block w-full bg-carmine-800 text-white px-6 py-3 rounded-full hover:bg-carmine-900 transition-all duration-300 font-sans font-semibold text-center"
                >
                  Call +91-11-72156383
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section (Optional) */}
      <section className="py-20 bg-gradient-to-br from-carmine-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-carmine-900 mb-4">
              Visit Our Studio
            </h2>
            <p className="text-xl text-gray-600 font-sans max-w-2xl mx-auto">
              Located in the heart of Chanakyapuri, Delhi NCR
            </p>
          </motion.div>

          <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14010.846715819986!2d77.17!3d28.59!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1d9c5f5f5f5f%3A0x5f5f5f5f5f5f5f5f!2sChanakyapuri%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
