"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";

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

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        projectType: "",
        location: "",
        budget: "",
        message: "",
      });
    }, 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const faqs = [
    {
      question: "How do I start a project with Innovative Architect & Associates?",
      answer:
        "Simply fill out the contact form or call us to schedule an initial consultation. We'll discuss your requirements, timeline, and budget to understand how we can help.",
    },
    {
      question: "Do you offer free consultations?",
      answer:
        "Yes, we offer a complimentary initial consultation to understand your project needs and explain our process and approach.",
    },
    {
      question: "What areas do you serve?",
      answer:
        "We primarily serve Delhi NCR including Shahdara, but also take on projects across India based on scope and requirements.",
    },
    {
      question: "How long does a typical project take?",
      answer:
        "Project timelines vary based on scope and complexity. A residential project typically takes 8-12 months from design to completion, while larger commercial projects may take 18-24 months.",
    },
    {
      question: "What information should I prepare for the first meeting?",
      answer:
        "It's helpful to have your site details, approximate budget, timeline expectations, and any reference images or ideas you'd like to share.",
    },
  ];

  return (
    <div className="bg-dark min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-dark via-dark-light to-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-heading text-white mb-6">
              Let's Start a <span className="text-primary">Conversation</span>
            </h1>
            <p className="text-xl text-gray-400 font-body">We'd love to hear about your project</p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-heading text-white mb-8">
                  Get in <span className="text-chartreuse">Touch</span>
                </h2>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <MapPin className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-heading text-white mb-1">Office Address</h3>
                    <p className="text-gray-400 font-body">
                      Innovative Architect & Associates
                      <br />
                      Shahdara, Delhi NCR, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Phone className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-heading text-white mb-1">Phone</h3>
                    <p className="text-gray-400 font-body">
                      <a href="tel:+911161372446" className="hover:text-primary transition-colors">
                        Office: +91-11-61372446
                      </a>
                      <br />
                      <a href="tel:+919985688777" className="hover:text-primary transition-colors">
                        Mobile: +91-9985688777
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Mail className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-heading text-white mb-1">Email</h3>
                    <p className="text-gray-400 font-body">
                      <a
                        href="mailto:contact@innovativearchi@outlook.com"
                        className="hover:text-primary transition-colors break-all"
                      >
                        contact@innovativearchi@outlook.com
                      </a>
                      <br />
                      <a
                        href="mailto:projects@innovativearchitectassociates.com"
                        className="hover:text-primary transition-colors break-all"
                      >
                        projects@innovativearchitectassociates.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Clock className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-heading text-white mb-1">Business Hours</h3>
                    <p className="text-gray-400 font-body">
                      Monday - Friday: 10:00 AM - 6:00 PM
                      <br />
                      Saturday: 10:00 AM - 2:00 PM
                      <br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-primary/20">
                <h3 className="text-xl font-heading text-white mb-4">Prefer to Talk?</h3>
                <p className="text-gray-400 font-body mb-4">Call us directly for immediate assistance</p>
                <a
                  href="tel:+919985688777"
                  className="text-2xl font-heading text-primary hover:text-chartreuse transition-colors"
                >
                  +91-9985688777
                </a>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="border border-primary/20 p-8"
            >
              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-12">
                  <CheckCircle2 className="text-primary w-16 h-16 mb-4" />
                  <h3 className="text-2xl font-heading text-white mb-2">Thank You!</h3>
                  <p className="text-gray-400 font-body">
                    We've received your message and will contact you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-body text-gray-400 mb-2 uppercase tracking-wider">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-dark-light border border-primary/20 text-white font-body focus:border-primary focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-body text-gray-400 mb-2 uppercase tracking-wider">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-dark-light border border-primary/20 text-white font-body focus:border-primary focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-body text-gray-400 mb-2 uppercase tracking-wider">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-dark-light border border-primary/20 text-white font-body focus:border-primary focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="projectType" className="block text-sm font-body text-gray-400 mb-2 uppercase tracking-wider">
                        Project Type *
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        required
                        value={formData.projectType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-dark-light border border-primary/20 text-white font-body focus:border-primary focus:outline-none transition-colors"
                      >
                        <option value="">Select Type</option>
                        <option value="residential">Residential</option>
                        <option value="commercial">Commercial</option>
                        <option value="institutional">Institutional</option>
                        <option value="interior">Interior Design</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="location" className="block text-sm font-body text-gray-400 mb-2 uppercase tracking-wider">
                        Project Location
                      </label>
                      <input
                        type="text"
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-dark-light border border-primary/20 text-white font-body focus:border-primary focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="budget" className="block text-sm font-body text-gray-400 mb-2 uppercase tracking-wider">
                      Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-dark-light border border-primary/20 text-white font-body focus:border-primary focus:outline-none transition-colors"
                    >
                      <option value="">Select Range</option>
                      <option value="under-25">Under ₹25 Lakhs</option>
                      <option value="25-50">₹25 - 50 Lakhs</option>
                      <option value="50-100">₹50 Lakhs - 1 Crore</option>
                      <option value="100-500">₹1 - 5 Crores</option>
                      <option value="above-500">Above ₹5 Crores</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-body text-gray-400 mb-2 uppercase tracking-wider">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-dark-light border border-primary/20 text-white font-body focus:border-primary focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary text-dark px-8 py-4 rounded-none font-body font-semibold hover:bg-chartreuse transition-all duration-300 uppercase tracking-wider inline-flex items-center justify-center gap-2"
                  >
                    Send Message
                    <Send size={20} />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-dark-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading text-white mb-4">
              Frequently Asked <span className="text-primary">Questions</span>
            </h2>
          </motion.div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="border border-primary/20 p-6"
              >
                <h3 className="text-xl font-heading text-white mb-3">{faq.question}</h3>
                <p className="text-gray-400 font-body leading-relaxed">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className="text-4xl md:text-5xl font-heading text-white mb-4">
              Visit Our <span className="text-chartreuse">Office</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="border border-primary/20 h-96 bg-dark-light flex items-center justify-center"
          >
            <div className="text-center">
              <MapPin className="text-primary w-16 h-16 mx-auto mb-4" />
              <p className="text-gray-400 font-body">
                Shahdara, Delhi NCR
                <br />
                <span className="text-sm">Map integration can be added here</span>
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
