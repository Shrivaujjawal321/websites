"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AnimatedGrid } from "@/components/ui/animated-grid";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

export default function Contact() {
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
    // Handle form submission here
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20">
        <AnimatedGrid className="absolute inset-0 opacity-20" />

        <div className="container-custom px-6 md:px-12 relative z-20">
          <motion.div
            initial="initial"
            animate="animate"
            className="max-w-4xl mx-auto text-center"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-7xl font-cardo font-bold mb-6 text-white"
            >
              Let&apos;s Start a Conversation
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl text-charcoal-200"
            >
              We&apos;d love to hear about your project
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="section-padding bg-charcoal-900">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 space-y-8"
            >
              <div>
                <h2 className="text-3xl font-cardo font-bold text-white mb-8">Get in Touch</h2>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <MapPin className="text-coral-500 flex-shrink-0 mt-1" size={24} />
                    <div>
                      <h3 className="font-cardo font-bold text-white mb-1">Office Address</h3>
                      <p className="text-charcoal-300">
                        Creative Construction Consultants<br />
                        Defence Colony<br />
                        Delhi NCR, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Phone className="text-coral-500 flex-shrink-0 mt-1" size={24} />
                    <div>
                      <h3 className="font-cardo font-bold text-white mb-1">Phone</h3>
                      <p className="text-charcoal-300">
                        Office: <a href="tel:+911143564507" className="hover:text-coral-500 transition-colors">+91-11-43564507</a><br />
                        Mobile: <a href="tel:+919850346433" className="hover:text-coral-500 transition-colors">+91-9850346433</a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Mail className="text-coral-500 flex-shrink-0 mt-1" size={24} />
                    <div>
                      <h3 className="font-cardo font-bold text-white mb-1">Email</h3>
                      <p className="text-charcoal-300">
                        General: <a href="mailto:contact@creativeconstru@yahoo.com" className="hover:text-coral-500 transition-colors break-all">contact@creativeconstru@yahoo.com</a><br />
                        Projects: <a href="mailto:projects@creativeconstructionconsultants.com" className="hover:text-coral-500 transition-colors break-all">projects@creativeconstructionconsultants.com</a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Clock className="text-coral-500 flex-shrink-0 mt-1" size={24} />
                    <div>
                      <h3 className="font-cardo font-bold text-white mb-1">Business Hours</h3>
                      <p className="text-charcoal-300">
                        Monday - Friday: 10:00 AM - 6:00 PM<br />
                        Saturday: 10:00 AM - 2:00 PM<br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 className="font-cardo font-bold text-white mb-3">Prefer to Talk?</h3>
                <p className="text-charcoal-300 mb-4">Call us directly for immediate assistance</p>
                <a href="tel:+919850346433" className="text-2xl font-cardo font-bold text-coral-500 hover:text-coral-400 transition-colors">
                  +91-9850346433
                </a>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3"
            >
              <div className="card">
                <h2 className="text-3xl font-cardo font-bold text-white mb-8">Send Us a Message</h2>

                {isSubmitted && (
                  <div className="mb-6 p-4 bg-coral-500/10 border border-coral-500 text-coral-500">
                    Thank you for reaching out! We&apos;ve received your message and will contact you within 24 hours.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-white font-semibold mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-charcoal-800 border border-charcoal-700 text-white focus:border-coral-500 focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-white font-semibold mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-charcoal-800 border border-charcoal-700 text-white focus:border-coral-500 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-white font-semibold mb-2">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-charcoal-800 border border-charcoal-700 text-white focus:border-coral-500 focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="projectType" className="block text-white font-semibold mb-2">
                        Project Type *
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        required
                        value={formData.projectType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-charcoal-800 border border-charcoal-700 text-white focus:border-coral-500 focus:outline-none transition-colors"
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
                    <div>
                      <label htmlFor="location" className="block text-white font-semibold mb-2">
                        Project Location
                      </label>
                      <input
                        type="text"
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-charcoal-800 border border-charcoal-700 text-white focus:border-coral-500 focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="budget" className="block text-white font-semibold mb-2">
                        Budget Range
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-charcoal-800 border border-charcoal-700 text-white focus:border-coral-500 focus:outline-none transition-colors"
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

                  <div>
                    <label htmlFor="message" className="block text-white font-semibold mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-charcoal-800 border border-charcoal-700 text-white focus:border-coral-500 focus:outline-none transition-colors resize-none"
                    ></textarea>
                  </div>

                  <button type="submit" className="btn-primary w-full group">
                    Send Message
                    <Send className="inline-block ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-cardo font-bold mb-4 text-white">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                question: "How do I start a project?",
                answer: "Simply fill out the contact form or call us to schedule an initial consultation. We'll discuss your requirements, timeline, and budget to understand how we can help."
              },
              {
                question: "Do you offer free consultations?",
                answer: "Yes, we offer a complimentary initial consultation to understand your project needs and explain our process and approach."
              },
              {
                question: "What areas do you serve?",
                answer: "We primarily serve Delhi NCR including Defence Colony, but also take on projects across India based on scope and requirements."
              },
              {
                question: "How long does a typical project take?",
                answer: "Project timelines vary based on scope and complexity. A residential project typically takes 8-12 months from design to completion, while larger commercial projects may take 18-24 months."
              },
              {
                question: "What information should I prepare?",
                answer: "It&apos;s helpful to have your site details, approximate budget, timeline expectations, and any reference images or ideas you&apos;d like to share."
              },
              {
                question: "What is your design process?",
                answer: "We follow a collaborative 5-step process: Consultation, Concept Development, Design Development, Documentation, and Execution Support."
              }
            ].map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card"
              >
                <h3 className="text-xl font-cardo font-bold text-white mb-3">{faq.question}</h3>
                <p className="text-charcoal-300">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
