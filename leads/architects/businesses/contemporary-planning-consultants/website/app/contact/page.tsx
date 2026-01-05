"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    projectLocation: "",
    budget: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const faqs = [
    {
      question: "How do I start a project with Contemporary Planning Consultants?",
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
        "We primarily serve Delhi NCR including Mayur Vihar, but also take on projects across India based on scope and requirements.",
    },
    {
      question: "How long does a typical project take?",
      answer:
        "Project timelines vary based on scope and complexity. A residential project typically takes 8-12 months from design to completion, while larger commercial projects may take 18-24 months.",
    },
  ];

  return (
    <main className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-mauve-900 via-mauve-800 to-mauve-900 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-mauve-50 mb-6">
              Let's Start a Conversation
            </h1>
            <p className="text-xl md:text-2xl text-mauve-200 max-w-3xl mx-auto">
              We'd love to hear about your project
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <h2 className="text-3xl font-heading font-bold text-mauve-900 mb-8">
                Contact Information
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-mauve-700 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-mauve-900 mb-1">Office Address</h3>
                    <p className="text-mauve-600">
                      Contemporary Planning Consultants<br />
                      Mayur Vihar<br />
                      Delhi NCR, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-mauve-700 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-mauve-900 mb-1">Phone</h3>
                    <p className="text-mauve-600">Office: +91-11-96026359</p>
                    <p className="text-mauve-600">Mobile: +91-7036116069</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-mauve-700 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-mauve-900 mb-1">Email</h3>
                    <p className="text-mauve-600">info@contemporarypla.com</p>
                    <p className="text-mauve-600">
                      projects@contemporaryplanningconsultants.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-mauve-700 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-mauve-900 mb-1">Business Hours</h3>
                    <p className="text-mauve-600">Monday - Friday: 10:00 AM - 6:00 PM</p>
                    <p className="text-mauve-600">Saturday: 10:00 AM - 2:00 PM</p>
                    <p className="text-mauve-600">Sunday: Closed</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-mauve-50 rounded-lg">
                <h3 className="font-heading font-semibold text-mauve-900 mb-2">
                  Prefer to Talk?
                </h3>
                <p className="text-mauve-600 mb-4">Call us directly for immediate assistance</p>
                <a
                  href="tel:+917036116069"
                  className="text-2xl font-heading font-bold text-mauve-800 hover:text-mauve-900"
                >
                  +91-7036116069
                </a>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="bg-mauve-50 rounded-lg p-8 md:p-12">
                <h2 className="text-3xl font-heading font-bold text-mauve-900 mb-8">
                  Send Us a Message
                </h2>

                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-green-50 border border-green-200 rounded-lg p-8 text-center"
                  >
                    <h3 className="text-2xl font-heading font-bold text-green-800 mb-4">
                      Thank You!
                    </h3>
                    <p className="text-green-700">
                      We've received your message and will contact you within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-mauve-900 font-medium mb-2"
                      >
                        Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white border border-mauve-200 rounded-md focus:outline-none focus:ring-2 focus:ring-mauve-600"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-mauve-900 font-medium mb-2"
                        >
                          Email *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-mauve-200 rounded-md focus:outline-none focus:ring-2 focus:ring-mauve-600"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-mauve-900 font-medium mb-2"
                        >
                          Phone *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-mauve-200 rounded-md focus:outline-none focus:ring-2 focus:ring-mauve-600"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="projectType"
                          className="block text-mauve-900 font-medium mb-2"
                        >
                          Project Type *
                        </label>
                        <select
                          id="projectType"
                          name="projectType"
                          required
                          value={formData.projectType}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-mauve-200 rounded-md focus:outline-none focus:ring-2 focus:ring-mauve-600"
                        >
                          <option value="">Select...</option>
                          <option value="Residential">Residential</option>
                          <option value="Commercial">Commercial</option>
                          <option value="Institutional">Institutional</option>
                          <option value="Interior Design">Interior Design</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="projectLocation"
                          className="block text-mauve-900 font-medium mb-2"
                        >
                          Project Location
                        </label>
                        <input
                          type="text"
                          id="projectLocation"
                          name="projectLocation"
                          value={formData.projectLocation}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-mauve-200 rounded-md focus:outline-none focus:ring-2 focus:ring-mauve-600"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="budget"
                        className="block text-mauve-900 font-medium mb-2"
                      >
                        Budget Range
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white border border-mauve-200 rounded-md focus:outline-none focus:ring-2 focus:ring-mauve-600"
                      >
                        <option value="">Select...</option>
                        <option value="Under ₹25 Lakhs">Under ₹25 Lakhs</option>
                        <option value="₹25 - 50 Lakhs">₹25 - 50 Lakhs</option>
                        <option value="₹50 Lakhs - 1 Crore">₹50 Lakhs - 1 Crore</option>
                        <option value="₹1 - 5 Crores">₹1 - 5 Crores</option>
                        <option value="Above ₹5 Crores">Above ₹5 Crores</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-mauve-900 font-medium mb-2"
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
                        className="w-full px-4 py-3 bg-white border border-mauve-200 rounded-md focus:outline-none focus:ring-2 focus:ring-mauve-600"
                      ></textarea>
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-mauve-800 hover:bg-mauve-900 text-lg py-6"
                    >
                      Send Message
                    </Button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-mauve-50">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-mauve-900 mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg p-6 shadow-md"
              >
                <h3 className="text-xl font-heading font-semibold text-mauve-900 mb-3">
                  {faq.question}
                </h3>
                <p className="text-mauve-600 leading-relaxed">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-mauve-900 mb-4">
              Find Us
            </h2>
            <p className="text-xl text-mauve-600">Located in Mayur Vihar, Delhi NCR</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-mauve-100 rounded-lg overflow-hidden"
            style={{ height: "400px" }}
          >
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-mauve-600 mx-auto mb-4" />
                <p className="text-mauve-700 font-medium">
                  Contemporary Planning Consultants
                </p>
                <p className="text-mauve-600">Mayur Vihar, Delhi NCR</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
