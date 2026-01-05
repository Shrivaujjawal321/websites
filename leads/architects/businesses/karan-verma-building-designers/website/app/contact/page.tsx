"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";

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
    // Handle form submission here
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
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-dark via-dark-900 to-dark-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-aleo text-5xl md:text-6xl font-bold mb-6">
            Let's Start a Conversation
          </h1>
          <p className="font-mukta text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            We'd love to hear about your project
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="font-aleo text-3xl font-bold text-dark mb-8">
                Get in Touch
              </h2>

              <div className="space-y-6 mb-10">
                <div className="flex gap-4">
                  <div className="bg-vermillion/10 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-vermillion" size={24} />
                  </div>
                  <div>
                    <h3 className="font-aleo text-lg font-bold text-dark mb-1">
                      Office Address
                    </h3>
                    <p className="font-mukta text-gray-600">
                      Karan Verma Building Designers<br />
                      Shahdara<br />
                      Delhi NCR, India
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="bg-vermillion/10 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="text-vermillion" size={24} />
                  </div>
                  <div>
                    <h3 className="font-aleo text-lg font-bold text-dark mb-1">
                      Phone
                    </h3>
                    <p className="font-mukta text-gray-600">
                      Office: <a href="tel:+911199259167" className="text-vermillion hover:underline">+91-11-99259167</a><br />
                      Mobile: <a href="tel:+919993496717" className="text-vermillion hover:underline">+91-9993496717</a>
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="bg-vermillion/10 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="text-vermillion" size={24} />
                  </div>
                  <div>
                    <h3 className="font-aleo text-lg font-bold text-dark mb-1">
                      Email
                    </h3>
                    <p className="font-mukta text-gray-600">
                      General: <a href="mailto:contact@karanvermabuild@yahoo.com" className="text-vermillion hover:underline break-all">contact@karanvermabuild@yahoo.com</a><br />
                      Projects: <a href="mailto:projects@karanvermabuildingdesigners.com" className="text-vermillion hover:underline">projects@karanvermabuildingdesigners.com</a>
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="bg-vermillion/10 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="text-vermillion" size={24} />
                  </div>
                  <div>
                    <h3 className="font-aleo text-lg font-bold text-dark mb-1">
                      Business Hours
                    </h3>
                    <p className="font-mukta text-gray-600">
                      Monday - Friday: 10:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 2:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-gray-300 h-64 rounded-lg flex items-center justify-center">
                <p className="font-mukta text-gray-600">
                  Google Maps Integration
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h2 className="font-aleo text-3xl font-bold text-dark mb-6">
                Send Us a Message
              </h2>

              {submitted && (
                <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg mb-6">
                  <p className="font-mukta">
                    Thank you for reaching out! We've received your message and will contact you within 24 hours.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block font-mukta font-semibold text-dark mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-vermillion focus:border-transparent font-mukta"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block font-mukta font-semibold text-dark mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-vermillion focus:border-transparent font-mukta"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block font-mukta font-semibold text-dark mb-2">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-vermillion focus:border-transparent font-mukta"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="projectType" className="block font-mukta font-semibold text-dark mb-2">
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      required
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-vermillion focus:border-transparent font-mukta"
                    >
                      <option value="">Select Type</option>
                      <option value="residential">Residential</option>
                      <option value="commercial">Commercial</option>
                      <option value="institutional">Institutional</option>
                      <option value="interior">Interior Design</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="location" className="block font-mukta font-semibold text-dark mb-2">
                      Project Location
                    </label>
                    <input
                      type="text"
                      id="location"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-vermillion focus:border-transparent font-mukta"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="budget" className="block font-mukta font-semibold text-dark mb-2">
                    Budget Range
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-vermillion focus:border-transparent font-mukta"
                  >
                    <option value="">Select Range</option>
                    <option value="under-25">Under ₹25 Lakhs</option>
                    <option value="25-50">₹25 - 50 Lakhs</option>
                    <option value="50-100">₹50 Lakhs - 1 Crore</option>
                    <option value="1-5">₹1 - 5 Crores</option>
                    <option value="above-5">Above ₹5 Crores</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block font-mukta font-semibold text-dark mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-vermillion focus:border-transparent font-mukta resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-vermillion hover:bg-vermillion-600 text-white px-8 py-4 rounded-md font-mukta font-bold text-lg transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
                >
                  Send Message
                  <Send size={20} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-aleo text-4xl font-bold text-dark mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "How do I start a project with Karan Verma Building Designers?",
                answer: "Simply fill out the contact form or call us to schedule an initial consultation. We'll discuss your requirements, timeline, and budget to understand how we can help.",
              },
              {
                question: "Do you offer free consultations?",
                answer: "Yes, we offer a complimentary initial consultation to understand your project needs and explain our process and approach.",
              },
              {
                question: "What areas do you serve?",
                answer: "We primarily serve Delhi NCR including Shahdara, but also take on projects across India based on scope and requirements.",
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
              <div key={index} className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-aleo text-xl font-bold text-dark mb-3">
                  {faq.question}
                </h3>
                <p className="font-mukta text-gray-700 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call Now Section */}
      <section className="py-16 bg-gradient-to-br from-vermillion to-tomato text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-aleo text-3xl md:text-4xl font-bold mb-4">
            Prefer to Talk?
          </h2>
          <p className="font-mukta text-xl mb-6 text-white/90">
            Call us directly for immediate assistance
          </p>
          <a
            href="tel:+919993496717"
            className="inline-flex items-center bg-white text-vermillion hover:bg-gray-100 px-10 py-4 rounded-md font-mukta font-bold text-2xl transition-all transform hover:scale-105 shadow-xl"
          >
            <Phone className="mr-3" size={28} />
            +91-9993496717
          </a>
        </div>
      </section>
    </>
  );
}
