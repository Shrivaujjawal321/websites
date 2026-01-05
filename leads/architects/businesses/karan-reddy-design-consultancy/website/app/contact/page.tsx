"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useState } from "react";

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
    // Handle form submission
    console.log("Form submitted:", formData);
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
    <div>
      {/* Hero Section */}
      <section className="py-20 bg-ash-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-dark mb-6">
              Contact Us
            </h1>
            <p className="text-pewter text-lg md:text-xl max-w-3xl mx-auto">
              We'd love to hear about your project. Get in touch with us today and let's create
              something extraordinary together.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-dark mb-8">Get in Touch</h2>

              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-ash-100 p-3 rounded-lg mr-4">
                    <MapPin size={24} className="text-ash" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-dark mb-1">Address</h3>
                    <p className="text-pewter">
                      Punjabi Bagh
                      <br />
                      Delhi NCR, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-ash-100 p-3 rounded-lg mr-4">
                    <Phone size={24} className="text-ash" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-dark mb-1">Phone</h3>
                    <p className="text-pewter">+91-11-31129173</p>
                    <p className="text-pewter">+91-9828359556</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-ash-100 p-3 rounded-lg mr-4">
                    <Mail size={24} className="text-ash" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-dark mb-1">Email</h3>
                    <p className="text-pewter">contact@karanreddydesig@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-ash-100 p-3 rounded-lg mr-4">
                    <Clock size={24} className="text-ash" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-dark mb-1">Hours</h3>
                    <p className="text-pewter">Monday - Friday: 10AM - 6PM</p>
                    <p className="text-pewter">Saturday: 10AM - 2PM</p>
                    <p className="text-pewter">Sunday: Closed</p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <h3 className="text-2xl font-bold text-dark mb-4">Why Choose Us?</h3>
                <ul className="space-y-3">
                  {[
                    "16 years of architectural excellence",
                    "119+ successfully completed projects",
                    "Expert team of 4 professionals",
                    "Specialization in multiple domains",
                    "Client satisfaction guaranteed",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-ash mr-3 mt-1">✓</span>
                      <span className="text-pewter">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-ash-50 p-8 rounded-lg shadow-lg">
                <h2 className="text-3xl font-bold text-dark mb-6">Send Us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-dark font-semibold mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-ash-300 focus:border-ash focus:ring-2 focus:ring-ash/20 outline-none transition-all"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-dark font-semibold mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-ash-300 focus:border-ash focus:ring-2 focus:ring-ash/20 outline-none transition-all"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-dark font-semibold mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-ash-300 focus:border-ash focus:ring-2 focus:ring-ash/20 outline-none transition-all"
                      placeholder="+91 98283 59556"
                    />
                  </div>

                  <div>
                    <label htmlFor="projectType" className="block text-dark font-semibold mb-2">
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-ash-300 focus:border-ash focus:ring-2 focus:ring-ash/20 outline-none transition-all"
                    >
                      <option value="">Select Project Type</option>
                      <option value="healthcare">Healthcare Architecture</option>
                      <option value="urban">Urban Planning</option>
                      <option value="landscape">Landscape Architecture</option>
                      <option value="interior">Interior Architecture</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-dark font-semibold mb-2">
                      Your Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg border border-ash-300 focus:border-ash focus:ring-2 focus:ring-ash/20 outline-none transition-all resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-ash text-white rounded-lg hover:bg-pewter transition-colors font-semibold shadow-lg hover:shadow-xl"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-ash-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-dark mb-4">Visit Our Office</h2>
            <p className="text-pewter text-lg max-w-2xl mx-auto">
              Located in the heart of Punjabi Bagh, Delhi NCR. We welcome you to visit our studio
              and discuss your project in person.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-ash-200 to-ash-400 h-96 rounded-lg shadow-xl flex items-center justify-center"
          >
            <p className="text-white text-lg">Map Placeholder - Punjabi Bagh, Delhi NCR</p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Space?</h2>
            <p className="text-ash-200 text-lg mb-8 max-w-2xl mx-auto">
              Schedule a free consultation with our team and discover how we can bring your
              architectural vision to life.
            </p>
            <a
              href="tel:+911131129173"
              className="inline-block px-8 py-4 bg-ash hover:bg-ash-400 transition duration-200 rounded-lg text-white font-semibold"
            >
              Call Now: +91-11-31129173
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
