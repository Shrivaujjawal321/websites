"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your message. We will get back to you soon!");
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      {/* Grain overlay */}
      <div className="grain-overlay" />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-oxblood-950 via-burgundy-900 to-oxblood-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-heading text-5xl md:text-7xl font-black text-white mb-6">
              Contact Us
            </h1>
            <p className="font-body text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
              Let's start a conversation about your architectural vision
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-heading text-4xl md:text-5xl font-black text-oxblood-900 mb-8">
                Get in Touch
              </h2>
              <p className="font-body text-lg text-gray-700 mb-12 leading-relaxed">
                Whether you have a question about our services, pricing, or anything
                else, our team is ready to answer all your questions.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-oxblood-900 flex items-center justify-center flex-shrink-0">
                    <MapPin size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-oxblood-900 mb-2">
                      Our Office
                    </h3>
                    <p className="font-body text-gray-600">
                      Greater Kailash, Delhi NCR
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-oxblood-900 flex items-center justify-center flex-shrink-0">
                    <Phone size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-oxblood-900 mb-2">
                      Phone
                    </h3>
                    <a
                      href="tel:+911148015252"
                      className="font-body text-gray-600 hover:text-oxblood-900 transition-colors"
                    >
                      +91-11-48015252
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-oxblood-900 flex items-center justify-center flex-shrink-0">
                    <Mail size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-oxblood-900 mb-2">
                      Email
                    </h3>
                    <a
                      href="mailto:contact@vasantkunjplann@hotmail.com"
                      className="font-body text-gray-600 hover:text-oxblood-900 transition-colors break-all"
                    >
                      contact@vasantkunjplann@hotmail.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-8 bg-gradient-to-br from-burgundy-50 to-oxblood-50 border-l-4 border-oxblood-900">
                <h3 className="font-heading text-xl font-bold text-oxblood-900 mb-2">
                  Office Hours
                </h3>
                <p className="font-body text-gray-700">
                  Monday - Friday: 9:00 AM - 6:00 PM
                  <br />
                  Saturday: 10:00 AM - 4:00 PM
                  <br />
                  Sunday: Closed
                </p>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block font-body font-bold text-gray-900 mb-2 uppercase tracking-wider text-sm"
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
                    className="w-full px-4 py-3 border-2 border-gray-300 focus:border-oxblood-900 focus:outline-none transition-colors font-body"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block font-body font-bold text-gray-900 mb-2 uppercase tracking-wider text-sm"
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
                    className="w-full px-4 py-3 border-2 border-gray-300 focus:border-oxblood-900 focus:outline-none transition-colors font-body"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block font-body font-bold text-gray-900 mb-2 uppercase tracking-wider text-sm"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 focus:border-oxblood-900 focus:outline-none transition-colors font-body"
                  />
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block font-body font-bold text-gray-900 mb-2 uppercase tracking-wider text-sm"
                  >
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 focus:border-oxblood-900 focus:outline-none transition-colors font-body"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-body font-bold text-gray-900 mb-2 uppercase tracking-wider text-sm"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 focus:border-oxblood-900 focus:outline-none transition-colors font-body resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-oxblood-900 text-white font-body font-bold uppercase tracking-wider hover:bg-oxblood-800 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Send Message
                  <Send size={20} />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-24 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-black text-oxblood-900 mb-4">
              Visit Our Office
            </h2>
            <p className="font-body text-lg text-gray-600">
              We're located in the heart of Greater Kailash, Delhi NCR
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="h-96 bg-gradient-to-br from-burgundy-200 to-oxblood-300 border-8 border-oxblood-900 flex items-center justify-center"
          >
            <div className="text-center text-oxblood-900 font-heading text-2xl font-bold">
              [Map Placeholder]
              <br />
              <span className="text-lg font-body">Greater Kailash, Delhi NCR</span>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
