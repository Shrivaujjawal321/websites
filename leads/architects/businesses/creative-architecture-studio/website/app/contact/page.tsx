"use client";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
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
    // In a real application, you would send this data to a backend
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 px-4 bg-gradient-to-br from-deep-plum-950 via-deep-plum-900 to-deep-plum-950">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-vollkorn font-bold text-gold-100 mb-6">
              Let&apos;s Start a Conversation
            </h1>
            <p className="text-xl md:text-2xl text-gold-300/80 font-inter">
              We&apos;d love to hear about your project
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info and Form Section */}
      <section className="py-24 px-4 bg-deep-plum-950">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="text-3xl font-vollkorn font-bold text-gold-100 mb-8">
                    Contact Information
                  </h2>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gold-600/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin size={24} className="text-gold-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-vollkorn font-bold text-gold-100 mb-1">
                        Office Address
                      </h3>
                      <p className="text-gold-200/70 font-inter">
                        Creative Architecture Studio<br />
                        Preet Vihar<br />
                        Delhi NCR, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gold-600/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone size={24} className="text-gold-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-vollkorn font-bold text-gold-100 mb-1">
                        Phone
                      </h3>
                      <p className="text-gold-200/70 font-inter">
                        Office: +91-11-58265258<br />
                        Mobile: +91-8899576112
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gold-600/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail size={24} className="text-gold-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-vollkorn font-bold text-gold-100 mb-1">
                        Email
                      </h3>
                      <p className="text-gold-200/70 font-inter">
                        <a href="mailto:info@creativearchite.com" className="hover:text-gold-400 transition-colors">
                          info@creativearchite.com
                        </a>
                        <br />
                        <a href="mailto:projects@creativearchitecturestudio.com" className="hover:text-gold-400 transition-colors">
                          projects@creativearchitecturestudio.com
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gold-600/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Clock size={24} className="text-gold-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-vollkorn font-bold text-gold-100 mb-1">
                        Business Hours
                      </h3>
                      <p className="text-gold-200/70 font-inter">
                        Monday - Friday: 10:00 AM - 6:00 PM<br />
                        Saturday: 10:00 AM - 2:00 PM<br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-gold-600/20">
                  <p className="text-gold-200/70 font-inter text-sm leading-relaxed">
                    Ready to discuss your project? Call us directly for immediate assistance at{" "}
                    <a href="tel:+918899576112" className="text-gold-400 hover:text-gold-300 font-semibold">
                      +91-8899576112
                    </a>
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="bg-deep-plum-900/30 border-2 border-gold-600/20 rounded-2xl p-8"
              >
                <h2 className="text-3xl font-vollkorn font-bold text-gold-100 mb-8">
                  Send Us a Message
                </h2>

                {submitted && (
                  <div className="mb-6 p-4 bg-gold-600/20 border border-gold-600/40 rounded-lg">
                    <p className="text-gold-100 font-inter">
                      Thank you for reaching out! We&apos;ve received your message and will contact you within 24 hours.
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-inter font-medium text-gold-200 mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-deep-plum-950 border border-gold-600/20 rounded-lg text-gold-100 font-inter focus:outline-none focus:border-gold-600 transition-colors"
                        placeholder="Your full name"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-inter font-medium text-gold-200 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-deep-plum-950 border border-gold-600/20 rounded-lg text-gold-100 font-inter focus:outline-none focus:border-gold-600 transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-inter font-medium text-gold-200 mb-2">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-deep-plum-950 border border-gold-600/20 rounded-lg text-gold-100 font-inter focus:outline-none focus:border-gold-600 transition-colors"
                        placeholder="+91-XXXXXXXXXX"
                      />
                    </div>

                    <div>
                      <label htmlFor="projectType" className="block text-sm font-inter font-medium text-gold-200 mb-2">
                        Project Type *
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        required
                        value={formData.projectType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-deep-plum-950 border border-gold-600/20 rounded-lg text-gold-100 font-inter focus:outline-none focus:border-gold-600 transition-colors"
                      >
                        <option value="">Select project type</option>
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
                      <label htmlFor="location" className="block text-sm font-inter font-medium text-gold-200 mb-2">
                        Project Location
                      </label>
                      <input
                        type="text"
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-deep-plum-950 border border-gold-600/20 rounded-lg text-gold-100 font-inter focus:outline-none focus:border-gold-600 transition-colors"
                        placeholder="City, State"
                      />
                    </div>

                    <div>
                      <label htmlFor="budget" className="block text-sm font-inter font-medium text-gold-200 mb-2">
                        Budget Range
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-deep-plum-950 border border-gold-600/20 rounded-lg text-gold-100 font-inter focus:outline-none focus:border-gold-600 transition-colors"
                      >
                        <option value="">Select budget range</option>
                        <option value="Under ₹25 Lakhs">Under ₹25 Lakhs</option>
                        <option value="₹25 - 50 Lakhs">₹25 - 50 Lakhs</option>
                        <option value="₹50 Lakhs - 1 Crore">₹50 Lakhs - 1 Crore</option>
                        <option value="₹1 - 5 Crores">₹1 - 5 Crores</option>
                        <option value="Above ₹5 Crores">Above ₹5 Crores</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-inter font-medium text-gold-200 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-deep-plum-950 border border-gold-600/20 rounded-lg text-gold-100 font-inter focus:outline-none focus:border-gold-600 transition-colors resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full md:w-auto text-base px-10">
                    Send Message
                    <Send className="ml-2" size={20} />
                  </Button>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-4 bg-deep-plum-900/30">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-vollkorn font-bold text-gold-100 mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                question: "How do I start a project with Creative Architecture Studio?",
                answer: "Simply fill out the contact form or call us to schedule an initial consultation. We'll discuss your requirements, timeline, and budget to understand how we can help.",
              },
              {
                question: "Do you offer free consultations?",
                answer: "Yes, we offer a complimentary initial consultation to understand your project needs and explain our process and approach.",
              },
              {
                question: "What areas do you serve?",
                answer: "We primarily serve Delhi NCR including Preet Vihar, but also take on projects across India based on scope and requirements.",
              },
              {
                question: "How long does a typical project take?",
                answer: "Project timelines vary based on scope and complexity. A residential project typically takes 8-12 months from design to completion, while larger commercial projects may take 18-24 months.",
              },
              {
                question: "What information should I prepare for the first meeting?",
                answer: "It's helpful to have your site details, approximate budget, timeline expectations, and any reference images or ideas you'd like to share.",
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-deep-plum-950/50 border border-gold-600/20 rounded-xl p-6"
              >
                <h3 className="text-xl font-vollkorn font-bold text-gold-100 mb-3">
                  {faq.question}
                </h3>
                <p className="text-gold-200/70 font-inter leading-relaxed">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
