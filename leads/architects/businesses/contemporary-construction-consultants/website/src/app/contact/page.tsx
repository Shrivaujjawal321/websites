'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import AnimatedGrid from '@/components/ui/AnimatedGrid';
import CanvasReveal from '@/components/ui/CanvasReveal';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    projectLocation: '',
    budgetRange: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Handle form submission logic here
    console.log('Form submitted:', formData);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: '📍',
      title: 'Office Address',
      content: ['Contemporary Construction Consultants', 'Chanakyapuri', 'Delhi NCR, India'],
    },
    {
      icon: '📞',
      title: 'Phone',
      content: ['Office: +91-11-78486813', 'Mobile: +91-8865335511'],
      links: ['tel:+911178486813', 'tel:+918865335511'],
    },
    {
      icon: '✉️',
      title: 'Email',
      content: ['info@contemporarycon.com', 'projects@contemporaryconstructionconsultants.com'],
      links: [
        'mailto:info@contemporarycon.com',
        'mailto:projects@contemporaryconstructionconsultants.com',
      ],
    },
    {
      icon: '🕐',
      title: 'Business Hours',
      content: ['Monday - Friday: 10:00 AM - 6:00 PM', 'Saturday: 10:00 AM - 2:00 PM', 'Sunday: Closed'],
    },
  ];

  const faqs = [
    {
      question: 'How do I start a project with Contemporary Construction Consultants?',
      answer:
        "Simply fill out the contact form or call us to schedule an initial consultation. We'll discuss your requirements, timeline, and budget to understand how we can help.",
    },
    {
      question: 'Do you offer free consultations?',
      answer:
        'Yes, we offer a complimentary initial consultation to understand your project needs and explain our process and approach.',
    },
    {
      question: 'What areas do you serve?',
      answer:
        'We primarily serve Delhi NCR including Chanakyapuri, but also take on projects across India based on scope and requirements.',
    },
    {
      question: 'How long does a typical project take?',
      answer:
        'Project timelines vary based on scope and complexity. A residential project typically takes 8-12 months from design to completion, while larger commercial projects may take 18-24 months.',
    },
  ];

  return (
    <div className="page-transition">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <AnimatedGrid className="opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-900 to-primary/10" />
        <div className="absolute inset-0 noise-texture" />

        <div className="relative z-10 container mx-auto px-6 lg:px-12 pt-32 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-block mb-6 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-primary font-body text-sm tracking-wider uppercase"
            >
              Get In Touch
            </motion.span>

            <h1 className="font-heading text-6xl md:text-7xl lg:text-8xl mb-6">
              Let's Start a
              <span className="block gradient-text">Conversation</span>
            </h1>

            <p className="text-xl md:text-2xl text-white/70 font-body">
              We'd love to hear about your project
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="section relative">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <CanvasReveal revealFrom="left">
              <Card gradient className="p-8 md:p-10">
                {!isSubmitted ? (
                  <>
                    <h2 className="font-heading text-3xl md:text-4xl mb-6">Send Us a Message</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-sm font-body font-semibold mb-2"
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
                          className="w-full px-4 py-3 bg-dark-900 border border-dark-700 rounded-lg focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-white font-body transition-all"
                          placeholder="Your full name"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label
                            htmlFor="email"
                            className="block text-sm font-body font-semibold mb-2"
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
                            className="w-full px-4 py-3 bg-dark-900 border border-dark-700 rounded-lg focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-white font-body transition-all"
                            placeholder="your@email.com"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="phone"
                            className="block text-sm font-body font-semibold mb-2"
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
                            className="w-full px-4 py-3 bg-dark-900 border border-dark-700 rounded-lg focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-white font-body transition-all"
                            placeholder="+91-XXXXXXXXXX"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label
                            htmlFor="projectType"
                            className="block text-sm font-body font-semibold mb-2"
                          >
                            Project Type *
                          </label>
                          <select
                            id="projectType"
                            name="projectType"
                            required
                            value={formData.projectType}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-dark-900 border border-dark-700 rounded-lg focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-white font-body transition-all"
                          >
                            <option value="">Select type</option>
                            <option value="residential">Residential</option>
                            <option value="commercial">Commercial</option>
                            <option value="institutional">Institutional</option>
                            <option value="interior">Interior Design</option>
                            <option value="other">Other</option>
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="budgetRange"
                            className="block text-sm font-body font-semibold mb-2"
                          >
                            Budget Range
                          </label>
                          <select
                            id="budgetRange"
                            name="budgetRange"
                            value={formData.budgetRange}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-dark-900 border border-dark-700 rounded-lg focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-white font-body transition-all"
                          >
                            <option value="">Select range</option>
                            <option value="under-25">Under ₹25 Lakhs</option>
                            <option value="25-50">₹25 - 50 Lakhs</option>
                            <option value="50-100">₹50 Lakhs - 1 Crore</option>
                            <option value="1-5">₹1 - 5 Crores</option>
                            <option value="above-5">Above ₹5 Crores</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="projectLocation"
                          className="block text-sm font-body font-semibold mb-2"
                        >
                          Project Location
                        </label>
                        <input
                          type="text"
                          id="projectLocation"
                          name="projectLocation"
                          value={formData.projectLocation}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-dark-900 border border-dark-700 rounded-lg focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-white font-body transition-all"
                          placeholder="City or area"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="message"
                          className="block text-sm font-body font-semibold mb-2"
                        >
                          Message *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={5}
                          value={formData.message}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-dark-900 border border-dark-700 rounded-lg focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-white font-body transition-all resize-none"
                          placeholder="Tell us about your project..."
                        />
                      </div>

                      <Button type="submit" className="w-full" size="lg">
                        Send Message
                      </Button>
                    </form>
                  </>
                ) : (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
                      <span className="text-5xl">✓</span>
                    </div>
                    <h3 className="font-heading text-3xl mb-4">Thank You!</h3>
                    <p className="text-white/70 font-body mb-6">
                      We've received your message and will contact you within 24 hours.
                    </p>
                    <Button onClick={() => setIsSubmitted(false)} variant="outline">
                      Send Another Message
                    </Button>
                  </div>
                )}
              </Card>
            </CanvasReveal>

            {/* Contact Information */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card gradient className="p-6">
                    <div className="flex items-start">
                      <div className="text-4xl mr-4">{info.icon}</div>
                      <div>
                        <h3 className="font-heading text-xl mb-3">{info.title}</h3>
                        <div className="space-y-1">
                          {info.content.map((line, i) => (
                            <p key={i} className="text-white/70 font-body">
                              {info.links && info.links[i] ? (
                                <a
                                  href={info.links[i]}
                                  className="hover:text-primary transition-colors"
                                >
                                  {line}
                                </a>
                              ) : (
                                line
                              )}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}

              {/* Quick CTA */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <Card gradient className="p-8 text-center">
                  <h3 className="font-heading text-2xl mb-4">Prefer to Talk?</h3>
                  <p className="text-white/70 font-body mb-6">
                    Call us directly for immediate assistance
                  </p>
                  <a
                    href="tel:+918865335511"
                    className="inline-flex items-center justify-center text-3xl font-heading gradient-text hover:scale-105 transition-transform"
                  >
                    +91-8865335511
                  </a>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section relative overflow-hidden">
        <AnimatedGrid className="opacity-20" gridSize={60} />

        <div className="container relative z-10">
          <div className="section-header">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-heading text-5xl md:text-6xl mb-4"
            >
              Frequently Asked Questions
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card gradient className="h-full p-6">
                  <h3 className="font-heading text-xl mb-3">{faq.question}</h3>
                  <p className="text-white/70 font-body leading-relaxed">{faq.answer}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section relative">
        <div className="container">
          <CanvasReveal revealFrom="bottom">
            <Card gradient className="overflow-hidden">
              <div className="relative h-[400px] bg-dark-800">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">🗺️</div>
                    <p className="text-white/60 font-body">
                      Map Location: Chanakyapuri, Delhi NCR
                    </p>
                    <p className="text-white/40 font-body text-sm mt-2">
                      (Google Maps integration placeholder)
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </CanvasReveal>
        </div>
      </section>
    </div>
  );
}
