"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";

export default function Contact() {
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
      question: "How do I start a project with Defence Colony Urban Designers?",
      answer: "Simply fill out the contact form or call us to schedule an initial consultation. We'll discuss your requirements, timeline, and budget to understand how we can help.",
    },
    {
      question: "Do you offer free consultations?",
      answer: "Yes, we offer a complimentary initial consultation to understand your project needs and explain our process and approach.",
    },
    {
      question: "What areas do you serve?",
      answer: "We primarily serve Delhi NCR including Connaught Place, but also take on projects across India based on scope and requirements.",
    },
    {
      question: "How long does a typical project take?",
      answer: "Project timelines vary based on scope and complexity. A residential project typically takes 8-12 months from design to completion, while larger commercial projects may take 18-24 months.",
    },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-slate-purple-800 to-slate-purple-900 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 font-sora">
            Let's Start a Conversation
          </h1>
          <p className="text-xl md:text-2xl text-slate-purple-200 max-w-3xl mx-auto font-mulish">
            We'd love to hear about your project
          </p>
        </div>
      </section>

      {/* Contact Info & Form Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-slate-purple-800 mb-6 font-sora">
                  Contact Information
                </h2>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-slate-purple to-amethyst rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-purple-800 mb-1 font-sora">
                        Office Address
                      </h3>
                      <p className="text-slate-purple-600 font-mulish">
                        Defence Colony Urban Designers<br />
                        Connaught Place<br />
                        Delhi NCR, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-slate-purple to-amethyst rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-purple-800 mb-1 font-sora">
                        Phone
                      </h3>
                      <p className="text-slate-purple-600 font-mulish">
                        Office: +91-11-69785577<br />
                        Mobile: +91-8849036576
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-slate-purple to-amethyst rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-purple-800 mb-1 font-sora">
                        Email
                      </h3>
                      <p className="text-slate-purple-600 font-mulish break-all">
                        contact@defencecolonyur@rediffmail.com
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-slate-purple to-amethyst rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-purple-800 mb-1 font-sora">
                        Business Hours
                      </h3>
                      <p className="text-slate-purple-600 font-mulish">
                        Monday - Friday: 10:00 AM - 6:00 PM<br />
                        Saturday: 10:00 AM - 2:00 PM<br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-slate-purple-50 to-white p-6 rounded-xl border border-slate-purple-200">
                <h3 className="text-xl font-semibold text-slate-purple-800 mb-3 font-sora">
                  Prefer to Talk?
                </h3>
                <p className="text-slate-purple-600 mb-4 font-mulish">
                  Call us directly for immediate assistance
                </p>
                <a
                  href="tel:+918849036576"
                  className="inline-block px-6 py-3 bg-slate-purple text-white rounded-lg font-mulish font-semibold hover:bg-slate-purple-700 transition-colors"
                >
                  +91-8849036576
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="bg-gradient-to-br from-slate-purple-50 to-white p-8 rounded-2xl border border-slate-purple-200 shadow-lg">
                <h2 className="text-3xl font-bold text-slate-purple-800 mb-6 font-sora">
                  Send Us a Message
                </h2>

                {submitted && (
                  <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-green-800 font-mulish">
                      Thank you for reaching out! We've received your message and will contact you within 24 hours.
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-slate-purple-700 font-semibold mb-2 font-mulish">
                        Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-slate-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amethyst font-mulish"
                        placeholder="Your full name"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-purple-700 font-semibold mb-2 font-mulish">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-slate-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amethyst font-mulish"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-slate-purple-700 font-semibold mb-2 font-mulish">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-slate-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amethyst font-mulish"
                        placeholder="+91-XXXXXXXXXX"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-purple-700 font-semibold mb-2 font-mulish">
                        Project Type *
                      </label>
                      <select
                        name="projectType"
                        required
                        value={formData.projectType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-slate-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amethyst font-mulish"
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
                      <label className="block text-slate-purple-700 font-semibold mb-2 font-mulish">
                        Project Location
                      </label>
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-slate-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amethyst font-mulish"
                        placeholder="City, State"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-purple-700 font-semibold mb-2 font-mulish">
                        Budget Range
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-slate-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amethyst font-mulish"
                      >
                        <option value="">Select range</option>
                        <option value="under-25">Under ₹25 Lakhs</option>
                        <option value="25-50">₹25 - 50 Lakhs</option>
                        <option value="50-100">₹50 Lakhs - 1 Crore</option>
                        <option value="100-500">₹1 - 5 Crores</option>
                        <option value="above-500">Above ₹5 Crores</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-purple-700 font-semibold mb-2 font-mulish">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-slate-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amethyst font-mulish"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-gradient-to-r from-slate-purple to-amethyst text-white rounded-lg font-mulish font-semibold text-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <span>Send Message</span>
                    <Send size={20} />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-slate-purple-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-purple-800 mb-4 font-sora">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md border border-slate-purple-100"
              >
                <h3 className="text-xl font-semibold text-slate-purple-800 mb-3 font-sora">
                  {faq.question}
                </h3>
                <p className="text-slate-purple-700 font-mulish">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section Placeholder */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-slate-purple-100 rounded-2xl h-96 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="text-slate-purple-600 mx-auto mb-4" size={64} />
              <p className="text-slate-purple-700 font-mulish text-lg">
                Map showing office location in Connaught Place, Delhi NCR
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
