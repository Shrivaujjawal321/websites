"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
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
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-indigo-950 via-indigo-900 to-indigo-800 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              Contact Us
            </h1>
            <p className="text-xl md:text-2xl text-indigo-200">
              We'd love to hear about your project. Get in touch with us today.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-indigo-950 mb-8">
                Get in Touch
              </h2>
              <p className="text-lg text-indigo-800 mb-8">
                Whether you're planning a new build, renovation, or simply want to discuss your ideas, we're here to help bring your vision to life.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <MapPin className="text-indigo" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-indigo-950 mb-1">
                      Address
                    </h3>
                    <p className="text-indigo-700">
                      Greater Kailash, Delhi NCR, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <Phone className="text-indigo" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-indigo-950 mb-1">
                      Phone
                    </h3>
                    <p className="text-indigo-700">+91-11-40841124</p>
                    <p className="text-indigo-700">+91-8746397798</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <Mail className="text-indigo" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-indigo-950 mb-1">
                      Email
                    </h3>
                    <p className="text-indigo-700 break-all">
                      contact@matrixassociate@rediffmail.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <Clock className="text-indigo" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-indigo-950 mb-1">
                      Hours
                    </h3>
                    <p className="text-indigo-700">Monday - Friday: 10AM - 6PM</p>
                    <p className="text-indigo-700">Saturday: 10AM - 2PM</p>
                    <p className="text-indigo-700">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-indigo-50 p-8 rounded-lg shadow-lg"
            >
              <h2 className="text-3xl font-bold text-indigo-950 mb-6">
                Send us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-indigo-950 mb-2"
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
                    className="w-full px-4 py-3 bg-white border border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo text-indigo-950"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-indigo-950 mb-2"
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
                    className="w-full px-4 py-3 bg-white border border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo text-indigo-950"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-indigo-950 mb-2"
                  >
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white border border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo text-indigo-950"
                    placeholder="+91-XXXXXXXXXX"
                  />
                </div>

                <div>
                  <label
                    htmlFor="projectType"
                    className="block text-sm font-semibold text-indigo-950 mb-2"
                  >
                    Project Type *
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white border border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo text-indigo-950"
                  >
                    <option value="">Select Project Type</option>
                    <option value="residential">Residential Design</option>
                    <option value="commercial">Commercial Project</option>
                    <option value="hospitality">Hospitality Design</option>
                    <option value="heritage">Heritage Conservation</option>
                    <option value="interior">Interior Architecture</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-indigo-950 mb-2"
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
                    className="w-full px-4 py-3 bg-white border border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo text-indigo-950 resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-indigo text-white rounded-lg hover:bg-indigo-700 transition-all duration-300 font-semibold flex items-center justify-center gap-2 group"
                >
                  Send Message
                  <Send className="group-hover:translate-x-1 transition-transform" size={20} />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-indigo-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-indigo-950 mb-4">
              Visit Our Office
            </h2>
            <p className="text-lg text-indigo-800 max-w-2xl mx-auto">
              Located in the heart of Greater Kailash, Delhi NCR
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto h-96 bg-indigo-200 rounded-lg overflow-hidden shadow-lg flex items-center justify-center"
          >
            <div className="text-center text-indigo-700">
              <MapPin size={48} className="mx-auto mb-4" />
              <p className="text-xl font-semibold">Greater Kailash, Delhi NCR</p>
              <p className="text-sm mt-2">Map integration placeholder</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-indigo-950 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Let's Start Building Together
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-indigo-200 mb-8 max-w-2xl mx-auto"
          >
            With 23 years of experience and 65+ completed projects, we're ready to bring your vision to life
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="tel:+911140841124"
              className="inline-block px-8 py-4 bg-white text-indigo-950 rounded-lg hover:bg-indigo-100 transition-all duration-300 text-lg font-semibold"
            >
              Call Now
            </a>
            <a
              href="mailto:contact@matrixassociate@rediffmail.com"
              className="inline-block px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-lg hover:bg-white/20 transition-all duration-300 border border-white/30 text-lg font-semibold"
            >
              Email Us
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
