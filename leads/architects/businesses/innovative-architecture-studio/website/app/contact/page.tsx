"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";

export default function Contact() {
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
    // Handle form submission here
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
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
      question: "How do I start a project with Innovative Architecture Studio?",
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
        "We primarily serve Delhi NCR including Janakpuri, but also take on projects across India based on scope and requirements.",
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
    <main>
      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-b from-sand-light to-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-taupe">
              Let's Start a Conversation
            </h1>
            <p className="text-xl md:text-2xl font-body text-taupe/70">
              We'd love to hear about your project
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info & Form Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-3xl font-heading font-bold text-taupe mb-8">
                  Contact Information
                </h2>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-sand rounded-lg flex items-center justify-center">
                      <MapPin className="text-taupe" size={20} />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-taupe mb-1">
                        Office Address
                      </h3>
                      <p className="font-body text-taupe/70">
                        Innovative Architecture Studio<br />
                        Janakpuri<br />
                        Delhi NCR, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-sand rounded-lg flex items-center justify-center">
                      <Phone className="text-taupe" size={20} />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-taupe mb-1">Phone</h3>
                      <p className="font-body text-taupe/70">
                        Office:{" "}
                        <a
                          href="tel:+911189728459"
                          className="hover:text-sand transition-colors"
                        >
                          +91-11-89728459
                        </a>
                        <br />
                        Mobile:{" "}
                        <a
                          href="tel:+917027482638"
                          className="hover:text-sand transition-colors"
                        >
                          +91-7027482638
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-sand rounded-lg flex items-center justify-center">
                      <Mail className="text-taupe" size={20} />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-taupe mb-1">Email</h3>
                      <p className="font-body text-taupe/70">
                        <a
                          href="mailto:contact@innovativearchi@gmail.com"
                          className="hover:text-sand transition-colors break-all"
                        >
                          contact@innovativearchi@gmail.com
                        </a>
                        <br />
                        <a
                          href="mailto:projects@innovativearchitecturestudio.com"
                          className="hover:text-sand transition-colors break-all"
                        >
                          projects@innovativearchitecturestudio.com
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-sand rounded-lg flex items-center justify-center">
                      <Clock className="text-taupe" size={20} />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-taupe mb-1">
                        Business Hours
                      </h3>
                      <p className="font-body text-taupe/70">
                        Monday - Friday: 10:00 AM - 6:00 PM<br />
                        Saturday: 10:00 AM - 2:00 PM<br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Call to Action */}
              <div className="p-6 bg-sand rounded-lg">
                <h3 className="font-heading font-bold text-taupe mb-2">
                  Prefer to Talk?
                </h3>
                <p className="font-body text-taupe/80 mb-4">
                  Call us directly for immediate assistance
                </p>
                <a
                  href="tel:+917027482638"
                  className="text-2xl font-heading font-bold text-taupe hover:text-taupe-dark transition-colors"
                >
                  +91-7027482638
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="bg-sand-light rounded-2xl p-8 border border-sand">
                <h2 className="text-3xl font-heading font-bold text-taupe mb-8">
                  Send us a Message
                </h2>

                {isSubmitted ? (
                  <div className="p-6 bg-sand rounded-lg border-2 border-taupe">
                    <p className="font-body text-taupe text-center">
                      Thank you for reaching out! We've received your message and will
                      contact you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="name"
                          className="block font-body font-bold text-taupe mb-2"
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
                          className="w-full px-4 py-3 rounded-lg border border-sand bg-white text-taupe font-body focus:outline-none focus:border-sand-dark"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block font-body font-bold text-taupe mb-2"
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
                          className="w-full px-4 py-3 rounded-lg border border-sand bg-white text-taupe font-body focus:outline-none focus:border-sand-dark"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="phone"
                          className="block font-body font-bold text-taupe mb-2"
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
                          className="w-full px-4 py-3 rounded-lg border border-sand bg-white text-taupe font-body focus:outline-none focus:border-sand-dark"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="projectType"
                          className="block font-body font-bold text-taupe mb-2"
                        >
                          Project Type *
                        </label>
                        <select
                          id="projectType"
                          name="projectType"
                          required
                          value={formData.projectType}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-sand bg-white text-taupe font-body focus:outline-none focus:border-sand-dark"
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
                        <label
                          htmlFor="projectLocation"
                          className="block font-body font-bold text-taupe mb-2"
                        >
                          Project Location
                        </label>
                        <input
                          type="text"
                          id="projectLocation"
                          name="projectLocation"
                          value={formData.projectLocation}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-sand bg-white text-taupe font-body focus:outline-none focus:border-sand-dark"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="budgetRange"
                          className="block font-body font-bold text-taupe mb-2"
                        >
                          Budget Range
                        </label>
                        <select
                          id="budgetRange"
                          name="budgetRange"
                          value={formData.budgetRange}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-sand bg-white text-taupe font-body focus:outline-none focus:border-sand-dark"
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
                      <label
                        htmlFor="message"
                        className="block font-body font-bold text-taupe mb-2"
                      >
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={6}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-sand bg-white text-taupe font-body focus:outline-none focus:border-sand-dark resize-none"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full md:w-auto px-8 py-4 bg-taupe hover:bg-taupe-light transition-all duration-300 rounded-lg text-sand-light font-body font-bold shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center gap-2"
                    >
                      Send Message
                      <Send size={20} />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-32 bg-sand-light">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-taupe text-center mb-16">
              Frequently Asked Questions
            </h2>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg p-6 border border-sand"
                >
                  <h3 className="text-xl font-heading font-bold text-taupe mb-3">
                    {faq.question}
                  </h3>
                  <p className="font-body text-taupe/80 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
