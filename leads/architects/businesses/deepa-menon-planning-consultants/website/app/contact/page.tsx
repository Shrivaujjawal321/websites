"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    projectLocation: "",
    budgetRange: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // In a real application, you would send the form data to a server here
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        projectType: "",
        projectLocation: "",
        budgetRange: "",
        message: "",
      });
    }, 5000);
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
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-dark to-dark-light text-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-gold mb-6">
              Let's Start a Conversation
            </h1>
            <p className="font-sans text-xl text-cream/80 max-w-3xl mx-auto">
              We'd love to hear about your project
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="font-serif text-3xl font-bold text-dark mb-6">
                  Contact Information
                </h2>

                <div className="space-y-6">
                  {/* Office Address */}
                  <div className="flex items-start gap-4">
                    <div className="bg-gold p-3 rounded-sm">
                      <MapPin className="text-dark" size={24} />
                    </div>
                    <div>
                      <h3 className="font-sans font-semibold text-dark mb-1">Office Address</h3>
                      <p className="font-sans text-dark/70 text-sm">
                        Deepa Menon Planning Consultants
                        <br />
                        Punjabi Bagh
                        <br />
                        Delhi NCR, India
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="bg-gold p-3 rounded-sm">
                      <Phone className="text-dark" size={24} />
                    </div>
                    <div>
                      <h3 className="font-sans font-semibold text-dark mb-1">Phone</h3>
                      <p className="font-sans text-dark/70 text-sm">
                        Office: <a href="tel:+911169739506" className="hover:text-gold transition-colors">+91-11-69739506</a>
                        <br />
                        Mobile: <a href="tel:+919857607736" className="hover:text-gold transition-colors">+91-9857607736</a>
                      </p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="bg-gold p-3 rounded-sm">
                      <Mail className="text-dark" size={24} />
                    </div>
                    <div>
                      <h3 className="font-sans font-semibold text-dark mb-1">Email</h3>
                      <p className="font-sans text-dark/70 text-sm">
                        General: <a href="mailto:contact@deepamenonplann@gmail.com" className="hover:text-gold transition-colors break-all">contact@deepamenonplann@gmail.com</a>
                        <br />
                        Projects: <a href="mailto:projects@deepamenonplanningconsultants.com" className="hover:text-gold transition-colors break-all">projects@deepamenonplanningconsultants.com</a>
                      </p>
                    </div>
                  </div>

                  {/* Business Hours */}
                  <div className="flex items-start gap-4">
                    <div className="bg-gold p-3 rounded-sm">
                      <Clock className="text-dark" size={24} />
                    </div>
                    <div>
                      <h3 className="font-sans font-semibold text-dark mb-1">Business Hours</h3>
                      <p className="font-sans text-dark/70 text-sm">
                        Monday - Friday: 10:00 AM - 6:00 PM
                        <br />
                        Saturday: 10:00 AM - 2:00 PM
                        <br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="bg-white p-8 md:p-12 rounded-sm shadow-sm"
              >
                <h2 className="font-serif text-3xl font-bold text-dark mb-6">Send us a Message</h2>

                {isSubmitted ? (
                  <div className="bg-gold/10 border border-gold p-6 rounded-sm">
                    <p className="font-sans text-dark text-center">
                      Thank you for reaching out! We've received your message and will contact you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name */}
                    <div>
                      <label htmlFor="name" className="block font-sans font-semibold text-dark mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-dark/20 rounded-sm focus:outline-none focus:border-gold transition-colors font-sans"
                      />
                    </div>

                    {/* Email and Phone */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="email" className="block font-sans font-semibold text-dark mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-dark/20 rounded-sm focus:outline-none focus:border-gold transition-colors font-sans"
                        />
                      </div>

                      <div>
                        <label htmlFor="phone" className="block font-sans font-semibold text-dark mb-2">
                          Phone *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-dark/20 rounded-sm focus:outline-none focus:border-gold transition-colors font-sans"
                        />
                      </div>
                    </div>

                    {/* Project Type and Location */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="projectType" className="block font-sans font-semibold text-dark mb-2">
                          Project Type *
                        </label>
                        <select
                          id="projectType"
                          name="projectType"
                          required
                          value={formData.projectType}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-dark/20 rounded-sm focus:outline-none focus:border-gold transition-colors font-sans"
                        >
                          <option value="">Select a type</option>
                          <option value="Residential">Residential</option>
                          <option value="Commercial">Commercial</option>
                          <option value="Institutional">Institutional</option>
                          <option value="Interior Design">Interior Design</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="projectLocation" className="block font-sans font-semibold text-dark mb-2">
                          Project Location
                        </label>
                        <input
                          type="text"
                          id="projectLocation"
                          name="projectLocation"
                          value={formData.projectLocation}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-dark/20 rounded-sm focus:outline-none focus:border-gold transition-colors font-sans"
                        />
                      </div>
                    </div>

                    {/* Budget Range */}
                    <div>
                      <label htmlFor="budgetRange" className="block font-sans font-semibold text-dark mb-2">
                        Budget Range
                      </label>
                      <select
                        id="budgetRange"
                        name="budgetRange"
                        value={formData.budgetRange}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-dark/20 rounded-sm focus:outline-none focus:border-gold transition-colors font-sans"
                      >
                        <option value="">Select a range</option>
                        <option value="Under ₹25 Lakhs">Under ₹25 Lakhs</option>
                        <option value="₹25 - 50 Lakhs">₹25 - 50 Lakhs</option>
                        <option value="₹50 Lakhs - 1 Crore">₹50 Lakhs - 1 Crore</option>
                        <option value="₹1 - 5 Crores">₹1 - 5 Crores</option>
                        <option value="Above ₹5 Crores">Above ₹5 Crores</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="block font-sans font-semibold text-dark mb-2">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-dark/20 rounded-sm focus:outline-none focus:border-gold transition-colors font-sans resize-none"
                      ></textarea>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full md:w-auto px-8 py-4 bg-gold text-dark font-sans font-semibold rounded-sm hover:bg-gold/90 transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      Send Message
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
      <section className="py-20 bg-dark text-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-gold text-center mb-16">
            Frequently Asked Questions
          </h2>

          <div className="space-y-8">
            {[
              {
                question: "How do I start a project with Deepa Menon Planning Consultants?",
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
                  "We primarily serve Delhi NCR including Punjabi Bagh, but also take on projects across India based on scope and requirements.",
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
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-dark-light p-8 rounded-sm border border-gold/20"
              >
                <h3 className="font-serif text-xl font-semibold text-gold mb-3">
                  {faq.question}
                </h3>
                <p className="font-sans text-cream/90 leading-relaxed">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Contact CTA */}
      <section className="py-20 bg-gold text-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Prefer to Talk?</h2>
          <p className="font-sans text-lg mb-6 opacity-90">Call us directly for immediate assistance</p>
          <a
            href="tel:+919857607736"
            className="inline-block text-3xl md:text-4xl font-serif font-bold hover:underline"
          >
            +91-9857607736
          </a>
        </div>
      </section>
    </>
  );
}
