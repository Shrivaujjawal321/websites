"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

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
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        projectType: "",
        location: "",
        budget: "",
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
      <section className="pt-32 pb-16 bg-gradient-to-b from-khaki/30 to-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-libre text-4xl md:text-5xl lg:text-6xl font-bold text-olive mb-6">
            Let's Start a Conversation
          </h1>
          <p className="font-rubik text-lg md:text-xl text-olive/80 max-w-3xl mx-auto">
            We'd love to hear about your project
          </p>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-20 bg-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-8">
              <div>
                <h2 className="font-libre text-2xl font-bold text-olive mb-6">
                  Contact Information
                </h2>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <MapPin className="w-6 h-6 text-olive flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-rubik font-semibold text-olive mb-1">Office Address</h3>
                      <p className="font-rubik text-olive/70">
                        Dwarka Interior Architects
                        <br />
                        Mayur Vihar
                        <br />
                        Delhi NCR, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Phone className="w-6 h-6 text-olive flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-rubik font-semibold text-olive mb-1">Phone</h3>
                      <p className="font-rubik text-olive/70">
                        Office: +91-11-26915361
                        <br />
                        Mobile: +91-7025374757
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Mail className="w-6 h-6 text-olive flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-rubik font-semibold text-olive mb-1">Email</h3>
                      <p className="font-rubik text-olive/70">
                        General: contact@dwarkainteriora@gmail.com
                        <br />
                        Projects: projects@dwarkainteriorarchitects.com
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Clock className="w-6 h-6 text-olive flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-rubik font-semibold text-olive mb-1">Business Hours</h3>
                      <p className="font-rubik text-olive/70">
                        Monday - Friday: 10:00 AM - 6:00 PM
                        <br />
                        Saturday: 10:00 AM - 2:00 PM
                        <br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Call CTA */}
              <div className="bg-olive text-beige rounded-lg p-6">
                <h3 className="font-libre text-xl font-bold mb-2">Prefer to Talk?</h3>
                <p className="font-rubik text-beige/80 mb-4">
                  Call us directly for immediate assistance
                </p>
                <a
                  href="tel:+917025374757"
                  className="inline-block font-rubik font-bold text-2xl hover:text-beige/80 transition-colors"
                >
                  +91-7025374757
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg p-8 shadow-sm">
                <h2 className="font-libre text-2xl font-bold text-olive mb-6">
                  Send Us a Message
                </h2>

                {submitted ? (
                  <div className="bg-olive/10 border-2 border-olive/30 rounded-lg p-8 text-center">
                    <div className="w-16 h-16 bg-olive rounded-full flex items-center justify-center mx-auto mb-4">
                      <Send className="w-8 h-8 text-beige" />
                    </div>
                    <h3 className="font-libre text-xl font-bold text-olive mb-2">
                      Thank You for Reaching Out!
                    </h3>
                    <p className="font-rubik text-olive/70">
                      We've received your message and will contact you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block font-rubik font-medium text-olive mb-2">
                          Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border-2 border-olive/20 rounded-md focus:border-olive focus:outline-none font-rubik"
                          placeholder="Your full name"
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="block font-rubik font-medium text-olive mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border-2 border-olive/20 rounded-md focus:border-olive focus:outline-none font-rubik"
                          placeholder="your.email@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="phone" className="block font-rubik font-medium text-olive mb-2">
                          Phone *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border-2 border-olive/20 rounded-md focus:border-olive focus:outline-none font-rubik"
                          placeholder="+91-XXXXXXXXXX"
                        />
                      </div>

                      <div>
                        <label htmlFor="projectType" className="block font-rubik font-medium text-olive mb-2">
                          Project Type *
                        </label>
                        <select
                          id="projectType"
                          name="projectType"
                          required
                          value={formData.projectType}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border-2 border-olive/20 rounded-md focus:border-olive focus:outline-none font-rubik"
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
                        <label htmlFor="location" className="block font-rubik font-medium text-olive mb-2">
                          Project Location
                        </label>
                        <input
                          type="text"
                          id="location"
                          name="location"
                          value={formData.location}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border-2 border-olive/20 rounded-md focus:border-olive focus:outline-none font-rubik"
                          placeholder="City, State"
                        />
                      </div>

                      <div>
                        <label htmlFor="budget" className="block font-rubik font-medium text-olive mb-2">
                          Budget Range
                        </label>
                        <select
                          id="budget"
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border-2 border-olive/20 rounded-md focus:border-olive focus:outline-none font-rubik"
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
                      <label htmlFor="message" className="block font-rubik font-medium text-olive mb-2">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        rows={6}
                        className="w-full px-4 py-3 border-2 border-olive/20 rounded-md focus:border-olive focus:outline-none font-rubik resize-none"
                        placeholder="Tell us about your project..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full px-8 py-4 bg-olive text-beige hover:bg-olive/90 transition duration-200 rounded-md font-rubik font-medium text-lg"
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-khaki/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-libre text-3xl md:text-4xl font-bold text-olive text-center mb-12">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            {[
              {
                question: "How do I start a project with Dwarka Interior Architects?",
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
              {
                question: "What information should I prepare for the first meeting?",
                answer:
                  "It's helpful to have your site details, approximate budget, timeline expectations, and any reference images or ideas you'd like to share.",
              },
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="font-libre text-lg font-bold text-olive mb-3">{faq.question}</h3>
                <p className="font-rubik text-olive/70">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
