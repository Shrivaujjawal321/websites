"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, Linkedin, Instagram, Facebook } from "lucide-react";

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

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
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
      question: "How do I start a project with Meera Arora Design & Build?",
      answer: "Simply fill out the contact form or call us to schedule an initial consultation. We'll discuss your requirements, timeline, and budget to understand how we can help.",
    },
    {
      question: "Do you offer free consultations?",
      answer: "Yes, we offer a complimentary initial consultation to understand your project needs and explain our process and approach.",
    },
    {
      question: "What areas do you serve?",
      answer: "We primarily serve Delhi NCR including Defence Colony, but also take on projects across India based on scope and requirements.",
    },
    {
      question: "How long does a typical project take?",
      answer: "Project timelines vary based on scope and complexity. A residential project typically takes 8-12 months from design to completion, while larger commercial projects may take 18-24 months.",
    },
  ];

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="min-h-[50vh] flex items-center justify-center bg-gradient-to-b from-wisteria-dark to-wisteria-dark/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-wisteria-light mb-6">
            Let's Start a Conversation
          </h1>
          <p className="text-xl md:text-2xl text-wisteria-light/90">
            We'd love to hear about your project
          </p>
        </div>
      </section>

      {/* Contact Form and Info Section */}
      <section className="py-20 bg-wisteria-dark/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-wisteria-dark/60 backdrop-blur-sm border border-wisteria-primary/20 rounded-2xl p-8">
              <h2 className="text-3xl font-heading font-bold text-wisteria-primary mb-6">
                Send Us a Message
              </h2>

              {isSubmitted ? (
                <div className="bg-wisteria-primary/20 border border-wisteria-primary rounded-lg p-6 text-center">
                  <p className="text-wisteria-light text-lg">
                    Thank you for reaching out! We've received your message and will contact you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-wisteria-light mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-wisteria-dark/40 border border-wisteria-primary/20 rounded-lg text-wisteria-light focus:outline-none focus:border-wisteria-primary transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="email" className="block text-wisteria-light mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-wisteria-dark/40 border border-wisteria-primary/20 rounded-lg text-wisteria-light focus:outline-none focus:border-wisteria-primary transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-wisteria-light mb-2">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-wisteria-dark/40 border border-wisteria-primary/20 rounded-lg text-wisteria-light focus:outline-none focus:border-wisteria-primary transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="projectType" className="block text-wisteria-light mb-2">
                        Project Type *
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-wisteria-dark/40 border border-wisteria-primary/20 rounded-lg text-wisteria-light focus:outline-none focus:border-wisteria-primary transition-colors"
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
                      <label htmlFor="budget" className="block text-wisteria-light mb-2">
                        Budget Range
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-wisteria-dark/40 border border-wisteria-primary/20 rounded-lg text-wisteria-light focus:outline-none focus:border-wisteria-primary transition-colors"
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
                    <label htmlFor="location" className="block text-wisteria-light mb-2">
                      Project Location
                    </label>
                    <input
                      type="text"
                      id="location"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-wisteria-dark/40 border border-wisteria-primary/20 rounded-lg text-wisteria-light focus:outline-none focus:border-wisteria-primary transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-wisteria-light mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 bg-wisteria-dark/40 border border-wisteria-primary/20 rounded-lg text-wisteria-light focus:outline-none focus:border-wisteria-primary transition-colors resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-wisteria-primary hover:bg-wisteria-deep text-wisteria-dark px-6 py-4 rounded-lg font-body font-semibold text-lg transition-all hover:scale-[1.02] flex items-center justify-center gap-2 shadow-lg shadow-wisteria-primary/50"
                  >
                    Send Message
                    <Send size={20} />
                  </button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              {/* Office Address */}
              <div className="bg-wisteria-dark/60 backdrop-blur-sm border border-wisteria-primary/20 rounded-2xl p-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="bg-wisteria-primary/10 p-3 rounded-lg">
                    <MapPin className="text-wisteria-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-bold text-wisteria-light mb-2">
                      Office Address
                    </h3>
                    <p className="text-wisteria-light/70">
                      Defence Colony<br />
                      Delhi NCR, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 mb-6">
                  <div className="bg-wisteria-primary/10 p-3 rounded-lg">
                    <Phone className="text-wisteria-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-bold text-wisteria-light mb-2">
                      Phone
                    </h3>
                    <p className="text-wisteria-light/70">
                      Office: <a href="tel:+911187928753" className="hover:text-wisteria-primary transition-colors">+91-11-87928753</a><br />
                      Mobile: <a href="tel:+918860007523" className="hover:text-wisteria-primary transition-colors">+91-8860007523</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 mb-6">
                  <div className="bg-wisteria-primary/10 p-3 rounded-lg">
                    <Mail className="text-wisteria-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-bold text-wisteria-light mb-2">
                      Email
                    </h3>
                    <p className="text-wisteria-light/70">
                      <a href="mailto:contact@meeraaroradesig@yahoo.com" className="hover:text-wisteria-primary transition-colors break-all">
                        contact@meeraaroradesig@yahoo.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-wisteria-primary/10 p-3 rounded-lg">
                    <Clock className="text-wisteria-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-bold text-wisteria-light mb-2">
                      Business Hours
                    </h3>
                    <p className="text-wisteria-light/70">
                      Monday - Friday: 10:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 2:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-wisteria-dark/60 backdrop-blur-sm border border-wisteria-primary/20 rounded-2xl p-8">
                <h3 className="text-xl font-heading font-bold text-wisteria-light mb-4">
                  Connect With Us
                </h3>
                <div className="flex gap-4">
                  <a
                    href="https://linkedin.com/company/meera-arora-design---build"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-wisteria-primary/10 p-3 rounded-lg hover:bg-wisteria-primary/20 transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="text-wisteria-primary" size={24} />
                  </a>
                  <a
                    href="https://instagram.com/meeraaroradesignbuild"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-wisteria-primary/10 p-3 rounded-lg hover:bg-wisteria-primary/20 transition-colors"
                    aria-label="Instagram"
                  >
                    <Instagram className="text-wisteria-primary" size={24} />
                  </a>
                  <a
                    href="https://facebook.com/meeraaroradesignbuild"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-wisteria-primary/10 p-3 rounded-lg hover:bg-wisteria-primary/20 transition-colors"
                    aria-label="Facebook"
                  >
                    <Facebook className="text-wisteria-primary" size={24} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-b from-wisteria-dark/60 to-wisteria-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-wisteria-primary mb-12 text-center">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-wisteria-dark/60 backdrop-blur-sm border border-wisteria-primary/20 rounded-xl p-6"
              >
                <h3 className="text-xl font-heading font-bold text-wisteria-light mb-3">
                  {faq.question}
                </h3>
                <p className="text-wisteria-light/70">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-wisteria-dark/80 border-t border-wisteria-primary/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-wisteria-primary mb-6">
            Prefer to Talk?
          </h2>
          <p className="text-xl text-wisteria-light/80 mb-8">
            Call us directly for immediate assistance
          </p>
          <a
            href="tel:+918860007523"
            className="inline-block bg-wisteria-primary hover:bg-wisteria-deep text-wisteria-dark px-8 py-4 rounded-full font-body font-semibold text-lg transition-all hover:scale-105 shadow-lg shadow-wisteria-primary/50"
          >
            +91-8860007523
          </a>
        </div>
      </section>
    </main>
  );
}
