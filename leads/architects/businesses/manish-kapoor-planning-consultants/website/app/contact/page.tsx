"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from "lucide-react";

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
    }, 3000);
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
      question: "How do I start a project with Manish Kapoor Planning Consultants?",
      answer: "Simply fill out the contact form or call us to schedule an initial consultation. We'll discuss your requirements, timeline, and budget to understand how we can help.",
    },
    {
      question: "Do you offer free consultations?",
      answer: "Yes, we offer a complimentary initial consultation to understand your project needs and explain our process and approach.",
    },
    {
      question: "What areas do you serve?",
      answer: "We primarily serve Delhi NCR including Vasant Kunj, but also take on projects across India based on scope and requirements.",
    },
    {
      question: "How long does a typical project take?",
      answer: "Project timelines vary based on scope and complexity. A residential project typically takes 8-12 months from design to completion, while larger commercial projects may take 18-24 months.",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-cerulean-600 to-cerulean-800 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.2),transparent_50%)]" />
        </div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="font-arvo text-5xl md:text-6xl font-bold text-white mb-6">
            Let&apos;s Start a Conversation
          </h1>
          <p className="font-lato text-xl text-cerulean-50 max-w-3xl mx-auto">
            We&apos;d love to hear about your project
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="font-arvo text-3xl font-bold text-gray-900 mb-8">
                Get in Touch
              </h2>

              <div className="space-y-6 mb-12">
                <div className="flex items-start gap-4 p-6 bg-cerulean-50 rounded-xl">
                  <MapPin className="h-6 w-6 text-cerulean-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-arvo text-lg font-bold text-gray-900 mb-1">
                      Office Address
                    </h3>
                    <p className="font-lato text-gray-700">
                      Manish Kapoor Planning Consultants<br />
                      Vasant Kunj<br />
                      Delhi NCR, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-cerulean-50 rounded-xl">
                  <Phone className="h-6 w-6 text-cerulean-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-arvo text-lg font-bold text-gray-900 mb-1">
                      Phone
                    </h3>
                    <p className="font-lato text-gray-700">
                      <strong>Office:</strong> +91-11-45853658<br />
                      <strong>Mobile:</strong> +91-7091522575
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-cerulean-50 rounded-xl">
                  <Mail className="h-6 w-6 text-cerulean-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-arvo text-lg font-bold text-gray-900 mb-1">
                      Email
                    </h3>
                    <p className="font-lato text-gray-700">
                      <strong>General Inquiries:</strong><br />
                      <a
                        href="mailto:contact@manishkapoorpla@rediffmail.com"
                        className="text-cerulean-600 hover:text-cerulean-700 transition-colors"
                      >
                        contact@manishkapoorpla@rediffmail.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-cerulean-50 rounded-xl">
                  <Clock className="h-6 w-6 text-cerulean-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-arvo text-lg font-bold text-gray-900 mb-1">
                      Business Hours
                    </h3>
                    <p className="font-lato text-gray-700">
                      Monday - Friday: 10:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 2:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Contact */}
              <div className="bg-gradient-to-br from-cerulean-600 to-cerulean-700 p-8 rounded-2xl text-white">
                <h3 className="font-arvo text-2xl font-bold mb-4">
                  Prefer to Talk?
                </h3>
                <p className="font-lato text-cerulean-50 mb-6">
                  Call us directly for immediate assistance
                </p>
                <a
                  href="tel:+917091522575"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-cerulean-600 font-lato font-bold rounded-lg hover:bg-cerulean-50 transition-all duration-200 shadow-lg"
                >
                  <Phone className="h-5 w-5" />
                  +91-7091522575
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="font-arvo text-3xl font-bold text-gray-900 mb-8">
                Send Us a Message
              </h2>

              {submitted ? (
                <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-8 text-center">
                  <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                  <h3 className="font-arvo text-2xl font-bold text-gray-900 mb-2">
                    Thank You!
                  </h3>
                  <p className="font-lato text-gray-700">
                    We&apos;ve received your message and will contact you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block font-lato font-semibold text-gray-700 mb-2"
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
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-cerulean-600 focus:outline-none transition-colors font-lato"
                      placeholder="Your full name"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="email"
                        className="block font-lato font-semibold text-gray-700 mb-2"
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
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-cerulean-600 focus:outline-none transition-colors font-lato"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block font-lato font-semibold text-gray-700 mb-2"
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
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-cerulean-600 focus:outline-none transition-colors font-lato"
                        placeholder="+91-XXXXXXXXXX"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="projectType"
                        className="block font-lato font-semibold text-gray-700 mb-2"
                      >
                        Project Type *
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        required
                        value={formData.projectType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-cerulean-600 focus:outline-none transition-colors font-lato bg-white"
                      >
                        <option value="">Select project type</option>
                        <option value="residential">Residential</option>
                        <option value="commercial">Commercial</option>
                        <option value="institutional">Institutional</option>
                        <option value="interior">Interior Design</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="budget"
                        className="block font-lato font-semibold text-gray-700 mb-2"
                      >
                        Budget Range
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-cerulean-600 focus:outline-none transition-colors font-lato bg-white"
                      >
                        <option value="">Select budget range</option>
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
                      htmlFor="location"
                      className="block font-lato font-semibold text-gray-700 mb-2"
                    >
                      Project Location
                    </label>
                    <input
                      type="text"
                      id="location"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-cerulean-600 focus:outline-none transition-colors font-lato"
                      placeholder="City, State"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block font-lato font-semibold text-gray-700 mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-cerulean-600 focus:outline-none transition-colors font-lato resize-none"
                      placeholder="Tell us about your project requirements..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-cerulean-600 text-white font-lato font-bold text-lg rounded-lg hover:bg-cerulean-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                  >
                    Send Message
                    <Send className="h-5 w-5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-arvo text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="font-lato text-lg text-gray-600">
              Quick answers to common questions
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <h3 className="font-arvo text-xl font-bold text-gray-900 mb-3">
                  {faq.question}
                </h3>
                <p className="font-lato text-gray-700 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-arvo text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Visit Our Office
            </h2>
            <p className="font-lato text-lg text-gray-600">
              Located in the heart of Vasant Kunj, Delhi NCR
            </p>
          </div>

          <div className="bg-cerulean-100 rounded-2xl overflow-hidden shadow-2xl h-96 flex items-center justify-center">
            <div className="text-center p-8">
              <MapPin className="h-16 w-16 text-cerulean-600 mx-auto mb-4" />
              <p className="font-arvo text-xl font-bold text-gray-900 mb-2">
                Vasant Kunj, Delhi NCR
              </p>
              <p className="font-lato text-gray-600">
                Map integration available in production
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
