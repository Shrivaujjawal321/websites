"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    location: "",
    budget: "",
    message: ""
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Form submission logic would go here
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-pewter-700 to-steel-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-domine font-bold mb-4">
              Let's Start a Conversation
            </h1>
            <p className="text-xl text-pewter-100">
              We'd love to hear about your project
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1">
              <h2 className="text-3xl font-domine font-bold text-pewter-800 mb-8">
                Contact Information
              </h2>

              <div className="space-y-6">
                {/* Office Address */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-pewter-100 rounded-lg flex items-center justify-center">
                    <MapPin className="text-pewter-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-pewter-800 mb-1">Office Address</h3>
                    <p className="text-pewter-600">
                      Neha Verma Architecture Studio<br />
                      Connaught Place<br />
                      Delhi NCR, India
                    </p>
                  </div>
                </motion.div>

                {/* Phone */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-pewter-100 rounded-lg flex items-center justify-center">
                    <Phone className="text-pewter-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-pewter-800 mb-1">Phone</h3>
                    <p className="text-pewter-600">
                      Office: <a href="tel:+911155353736" className="hover:text-pewter-800">+91-11-55353736</a><br />
                      Mobile: <a href="tel:+919916447219" className="hover:text-pewter-800">+91-9916447219</a>
                    </p>
                  </div>
                </motion.div>

                {/* Email */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-pewter-100 rounded-lg flex items-center justify-center">
                    <Mail className="text-pewter-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-pewter-800 mb-1">Email</h3>
                    <p className="text-pewter-600 break-all">
                      <a href="mailto:contact@nehavermaarchit@hotmail.com" className="hover:text-pewter-800">
                        contact@nehavermaarchit@hotmail.com
                      </a>
                    </p>
                  </div>
                </motion.div>

                {/* Business Hours */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-pewter-100 rounded-lg flex items-center justify-center">
                    <Clock className="text-pewter-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-pewter-800 mb-1">Business Hours</h3>
                    <p className="text-pewter-600">
                      Monday - Friday: 10:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 2:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-pewter-50 p-8 rounded-lg"
              >
                <h2 className="text-3xl font-domine font-bold text-pewter-800 mb-8">
                  Send Us a Message
                </h2>

                {isSubmitted ? (
                  <div className="bg-green-50 border border-green-200 text-green-800 px-6 py-4 rounded-lg mb-6">
                    Thank you for reaching out! We've received your message and will contact you within 24 hours.
                  </div>
                ) : null}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-pewter-700 mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white border border-pewter-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pewter-500 text-pewter-900"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-pewter-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white border border-pewter-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pewter-500 text-pewter-900"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Phone */}
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-pewter-700 mb-2">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white border border-pewter-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pewter-500 text-pewter-900"
                      />
                    </div>

                    {/* Project Type */}
                    <div>
                      <label htmlFor="projectType" className="block text-sm font-semibold text-pewter-700 mb-2">
                        Project Type *
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        required
                        value={formData.projectType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white border border-pewter-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pewter-500 text-pewter-900"
                      >
                        <option value="">Select a type</option>
                        <option value="Residential">Residential</option>
                        <option value="Commercial">Commercial</option>
                        <option value="Institutional">Institutional</option>
                        <option value="Interior Design">Interior Design</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Project Location */}
                    <div>
                      <label htmlFor="location" className="block text-sm font-semibold text-pewter-700 mb-2">
                        Project Location
                      </label>
                      <input
                        type="text"
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white border border-pewter-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pewter-500 text-pewter-900"
                      />
                    </div>

                    {/* Budget Range */}
                    <div>
                      <label htmlFor="budget" className="block text-sm font-semibold text-pewter-700 mb-2">
                        Budget Range
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white border border-pewter-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pewter-500 text-pewter-900"
                      >
                        <option value="">Select a range</option>
                        <option value="Under ₹25 Lakhs">Under ₹25 Lakhs</option>
                        <option value="₹25 - 50 Lakhs">₹25 - 50 Lakhs</option>
                        <option value="₹50 Lakhs - 1 Crore">₹50 Lakhs - 1 Crore</option>
                        <option value="₹1 - 5 Crores">₹1 - 5 Crores</option>
                        <option value="Above ₹5 Crores">Above ₹5 Crores</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-pewter-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-pewter-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pewter-500 text-pewter-900 resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full md:w-auto inline-flex items-center justify-center px-8 py-4 bg-pewter-700 text-white font-semibold rounded-md hover:bg-pewter-800 transition-colors group"
                  >
                    <Send className="mr-2" size={20} />
                    Send Message
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-pewter-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-domine font-bold text-pewter-800 text-center mb-12">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            {[
              {
                question: "How do I start a project with Neha Verma Architecture Studio?",
                answer: "Simply fill out the contact form or call us to schedule an initial consultation. We'll discuss your requirements, timeline, and budget to understand how we can help."
              },
              {
                question: "Do you offer free consultations?",
                answer: "Yes, we offer a complimentary initial consultation to understand your project needs and explain our process and approach."
              },
              {
                question: "What areas do you serve?",
                answer: "We primarily serve Delhi NCR including Connaught Place, but also take on projects across India based on scope and requirements."
              },
              {
                question: "How long does a typical project take?",
                answer: "Project timelines vary based on scope and complexity. A residential project typically takes 8-12 months from design to completion, while larger commercial projects may take 18-24 months."
              },
              {
                question: "What information should I prepare for the first meeting?",
                answer: "It's helpful to have your site details, approximate budget, timeline expectations, and any reference images or ideas you'd like to share."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow-sm"
              >
                <h3 className="font-domine text-lg font-bold text-pewter-800 mb-2">
                  {faq.question}
                </h3>
                <p className="text-pewter-700">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-pewter-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-domine font-bold mb-4">
            Prefer to Talk?
          </h2>
          <p className="text-xl text-pewter-100 mb-6">
            Call us directly for immediate assistance
          </p>
          <a
            href="tel:+919916447219"
            className="inline-flex items-center text-3xl font-domine font-bold text-white hover:text-pewter-100 transition-colors"
          >
            <Phone className="mr-3" size={32} />
            +91-9916447219
          </a>
        </div>
      </section>
    </div>
  );
}
