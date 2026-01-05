"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We'll get back to you soon.");
    setFormData({ name: "", email: "", phone: "", service: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-bistre via-bistre-dark to-bistre-light text-[#FBF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-heading text-5xl md:text-7xl mb-6">
              Get In Touch
            </h1>
            <p className="text-xl md:text-2xl text-bistre-light max-w-3xl mx-auto font-body">
              Let's start a conversation about your architectural vision
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-20 bg-[#FBF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="bg-white p-8 rounded-lg shadow-xl border border-bistre/10">
                <h2 className="font-heading text-3xl text-bistre mb-6">
                  Send Us a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-bistre-dark font-body mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-bistre/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-bistre-accent bg-[#FBF8F3] text-bistre-dark font-body"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-bistre-dark font-body mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-bistre/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-bistre-accent bg-[#FBF8F3] text-bistre-dark font-body"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-bistre-dark font-body mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-bistre/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-bistre-accent bg-[#FBF8F3] text-bistre-dark font-body"
                      placeholder="+91-XXX-XXX-XXXX"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-bistre-dark font-body mb-2">
                      Service Interest
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-bistre/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-bistre-accent bg-[#FBF8F3] text-bistre-dark font-body"
                    >
                      <option value="">Select a service</option>
                      <option value="landscape">Landscape Architecture</option>
                      <option value="residential">Residential Design</option>
                      <option value="consultation">General Consultation</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-bistre-dark font-body mb-2">
                      Your Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 border border-bistre/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-bistre-accent bg-[#FBF8F3] text-bistre-dark font-body resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-bistre text-[#FBF8F3] px-8 py-4 rounded-full hover:bg-bistre-dark transition-colors font-body text-lg flex items-center justify-center space-x-2"
                  >
                    <span>Send Message</span>
                    <Send size={20} />
                  </button>
                </form>
              </div>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="font-heading text-3xl text-bistre mb-6">
                  Contact Information
                </h2>
                <p className="text-bistre-light font-body text-lg mb-8">
                  We're here to answer your questions and discuss your architectural needs.
                  Reach out through any of the following channels.
                </p>
              </div>

              <div className="space-y-6">
                <div className="bg-white p-6 rounded-lg shadow-lg border border-bistre/10 hover:shadow-xl transition-shadow">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-bistre rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="text-[#FBF8F3]" size={24} />
                    </div>
                    <div>
                      <h3 className="font-heading text-xl text-bistre mb-2">Our Office</h3>
                      <p className="text-bistre-light font-body">
                        Karol Bagh<br />
                        Delhi NCR, India
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-lg border border-bistre/10 hover:shadow-xl transition-shadow">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-bistre rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="text-[#FBF8F3]" size={24} />
                    </div>
                    <div>
                      <h3 className="font-heading text-xl text-bistre mb-2">Phone</h3>
                      <a
                        href="tel:+911127151716"
                        className="text-bistre-light font-body hover:text-bistre-accent transition-colors"
                      >
                        +91-11-27151716
                      </a>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-lg border border-bistre/10 hover:shadow-xl transition-shadow">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-bistre rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail className="text-[#FBF8F3]" size={24} />
                    </div>
                    <div>
                      <h3 className="font-heading text-xl text-bistre mb-2">Email</h3>
                      <a
                        href="mailto:contact@premiuminterior@outlook.com"
                        className="text-bistre-light font-body hover:text-bistre-accent transition-colors break-all"
                      >
                        contact@premiuminterior@outlook.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-lg border border-bistre/10 hover:shadow-xl transition-shadow">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-bistre rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="text-[#FBF8F3]" size={24} />
                    </div>
                    <div>
                      <h3 className="font-heading text-xl text-bistre mb-2">Business Hours</h3>
                      <p className="text-bistre-light font-body">
                        Monday - Friday: 9:00 AM - 6:00 PM<br />
                        Saturday: 10:00 AM - 4:00 PM<br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-bistre-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-[#FBF8F3] mb-4">
              Visit Our Studio
            </h2>
            <p className="text-bistre-light text-lg font-body">
              Located in the heart of Karol Bagh, Delhi NCR
            </p>
          </motion.div>

          <div className="bg-bistre/50 rounded-lg overflow-hidden h-96 flex items-center justify-center">
            <p className="text-bistre-light font-body text-lg">
              Map integration would go here
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-[#FBF8F3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-bistre mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                question: "What is your typical project timeline?",
                answer: "Project timelines vary based on scope and complexity. Residential projects typically take 3-6 months from concept to completion, while landscape projects range from 2-4 months.",
              },
              {
                question: "Do you offer consultation services?",
                answer: "Yes, we offer initial consultations to understand your requirements and discuss potential solutions. Contact us to schedule a free consultation.",
              },
              {
                question: "What areas do you serve?",
                answer: "We primarily serve Delhi NCR and surrounding areas, including Karol Bagh, South Delhi, Noida, and Gurgaon.",
              },
              {
                question: "What is your design philosophy?",
                answer: "Our design philosophy centers on creating timeless architecture rooted in contextual sensitivity, balancing innovation with respect for tradition and environment.",
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow-lg border border-bistre/10"
              >
                <h3 className="font-heading text-xl text-bistre mb-3">{faq.question}</h3>
                <p className="text-bistre-light font-body">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
