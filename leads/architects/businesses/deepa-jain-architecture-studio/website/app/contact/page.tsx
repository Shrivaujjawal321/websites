"use client";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { AnimatedGrid } from "@/components/ui/animated-grid";
import { useState } from "react";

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
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const faqs = [
    {
      question: "How do I start a project with Deepa Jain Architecture Studio?",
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
    <>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-earth-900">
        <AnimatedGrid className="opacity-30" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-heading text-5xl md:text-7xl text-white mb-6">
              Let's Start a Conversation
            </h1>
            <p className="text-xl md:text-2xl text-earth-200 max-w-3xl mx-auto">
              We'd love to hear about your project
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info & Form Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="font-heading text-3xl md:text-4xl text-earth-900 mb-8">
                  Contact Information
                </h2>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-rust-100 p-3 rounded-full">
                      <MapPin className="w-6 h-6 text-rust-600" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg text-earth-900 mb-1">Office Address</h3>
                      <p className="text-earth-700">
                        Deepa Jain Architecture Studio<br />
                        Punjabi Bagh<br />
                        Delhi NCR, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-rust-100 p-3 rounded-full">
                      <Phone className="w-6 h-6 text-rust-600" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg text-earth-900 mb-1">Phone</h3>
                      <p className="text-earth-700">
                        Office: +91-11-47676035<br />
                        Mobile: +91-7017408330
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-rust-100 p-3 rounded-full">
                      <Mail className="w-6 h-6 text-rust-600" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg text-earth-900 mb-1">Email</h3>
                      <p className="text-earth-700 break-all">
                        contact@deepajainarchit@hotmail.com
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-rust-100 p-3 rounded-full">
                      <Clock className="w-6 h-6 text-rust-600" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg text-earth-900 mb-1">Business Hours</h3>
                      <p className="text-earth-700">
                        Monday - Friday: 10:00 AM - 6:00 PM<br />
                        Saturday: 10:00 AM - 2:00 PM<br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-12 bg-rust-50 p-6 rounded-xl">
                  <h3 className="font-heading text-xl text-earth-900 mb-3">Prefer to Talk?</h3>
                  <p className="text-earth-700 mb-4">Call us directly for immediate assistance</p>
                  <a
                    href="tel:+917017408330"
                    className="inline-block bg-rust-600 hover:bg-rust-700 text-white px-6 py-3 rounded-full font-medium transition-all duration-300"
                  >
                    +91-7017408330
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-earth-50 p-8 rounded-2xl shadow-lg"
              >
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Send className="w-10 h-10 text-green-600" />
                    </div>
                    <h3 className="font-heading text-2xl text-earth-900 mb-4">Thank You!</h3>
                    <p className="text-earth-700">
                      We've received your message and will contact you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block font-medium text-earth-900 mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-earth-300 focus:border-rust-500 focus:ring-2 focus:ring-rust-200 outline-none transition-all"
                        placeholder="Your full name"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="email" className="block font-medium text-earth-900 mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-earth-300 focus:border-rust-500 focus:ring-2 focus:ring-rust-200 outline-none transition-all"
                          placeholder="your@email.com"
                        />
                      </div>

                      <div>
                        <label htmlFor="phone" className="block font-medium text-earth-900 mb-2">
                          Phone *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-earth-300 focus:border-rust-500 focus:ring-2 focus:ring-rust-200 outline-none transition-all"
                          placeholder="+91-XXXXXXXXXX"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="projectType" className="block font-medium text-earth-900 mb-2">
                          Project Type *
                        </label>
                        <select
                          id="projectType"
                          name="projectType"
                          required
                          value={formData.projectType}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-earth-300 focus:border-rust-500 focus:ring-2 focus:ring-rust-200 outline-none transition-all"
                        >
                          <option value="">Select project type</option>
                          <option value="residential">Residential</option>
                          <option value="commercial">Commercial</option>
                          <option value="institutional">Institutional</option>
                          <option value="interior">Interior Design</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="location" className="block font-medium text-earth-900 mb-2">
                          Project Location
                        </label>
                        <input
                          type="text"
                          id="location"
                          name="location"
                          value={formData.location}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-earth-300 focus:border-rust-500 focus:ring-2 focus:ring-rust-200 outline-none transition-all"
                          placeholder="City, State"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="budget" className="block font-medium text-earth-900 mb-2">
                        Budget Range
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-earth-300 focus:border-rust-500 focus:ring-2 focus:ring-rust-200 outline-none transition-all"
                      >
                        <option value="">Select budget range</option>
                        <option value="under-25">Under ₹25 Lakhs</option>
                        <option value="25-50">₹25 - 50 Lakhs</option>
                        <option value="50-100">₹50 Lakhs - 1 Crore</option>
                        <option value="1-5">₹1 - 5 Crores</option>
                        <option value="above-5">Above ₹5 Crores</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block font-medium text-earth-900 mb-2">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        rows={5}
                        className="w-full px-4 py-3 rounded-lg border border-earth-300 focus:border-rust-500 focus:ring-2 focus:ring-rust-200 outline-none transition-all resize-none"
                        placeholder="Tell us about your project..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-rust-600 hover:bg-rust-700 text-white px-8 py-4 rounded-full font-medium text-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
                    >
                      <span>Send Message</span>
                      <Send size={20} />
                    </button>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-earth-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-earth-900 mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-6 rounded-xl shadow-md"
              >
                <h3 className="font-heading text-xl text-earth-900 mb-3">{faq.question}</h3>
                <p className="text-earth-700 leading-relaxed">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-earth-900 mb-4">Find Us</h2>
            <p className="text-xl text-earth-700">Located in Punjabi Bagh, Delhi NCR</p>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            <div className="bg-earth-100 rounded-2xl overflow-hidden shadow-lg h-96 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-rust-600 mx-auto mb-4" />
                <p className="text-earth-700 text-lg">
                  Deepa Jain Architecture Studio<br />
                  Punjabi Bagh, Delhi NCR
                </p>
                <p className="text-earth-600 text-sm mt-2">
                  (Map integration can be added here)
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
