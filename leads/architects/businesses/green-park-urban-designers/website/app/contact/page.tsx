"use client";

import { Metadata } from "next";
import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";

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
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const faqs = [
    {
      question: "How do I start a project with Green Park Urban Designers?",
      answer: "Simply fill out the contact form or call us to schedule an initial consultation. We'll discuss your requirements, timeline, and budget to understand how we can help.",
    },
    {
      question: "Do you offer free consultations?",
      answer: "Yes, we offer a complimentary initial consultation to understand your project needs and explain our process and approach.",
    },
    {
      question: "What areas do you serve?",
      answer: "We primarily serve Delhi NCR including Mayur Vihar, but also take on projects across India based on scope and requirements.",
    },
    {
      question: "How long does a typical project take?",
      answer: "Project timelines vary based on scope and complexity. A residential project typically takes 8-12 months from design to completion, while larger commercial projects may take 18-24 months.",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-12 bg-gradient-to-br from-lavender-50 via-white to-lavender-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-lavender-900 mb-6">
              Let's Start a Conversation
            </h1>
            <p className="text-xl text-lavender-600 font-body">
              We'd love to hear about your project
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 bg-gradient-to-br from-lavender-50 to-white rounded-xl border border-lavender-200 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-lavender-600 to-violet rounded-lg flex items-center justify-center mx-auto mb-4">
                <MapPin className="text-white" size={24} />
              </div>
              <h3 className="font-heading font-bold text-lavender-900 mb-2">Visit Us</h3>
              <p className="text-lavender-600 font-body text-sm">
                Mayur Vihar<br />Delhi NCR, India
              </p>
            </div>

            <div className="p-6 bg-gradient-to-br from-lavender-50 to-white rounded-xl border border-lavender-200 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-lavender-600 to-violet rounded-lg flex items-center justify-center mx-auto mb-4">
                <Phone className="text-white" size={24} />
              </div>
              <h3 className="font-heading font-bold text-lavender-900 mb-2">Call Us</h3>
              <p className="text-lavender-600 font-body text-sm">
                +91-11-66234511<br />+91-7021965287
              </p>
            </div>

            <div className="p-6 bg-gradient-to-br from-lavender-50 to-white rounded-xl border border-lavender-200 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-lavender-600 to-violet rounded-lg flex items-center justify-center mx-auto mb-4">
                <Mail className="text-white" size={24} />
              </div>
              <h3 className="font-heading font-bold text-lavender-900 mb-2">Email Us</h3>
              <p className="text-lavender-600 font-body text-sm break-all">
                contact@greenparkurband@outlook.com
              </p>
            </div>

            <div className="p-6 bg-gradient-to-br from-lavender-50 to-white rounded-xl border border-lavender-200 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-lavender-600 to-violet rounded-lg flex items-center justify-center mx-auto mb-4">
                <Clock className="text-white" size={24} />
              </div>
              <h3 className="font-heading font-bold text-lavender-900 mb-2">Business Hours</h3>
              <p className="text-lavender-600 font-body text-sm">
                Mon-Fri: 10AM - 6PM<br />Sat: 10AM - 2PM
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-gradient-to-br from-lavender-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-lg border border-lavender-200">
              <h2 className="text-3xl font-heading font-bold text-lavender-900 mb-6">
                Send us a Message
              </h2>

              {submitted && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
                  <CheckCircle2 className="text-green-600 flex-shrink-0 mt-0.5" size={20} />
                  <div>
                    <div className="font-body font-semibold text-green-900 mb-1">Message Sent!</div>
                    <div className="text-sm text-green-700 font-body">
                      Thank you for reaching out! We've received your message and will contact you within 24 hours.
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-body font-semibold text-lavender-900 mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-lavender-300 rounded-lg focus:ring-2 focus:ring-violet focus:border-transparent outline-none transition-all duration-200 font-body"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-body font-semibold text-lavender-900 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-lavender-300 rounded-lg focus:ring-2 focus:ring-violet focus:border-transparent outline-none transition-all duration-200 font-body"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-body font-semibold text-lavender-900 mb-2">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-lavender-300 rounded-lg focus:ring-2 focus:ring-violet focus:border-transparent outline-none transition-all duration-200 font-body"
                      placeholder="+91 1234567890"
                    />
                  </div>

                  <div>
                    <label htmlFor="projectType" className="block text-sm font-body font-semibold text-lavender-900 mb-2">
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      required
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-lavender-300 rounded-lg focus:ring-2 focus:ring-violet focus:border-transparent outline-none transition-all duration-200 font-body"
                    >
                      <option value="">Select type</option>
                      <option value="residential">Residential</option>
                      <option value="commercial">Commercial</option>
                      <option value="institutional">Institutional</option>
                      <option value="interior">Interior Design</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="location" className="block text-sm font-body font-semibold text-lavender-900 mb-2">
                      Project Location
                    </label>
                    <input
                      type="text"
                      id="location"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-lavender-300 rounded-lg focus:ring-2 focus:ring-violet focus:border-transparent outline-none transition-all duration-200 font-body"
                      placeholder="City, State"
                    />
                  </div>

                  <div>
                    <label htmlFor="budget" className="block text-sm font-body font-semibold text-lavender-900 mb-2">
                      Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-lavender-300 rounded-lg focus:ring-2 focus:ring-violet focus:border-transparent outline-none transition-all duration-200 font-body"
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
                  <label htmlFor="message" className="block text-sm font-body font-semibold text-lavender-900 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className="w-full px-4 py-3 border border-lavender-300 rounded-lg focus:ring-2 focus:ring-violet focus:border-transparent outline-none transition-all duration-200 font-body resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-gradient-to-r from-lavender-600 to-violet text-white font-body font-semibold rounded-lg hover:shadow-2xl hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  Send Message
                  <Send size={20} />
                </button>
              </form>
            </div>

            {/* Map & Info */}
            <div className="space-y-8">
              {/* Map */}
              <div className="bg-white p-4 rounded-2xl shadow-lg border border-lavender-200 h-80">
                <div className="w-full h-full bg-gradient-to-br from-lavender-100 to-lavender-200 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="mx-auto mb-3 text-lavender-600" size={48} />
                    <p className="text-lavender-700 font-body">
                      Map Placeholder<br />
                      Mayur Vihar, Delhi NCR
                    </p>
                  </div>
                </div>
              </div>

              {/* Additional Info */}
              <div className="bg-gradient-to-br from-lavender-600 to-violet text-white p-8 rounded-2xl">
                <h3 className="text-2xl font-heading font-bold mb-4">Why Choose Us?</h3>
                <ul className="space-y-3 font-body">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="flex-shrink-0 mt-0.5" size={20} />
                    <span>13+ years of architectural excellence</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="flex-shrink-0 mt-0.5" size={20} />
                    <span>114+ successfully completed projects</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="flex-shrink-0 mt-0.5" size={20} />
                    <span>Award-winning design team</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="flex-shrink-0 mt-0.5" size={20} />
                    <span>Free initial consultation</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="flex-shrink-0 mt-0.5" size={20} />
                    <span>IGBC & IIA certified professionals</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-lavender-900 mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="p-6 bg-gradient-to-br from-lavender-50 to-white rounded-xl border border-lavender-200"
              >
                <h3 className="text-lg font-heading font-bold text-lavender-900 mb-3">
                  {faq.question}
                </h3>
                <p className="text-lavender-600 font-body leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-lavender-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-lavender-900 mb-4">
            Prefer to Talk?
          </h2>
          <p className="text-lg text-lavender-600 mb-6 font-body">
            Call us directly for immediate assistance
          </p>
          <a
            href="tel:+917021965287"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-lavender-600 to-violet text-white font-body font-semibold rounded-lg hover:shadow-2xl hover:scale-105 transition-all duration-200"
          >
            <Phone size={20} />
            +91-7021965287
          </a>
        </div>
      </section>
    </>
  );
}
