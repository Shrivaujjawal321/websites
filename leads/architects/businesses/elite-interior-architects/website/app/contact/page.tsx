"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    location: "",
    budget: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({
      name: "",
      email: "",
      phone: "",
      projectType: "",
      location: "",
      budget: "",
      message: "",
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const faqs = [
    {
      question: "How do I start a project with Elite Interior Architects?",
      answer: "Simply fill out the contact form or call us to schedule an initial consultation. We'll discuss your requirements, timeline, and budget to understand how we can help.",
    },
    {
      question: "Do you offer free consultations?",
      answer: "Yes, we offer a complimentary initial consultation to understand your project needs and explain our process and approach.",
    },
    {
      question: "What areas do you serve?",
      answer: "We primarily serve Delhi NCR including Punjabi Bagh, but also take on projects across India based on scope and requirements.",
    },
    {
      question: "How long does a typical project take?",
      answer: "Project timelines vary based on scope and complexity. A residential project typically takes 8-12 months from design to completion, while larger commercial projects may take 18-24 months.",
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-prussian">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-heading text-5xl md:text-6xl font-bold text-light mb-6"
          >
            Let's Start a Conversation
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-body text-xl text-light/80"
          >
            We'd love to hear about your project
          </motion.p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              <h2 className="font-heading text-3xl font-bold text-prussian mb-6">
                Send Us a Message
              </h2>

              {submitted && (
                <div className="mb-6 p-4 bg-ocean/10 border border-ocean rounded-lg">
                  <p className="font-body text-ocean">
                    Thank you for reaching out! We've received your message and will contact you within 24 hours.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block font-body text-prussian mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-prussian/20 rounded-lg focus:outline-none focus:border-ocean transition-colors font-body"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block font-body text-prussian mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-prussian/20 rounded-lg focus:outline-none focus:border-ocean transition-colors font-body"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block font-body text-prussian mb-2">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-prussian/20 rounded-lg focus:outline-none focus:border-ocean transition-colors font-body"
                  />
                </div>

                <div>
                  <label htmlFor="projectType" className="block font-body text-prussian mb-2">
                    Project Type *
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-prussian/20 rounded-lg focus:outline-none focus:border-ocean transition-colors font-body"
                  >
                    <option value="">Select a project type</option>
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Institutional">Institutional</option>
                    <option value="Interior Design">Interior Design</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="location" className="block font-body text-prussian mb-2">
                    Project Location
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-prussian/20 rounded-lg focus:outline-none focus:border-ocean transition-colors font-body"
                  />
                </div>

                <div>
                  <label htmlFor="budget" className="block font-body text-prussian mb-2">
                    Budget Range
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-prussian/20 rounded-lg focus:outline-none focus:border-ocean transition-colors font-body"
                  >
                    <option value="">Select a budget range</option>
                    <option value="Under ₹25 Lakhs">Under ₹25 Lakhs</option>
                    <option value="₹25 - 50 Lakhs">₹25 - 50 Lakhs</option>
                    <option value="₹50 Lakhs - 1 Crore">₹50 Lakhs - 1 Crore</option>
                    <option value="₹1 - 5 Crores">₹1 - 5 Crores</option>
                    <option value="Above ₹5 Crores">Above ₹5 Crores</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block font-body text-prussian mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 border border-prussian/20 rounded-lg focus:outline-none focus:border-ocean transition-colors font-body resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-prussian text-light py-4 rounded-lg font-body font-semibold hover:bg-ocean transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Send Message
                </button>
              </form>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="font-heading text-3xl font-bold text-prussian mb-6">
                  Contact Information
                </h2>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-ocean/10 p-3 rounded-lg">
                      <MapPin className="w-6 h-6 text-ocean" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-prussian mb-1">
                        Office Address
                      </h3>
                      <p className="font-body text-prussian/70">
                        Elite Interior Architects<br />
                        Punjabi Bagh<br />
                        Delhi NCR, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-ocean/10 p-3 rounded-lg">
                      <Phone className="w-6 h-6 text-ocean" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-prussian mb-1">
                        Phone
                      </h3>
                      <p className="font-body text-prussian/70">
                        Office: +91-11-55246096<br />
                        Mobile: +91-7050302046
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-ocean/10 p-3 rounded-lg">
                      <Mail className="w-6 h-6 text-ocean" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-prussian mb-1">
                        Email
                      </h3>
                      <p className="font-body text-prussian/70">
                        General: info@eliteinteriorar.com<br />
                        Projects: projects@eliteinteriorarchitects.com
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-ocean/10 p-3 rounded-lg">
                      <Clock className="w-6 h-6 text-ocean" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-prussian mb-1">
                        Business Hours
                      </h3>
                      <p className="font-body text-prussian/70">
                        Monday - Friday: 10:00 AM - 6:00 PM<br />
                        Saturday: 10:00 AM - 2:00 PM<br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Call to Action */}
              <div className="bg-prussian p-8 rounded-lg">
                <h3 className="font-heading text-2xl font-bold text-light mb-4">
                  Prefer to Talk?
                </h3>
                <p className="font-body text-light/80 mb-6">
                  Call us directly for immediate assistance
                </p>
                <a
                  href="tel:+917050302046"
                  className="inline-block bg-light text-prussian px-8 py-4 rounded-lg font-body font-semibold hover:bg-light/90 transition-colors duration-200"
                >
                  +91-7050302046
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-prussian mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-light p-6 rounded-lg"
              >
                <h3 className="font-heading text-xl font-bold text-prussian mb-3">
                  {faq.question}
                </h3>
                <p className="font-body text-prussian/70">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section Placeholder */}
      <section className="py-20 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-prussian to-ocean rounded-lg overflow-hidden h-96 flex items-center justify-center">
            <div className="text-center text-light">
              <MapPin className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="font-heading text-2xl font-bold mb-2">Our Location</p>
              <p className="font-body text-light/80">Punjabi Bagh, Delhi NCR</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
