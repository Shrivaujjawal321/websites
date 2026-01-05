"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, Linkedin, Instagram, Facebook } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    location: '',
    budget: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const faqs = [
    {
      question: 'How do I start a project with Deepa Agarwal Construction Consultants?',
      answer: 'Simply fill out the contact form or call us to schedule an initial consultation. We\'ll discuss your requirements, timeline, and budget to understand how we can help.',
    },
    {
      question: 'Do you offer free consultations?',
      answer: 'Yes, we offer a complimentary initial consultation to understand your project needs and explain our process and approach.',
    },
    {
      question: 'What areas do you serve?',
      answer: 'We primarily serve Delhi NCR including Model Town, but also take on projects across India based on scope and requirements.',
    },
    {
      question: 'How long does a typical project take?',
      answer: 'Project timelines vary based on scope and complexity. A residential project typically takes 8-12 months from design to completion, while larger commercial projects may take 18-24 months.',
    },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-aubergine-900 to-aubergine-800 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="font-heading text-h1 font-bold mb-6">Let's Start a Conversation</h1>
            <p className="font-body text-h3 text-mauve-light">
              We'd love to hear about your project
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info & Form Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div>
                  <h2 className="font-heading text-h2 font-bold text-aubergine-900 mb-6">
                    Contact Information
                  </h2>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-aubergine-100 p-3 rounded-lg">
                      <MapPin size={24} className="text-aubergine-600" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-aubergine-900 mb-1">Address</h3>
                      <p className="font-body text-aubergine-700">
                        Model Town<br />
                        Delhi NCR, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-aubergine-100 p-3 rounded-lg">
                      <Phone size={24} className="text-aubergine-600" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-aubergine-900 mb-1">Phone</h3>
                      <p className="font-body text-aubergine-700">
                        Office: <a href="tel:+911196898324" className="hover:text-aubergine-600">+91-11-96898324</a><br />
                        Mobile: <a href="tel:+919878787639" className="hover:text-aubergine-600">+91-9878787639</a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-aubergine-100 p-3 rounded-lg">
                      <Mail size={24} className="text-aubergine-600" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-aubergine-900 mb-1">Email</h3>
                      <p className="font-body text-aubergine-700">
                        <a href="mailto:info@deepaagarwalcon.com" className="hover:text-aubergine-600">
                          info@deepaagarwalcon.com
                        </a><br />
                        <a href="mailto:projects@deepaagarwalconstructionconsultants.com" className="hover:text-aubergine-600 text-sm">
                          projects@deepaagarwalconstructionconsultants.com
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-aubergine-100 p-3 rounded-lg">
                      <Clock size={24} className="text-aubergine-600" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-aubergine-900 mb-1">Business Hours</h3>
                      <p className="font-body text-aubergine-700">
                        Monday - Friday: 10:00 AM - 6:00 PM<br />
                        Saturday: 10:00 AM - 2:00 PM<br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-6">
                  <h3 className="font-heading font-bold text-aubergine-900 mb-4">Follow Us</h3>
                  <div className="flex gap-4">
                    <a
                      href="https://linkedin.com/company/deepa-agarwal-construction-consultants"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-aubergine-100 hover:bg-aubergine-600 hover:text-white p-3 rounded-lg transition-colors"
                    >
                      <Linkedin size={24} />
                    </a>
                    <a
                      href="https://instagram.com/deepaagarwalconstructionconsultants"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-aubergine-100 hover:bg-aubergine-600 hover:text-white p-3 rounded-lg transition-colors"
                    >
                      <Instagram size={24} />
                    </a>
                    <a
                      href="https://facebook.com/deepaagarwalconstructionconsultants"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-aubergine-100 hover:bg-aubergine-600 hover:text-white p-3 rounded-lg transition-colors"
                    >
                      <Facebook size={24} />
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-aubergine-50 p-8 rounded-2xl"
              >
                <h2 className="font-heading text-h2 font-bold text-aubergine-900 mb-6">
                  Send us a Message
                </h2>

                {isSubmitted && (
                  <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
                    Thank you for reaching out! We've received your message and will contact you within 24 hours.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-body font-medium text-aubergine-900 mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-aubergine-200 focus:outline-none focus:ring-2 focus:ring-aubergine-500 font-body"
                      />
                    </div>

                    <div>
                      <label className="block font-body font-medium text-aubergine-900 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-aubergine-200 focus:outline-none focus:ring-2 focus:ring-aubergine-500 font-body"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-body font-medium text-aubergine-900 mb-2">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-aubergine-200 focus:outline-none focus:ring-2 focus:ring-aubergine-500 font-body"
                      />
                    </div>

                    <div>
                      <label className="block font-body font-medium text-aubergine-900 mb-2">
                        Project Type *
                      </label>
                      <select
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-aubergine-200 focus:outline-none focus:ring-2 focus:ring-aubergine-500 font-body"
                      >
                        <option value="">Select...</option>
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
                      <label className="block font-body font-medium text-aubergine-900 mb-2">
                        Project Location
                      </label>
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-aubergine-200 focus:outline-none focus:ring-2 focus:ring-aubergine-500 font-body"
                      />
                    </div>

                    <div>
                      <label className="block font-body font-medium text-aubergine-900 mb-2">
                        Budget Range
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-aubergine-200 focus:outline-none focus:ring-2 focus:ring-aubergine-500 font-body"
                      >
                        <option value="">Select...</option>
                        <option value="Under ₹25 Lakhs">Under ₹25 Lakhs</option>
                        <option value="₹25 - 50 Lakhs">₹25 - 50 Lakhs</option>
                        <option value="₹50 Lakhs - 1 Crore">₹50 Lakhs - 1 Crore</option>
                        <option value="₹1 - 5 Crores">₹1 - 5 Crores</option>
                        <option value="Above ₹5 Crores">Above ₹5 Crores</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-body font-medium text-aubergine-900 mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 rounded-lg border border-aubergine-200 focus:outline-none focus:ring-2 focus:ring-aubergine-500 font-body resize-none"
                    ></textarea>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-aubergine-600 hover:bg-aubergine-700 text-white px-8 py-4 rounded-full font-body font-bold text-lg flex items-center justify-center gap-2 transition-colors"
                  >
                    Send Message
                    <Send size={20} />
                  </motion.button>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-aubergine-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-h1 font-bold text-aubergine-900 mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow-md"
              >
                <h3 className="font-heading text-xl font-bold text-aubergine-900 mb-3">
                  {faq.question}
                </h3>
                <p className="font-body text-aubergine-700">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call CTA */}
      <section className="py-20 bg-gradient-to-r from-aubergine-800 to-aubergine-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-h1 font-bold mb-4">Prefer to Talk?</h2>
            <p className="font-body text-h3 text-mauve-light mb-6">
              Call us directly for immediate assistance
            </p>
            <a
              href="tel:+919878787639"
              className="inline-flex items-center gap-3 bg-white text-aubergine-900 hover:bg-aubergine-50 px-10 py-4 rounded-full font-body font-bold text-2xl transition-colors"
            >
              <Phone size={28} />
              +91-9878787639
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default ContactPage;
