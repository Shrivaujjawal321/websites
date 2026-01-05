"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        projectType: "",
        message: "",
      });

      // Reset submitted state after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-rifle-dark via-rifle to-rifle-light text-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="mb-6">Contact Us</h1>
            <p className="text-xl md:text-2xl text-stone-200 max-w-3xl mx-auto">
              We'd love to hear about your project. Get in touch with us today.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-rifle-dark mb-8">Get in Touch</h2>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-rifle-light/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin size={24} className="text-rifle" />
                  </div>
                  <div>
                    <h3 className="text-lg font-heading text-rifle-dark mb-2">Address</h3>
                    <p className="text-rifle-light">
                      Vasant Vihar<br />
                      Delhi NCR, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-rifle-light/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone size={24} className="text-rifle" />
                  </div>
                  <div>
                    <h3 className="text-lg font-heading text-rifle-dark mb-2">Phone</h3>
                    <a href="tel:+911146629681" className="text-rifle-light hover:text-rifle transition-colors block">
                      +91-11-46629681
                    </a>
                    <a href="tel:+917036880159" className="text-rifle-light hover:text-rifle transition-colors block">
                      +91-7036880159
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-rifle-light/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail size={24} className="text-rifle" />
                  </div>
                  <div>
                    <h3 className="text-lg font-heading text-rifle-dark mb-2">Email</h3>
                    <a
                      href="mailto:contact@priyakapoordesi@yahoo.com"
                      className="text-rifle-light hover:text-rifle transition-colors break-all"
                    >
                      contact@priyakapoordesi@yahoo.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-rifle-light/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock size={24} className="text-rifle" />
                  </div>
                  <div>
                    <h3 className="text-lg font-heading text-rifle-dark mb-2">Hours</h3>
                    <p className="text-rifle-light">
                      Mon-Fri: 10AM - 6PM<br />
                      Sat: 10AM - 2PM<br />
                      Sun: Closed
                    </p>
                  </div>
                </div>
              </div>

              {/* Map or Image */}
              <div className="mt-8 rounded-lg overflow-hidden shadow-lg h-64">
                <img
                  src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80"
                  alt="Office Location"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <h2 className="text-rifle-dark mb-6">Send us a Message</h2>

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 bg-rifle-light/10 border border-rifle-light/20 rounded-lg text-rifle"
                  >
                    Thank you! We'll get back to you soon.
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-rifle-dark mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-rifle-light/20 rounded-md focus:outline-none focus:ring-2 focus:ring-rifle focus:border-transparent transition-all"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-rifle-dark mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-rifle-light/20 rounded-md focus:outline-none focus:ring-2 focus:ring-rifle focus:border-transparent transition-all"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-rifle-dark mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-rifle-light/20 rounded-md focus:outline-none focus:ring-2 focus:ring-rifle focus:border-transparent transition-all"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>

                  <div>
                    <label htmlFor="projectType" className="block text-sm font-medium text-rifle-dark mb-2">
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      required
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-rifle-light/20 rounded-md focus:outline-none focus:ring-2 focus:ring-rifle focus:border-transparent transition-all"
                    >
                      <option value="">Select Project Type</option>
                      <option value="residential">Residential</option>
                      <option value="commercial">Commercial</option>
                      <option value="educational">Educational</option>
                      <option value="landscape">Landscape</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-rifle-dark mb-2">
                      Your Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className="w-full px-4 py-3 border border-rifle-light/20 rounded-md focus:outline-none focus:ring-2 focus:ring-rifle focus:border-transparent transition-all resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-6 py-4 bg-rifle text-stone-50 rounded-md font-medium hover:bg-rifle-dark transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-stone-50 border-t-transparent rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={20} />
                        Send Message
                      </>
                    )}
                  </motion.button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-rifle-dark mb-4">Why Choose Us</h2>
            <p className="text-lg text-rifle-light max-w-2xl mx-auto">
              Experience the difference of working with dedicated professionals
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="text-5xl font-heading text-rifle mb-4">23</div>
              <h3 className="text-xl font-heading text-rifle-dark mb-2">Years Experience</h3>
              <p className="text-rifle-light">
                Over two decades of architectural excellence and innovation
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center"
            >
              <div className="text-5xl font-heading text-rifle mb-4">112+</div>
              <h3 className="text-xl font-heading text-rifle-dark mb-2">Projects Delivered</h3>
              <p className="text-rifle-light">
                Successfully completed projects across diverse sectors
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="text-5xl font-heading text-rifle mb-4">95%</div>
              <h3 className="text-xl font-heading text-rifle-dark mb-2">Client Satisfaction</h3>
              <p className="text-rifle-light">
                Exceptional service quality that exceeds expectations
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
