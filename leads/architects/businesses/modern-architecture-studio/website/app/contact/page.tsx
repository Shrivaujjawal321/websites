"use client";

import type { Metadata } from "next";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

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

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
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

  const faqs = [
    {
      question: "How do I start a project with Modern Architecture Studio?",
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
        "We primarily serve Delhi NCR including Karol Bagh, but also take on projects across India based on scope and requirements.",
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
    <div className="min-h-screen bg-dark">
      {/* Hero Section */}
      <section className="relative py-24 bg-dark-light border-b border-amber/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-white mb-6">
            Let's Start a Conversation
          </h1>
          <p className="font-body text-xl text-gray-400 max-w-2xl mx-auto">
            We'd love to hear about your project
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="font-heading text-3xl font-bold text-white mb-8">
                Contact Information
              </h2>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-amber to-gold rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-dark" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-white mb-1">
                      Office Address
                    </h3>
                    <p className="font-body text-gray-400">
                      Modern Architecture Studio
                      <br />
                      Karol Bagh
                      <br />
                      Delhi NCR, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-amber to-gold rounded-lg flex items-center justify-center">
                    <Phone className="w-6 h-6 text-dark" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-white mb-1">Phone</h3>
                    <p className="font-body text-gray-400">
                      Office: +91-11-24555665
                      <br />
                      Mobile: +91-8813288293
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-amber to-gold rounded-lg flex items-center justify-center">
                    <Mail className="w-6 h-6 text-dark" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-white mb-1">Email</h3>
                    <p className="font-body text-gray-400">
                      General: info@modernarchitect.com
                      <br />
                      Projects: projects@modernarchitecturestudio.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-amber to-gold rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-dark" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-white mb-1">
                      Business Hours
                    </h3>
                    <p className="font-body text-gray-400">
                      Monday - Friday: 10:00 AM - 6:00 PM
                      <br />
                      Saturday: 10:00 AM - 2:00 PM
                      <br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              {/* Call to Action */}
              <div className="mt-12 p-8 bg-gradient-to-r from-amber to-gold rounded-lg">
                <h3 className="font-heading text-2xl font-bold text-dark mb-4">Prefer to Talk?</h3>
                <p className="font-body text-dark/80 mb-4">
                  Call us directly for immediate assistance
                </p>
                <a
                  href="tel:+918813288293"
                  className="inline-flex items-center justify-center px-6 py-3 bg-dark text-amber font-body font-bold rounded-lg hover:bg-dark-light transition-all duration-300"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  +91-8813288293
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-dark-light border border-amber/20 rounded-lg p-8">
                <h2 className="font-heading text-3xl font-bold text-white mb-6">
                  Send Us a Message
                </h2>

                {submitted ? (
                  <div className="p-6 bg-amber/10 border border-amber/30 rounded-lg">
                    <p className="font-body text-amber text-center">
                      Thank you for reaching out! We've received your message and will contact you
                      within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block font-body text-sm font-bold text-white mb-2"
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
                        className="w-full px-4 py-3 bg-dark border border-amber/20 rounded-lg text-white font-body focus:outline-none focus:border-amber transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block font-body text-sm font-bold text-white mb-2"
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
                        className="w-full px-4 py-3 bg-dark border border-amber/20 rounded-lg text-white font-body focus:outline-none focus:border-amber transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block font-body text-sm font-bold text-white mb-2"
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
                        className="w-full px-4 py-3 bg-dark border border-amber/20 rounded-lg text-white font-body focus:outline-none focus:border-amber transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="projectType"
                        className="block font-body text-sm font-bold text-white mb-2"
                      >
                        Project Type *
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        required
                        value={formData.projectType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-dark border border-amber/20 rounded-lg text-white font-body focus:outline-none focus:border-amber transition-colors"
                      >
                        <option value="">Select a type</option>
                        <option value="residential">Residential</option>
                        <option value="commercial">Commercial</option>
                        <option value="institutional">Institutional</option>
                        <option value="interior">Interior Design</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="projectLocation"
                        className="block font-body text-sm font-bold text-white mb-2"
                      >
                        Project Location
                      </label>
                      <input
                        type="text"
                        id="projectLocation"
                        name="projectLocation"
                        value={formData.projectLocation}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-dark border border-amber/20 rounded-lg text-white font-body focus:outline-none focus:border-amber transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="budgetRange"
                        className="block font-body text-sm font-bold text-white mb-2"
                      >
                        Budget Range
                      </label>
                      <select
                        id="budgetRange"
                        name="budgetRange"
                        value={formData.budgetRange}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-dark border border-amber/20 rounded-lg text-white font-body focus:outline-none focus:border-amber transition-colors"
                      >
                        <option value="">Select a range</option>
                        <option value="under-25">Under ₹25 Lakhs</option>
                        <option value="25-50">₹25 - 50 Lakhs</option>
                        <option value="50-100">₹50 Lakhs - 1 Crore</option>
                        <option value="100-500">₹1 - 5 Crores</option>
                        <option value="above-500">Above ₹5 Crores</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block font-body text-sm font-bold text-white mb-2"
                      >
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-dark border border-amber/20 rounded-lg text-white font-body focus:outline-none focus:border-amber transition-colors resize-none"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center px-6 py-4 bg-gradient-to-r from-amber to-gold text-dark font-body font-bold rounded-lg hover:shadow-lg hover:shadow-amber/50 transition-all duration-300"
                    >
                      Send Message
                      <Send className="w-5 h-5 ml-2" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-dark-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-12 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="p-6 bg-dark border border-amber/20 rounded-lg hover:border-amber/60 transition-all duration-300"
              >
                <h3 className="font-heading text-xl font-bold text-white mb-3">{faq.question}</h3>
                <p className="font-body text-gray-400 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section Placeholder */}
      <section className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-4xl font-bold text-white mb-8 text-center">
            Visit Our Office
          </h2>
          <div className="w-full h-96 bg-dark-light border border-amber/20 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-amber mx-auto mb-4" />
              <p className="font-body text-gray-400">
                Karol Bagh, Delhi NCR, India
                <br />
                <span className="text-sm">Map integration available in production</span>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
