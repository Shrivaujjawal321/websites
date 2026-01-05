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

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        projectType: "",
        location: "",
        budget: "",
        message: "",
      });

      // Reset success message after 5 seconds
      setTimeout(() => setSubmitStatus("idle"), 5000);
    }, 1500);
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
      question: "How do I start a project with Greater Kailash Design Workshop?",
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
    {
      question: "What information should I prepare for the first meeting?",
      answer: "It's helpful to have your site details, approximate budget, timeline expectations, and any reference images or ideas you'd like to share.",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-dark-500 to-dark-500/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Let&apos;s Start a Conversation
          </h1>
          <p className="text-xl text-mustard-500 max-w-3xl mx-auto">
            We&apos;d love to hear about your project
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-20 bg-dark-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-white mb-6">Contact Information</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-mustard-500 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-white font-semibold mb-1">Office Address</h3>
                      <p className="text-white/70">
                        Greater Kailash Design Workshop<br />
                        Defence Colony<br />
                        Delhi NCR, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone className="w-6 h-6 text-mustard-500 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-white font-semibold mb-1">Phone</h3>
                      <p className="text-white/70">
                        Office: <a href="tel:+911137333629" className="hover:text-mustard-500 transition-colors">+91-11-37333629</a><br />
                        Mobile: <a href="tel:+918791243760" className="hover:text-mustard-500 transition-colors">+91-8791243760</a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Mail className="w-6 h-6 text-mustard-500 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-white font-semibold mb-1">Email</h3>
                      <p className="text-white/70">
                        <a href="mailto:contact@greaterkailashd@hotmail.com" className="hover:text-mustard-500 transition-colors">
                          contact@greaterkailashd@hotmail.com
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Clock className="w-6 h-6 text-mustard-500 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-white font-semibold mb-1">Business Hours</h3>
                      <p className="text-white/70">
                        Monday - Friday: 10:00 AM - 6:00 PM<br />
                        Saturday: 10:00 AM - 2:00 PM<br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct Call CTA */}
              <div className="p-6 bg-gradient-to-br from-mustard-500/10 to-transparent border border-mustard-500/20 rounded-xl">
                <h3 className="text-xl font-bold text-white mb-2">Prefer to Talk?</h3>
                <p className="text-white/70 mb-4">Call us directly for immediate assistance</p>
                <a
                  href="tel:+918791243760"
                  className="inline-flex items-center gap-2 text-mustard-500 font-semibold hover:text-ochre-500 transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  +91-8791243760
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-dark-500 border border-mustard-500/20 rounded-xl p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Send us a Message</h2>

                {submitStatus === "success" && (
                  <div className="mb-6 p-4 bg-mustard-500/10 border border-mustard-500/30 rounded-lg">
                    <p className="text-mustard-500">
                      Thank you for reaching out! We&apos;ve received your message and will contact you within 24 hours.
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-white/80 mb-2 text-sm font-medium">
                        Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-dark-500 border border-mustard-500/30 rounded-lg text-white placeholder-white/40 focus:border-mustard-500 focus:outline-none focus:ring-1 focus:ring-mustard-500 transition-colors"
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-white/80 mb-2 text-sm font-medium">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-dark-500 border border-mustard-500/30 rounded-lg text-white placeholder-white/40 focus:border-mustard-500 focus:outline-none focus:ring-1 focus:ring-mustard-500 transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-white/80 mb-2 text-sm font-medium">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-dark-500 border border-mustard-500/30 rounded-lg text-white placeholder-white/40 focus:border-mustard-500 focus:outline-none focus:ring-1 focus:ring-mustard-500 transition-colors"
                        placeholder="+91-XXXXXXXXXX"
                      />
                    </div>

                    <div>
                      <label htmlFor="projectType" className="block text-white/80 mb-2 text-sm font-medium">
                        Project Type *
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        required
                        value={formData.projectType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-dark-500 border border-mustard-500/30 rounded-lg text-white focus:border-mustard-500 focus:outline-none focus:ring-1 focus:ring-mustard-500 transition-colors"
                      >
                        <option value="">Select project type</option>
                        <option value="residential">Residential</option>
                        <option value="commercial">Commercial</option>
                        <option value="institutional">Institutional</option>
                        <option value="interior">Interior Design</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="location" className="block text-white/80 mb-2 text-sm font-medium">
                        Project Location
                      </label>
                      <input
                        type="text"
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-dark-500 border border-mustard-500/30 rounded-lg text-white placeholder-white/40 focus:border-mustard-500 focus:outline-none focus:ring-1 focus:ring-mustard-500 transition-colors"
                        placeholder="City, State"
                      />
                    </div>

                    <div>
                      <label htmlFor="budget" className="block text-white/80 mb-2 text-sm font-medium">
                        Budget Range
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-dark-500 border border-mustard-500/30 rounded-lg text-white focus:border-mustard-500 focus:outline-none focus:ring-1 focus:ring-mustard-500 transition-colors"
                      >
                        <option value="">Select budget range</option>
                        <option value="under-25">Under ₹25 Lakhs</option>
                        <option value="25-50">₹25 - 50 Lakhs</option>
                        <option value="50-100">₹50 Lakhs - 1 Crore</option>
                        <option value="100-500">₹1 - 5 Crores</option>
                        <option value="above-500">Above ₹5 Crores</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-white/80 mb-2 text-sm font-medium">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-dark-500 border border-mustard-500/30 rounded-lg text-white placeholder-white/40 focus:border-mustard-500 focus:outline-none focus:ring-1 focus:ring-mustard-500 transition-colors resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full md:w-auto px-8 py-4 bg-mustard-500 text-dark-500 font-semibold rounded-lg hover:bg-ochre-500 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>Sending...</>
                    ) : (
                      <>
                        Send Message
                        <Send className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-dark-500/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="p-6 bg-dark-500 border border-mustard-500/20 rounded-xl"
              >
                <h3 className="text-xl font-bold text-mustard-500 mb-3">
                  {faq.question}
                </h3>
                <p className="text-white/70 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
