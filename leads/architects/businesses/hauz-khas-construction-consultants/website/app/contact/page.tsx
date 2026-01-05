"use client";

import { motion } from "framer-motion";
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
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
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
      question: "How do I start a project with Hauz Khas Construction Consultants?",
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
        "We primarily serve Delhi NCR including Rohini, but also take on projects across India based on scope and requirements.",
    },
    {
      question: "How long does a typical project take?",
      answer:
        "Project timelines vary based on scope and complexity. A residential project typically takes 8-12 months from design to completion, while larger commercial projects may take 18-24 months.",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-cream">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-dark mb-6">
              Let's Start a Conversation
            </h1>
            <p className="text-xl text-dark/70 font-body">
              We'd love to hear about your project
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info & Form Section */}
      <section className="py-20 bg-ivory">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark mb-8">
                Get in Touch
              </h2>

              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-dark text-cream p-3 rounded-lg mr-4">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-dark mb-1">Office Address</h3>
                    <p className="text-dark/70 font-body">
                      Hauz Khas Construction Consultants
                      <br />
                      Rohini
                      <br />
                      Delhi NCR, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-dark text-cream p-3 rounded-lg mr-4">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-dark mb-1">Phone</h3>
                    <p className="text-dark/70 font-body">
                      Office:{" "}
                      <a href="tel:+911167865104" className="hover:text-dark transition-colors">
                        +91-11-67865104
                      </a>
                    </p>
                    <p className="text-dark/70 font-body">
                      Mobile:{" "}
                      <a href="tel:+918770860208" className="hover:text-dark transition-colors">
                        +91-8770860208
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-dark text-cream p-3 rounded-lg mr-4">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-dark mb-1">Email</h3>
                    <p className="text-dark/70 font-body">
                      <a
                        href="mailto:contact@hauzkhasconstru@yahoo.com"
                        className="hover:text-dark transition-colors"
                      >
                        contact@hauzkhasconstru@yahoo.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-dark text-cream p-3 rounded-lg mr-4">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-dark mb-1">Business Hours</h3>
                    <p className="text-dark/70 font-body">Monday - Friday: 10:00 AM - 6:00 PM</p>
                    <p className="text-dark/70 font-body">Saturday: 10:00 AM - 2:00 PM</p>
                    <p className="text-dark/70 font-body">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-cream p-8 rounded-lg border border-dark/10"
            >
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="bg-dark text-cream w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send size={32} />
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-dark mb-2">
                    Thank You!
                  </h3>
                  <p className="text-dark/70 font-body">
                    We've received your message and will contact you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-dark font-body font-semibold mb-2"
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
                      className="w-full px-4 py-3 bg-ivory border border-dark/20 rounded-md focus:outline-none focus:border-dark transition-colors font-body"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-dark font-body font-semibold mb-2"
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
                      className="w-full px-4 py-3 bg-ivory border border-dark/20 rounded-md focus:outline-none focus:border-dark transition-colors font-body"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-dark font-body font-semibold mb-2"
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
                      className="w-full px-4 py-3 bg-ivory border border-dark/20 rounded-md focus:outline-none focus:border-dark transition-colors font-body"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="projectType"
                      className="block text-dark font-body font-semibold mb-2"
                    >
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      required
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-ivory border border-dark/20 rounded-md focus:outline-none focus:border-dark transition-colors font-body"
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
                      htmlFor="location"
                      className="block text-dark font-body font-semibold mb-2"
                    >
                      Project Location
                    </label>
                    <input
                      type="text"
                      id="location"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-ivory border border-dark/20 rounded-md focus:outline-none focus:border-dark transition-colors font-body"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="budget"
                      className="block text-dark font-body font-semibold mb-2"
                    >
                      Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-ivory border border-dark/20 rounded-md focus:outline-none focus:border-dark transition-colors font-body"
                    >
                      <option value="">Select a range</option>
                      <option value="under-25">Under ₹25 Lakhs</option>
                      <option value="25-50">₹25 - 50 Lakhs</option>
                      <option value="50-100">₹50 Lakhs - 1 Crore</option>
                      <option value="1-5">₹1 - 5 Crores</option>
                      <option value="above-5">Above ₹5 Crores</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-dark font-body font-semibold mb-2"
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
                      className="w-full px-4 py-3 bg-ivory border border-dark/20 rounded-md focus:outline-none focus:border-dark transition-colors font-body resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-dark text-cream px-6 py-4 rounded-md font-body font-semibold hover:bg-dark/90 transition-all duration-300 flex items-center justify-center group"
                  >
                    Send Message
                    <Send className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-dark mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-ivory p-6 rounded-lg border border-dark/10"
              >
                <h3 className="text-xl font-heading font-bold text-dark mb-3">
                  {faq.question}
                </h3>
                <p className="text-dark/70 font-body leading-relaxed">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-dark text-cream">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Prefer to Talk?
            </h2>
            <p className="text-xl text-cream/70 font-body mb-8">
              Call us directly for immediate assistance
            </p>
            <a
              href="tel:+918770860208"
              className="text-5xl font-heading font-bold hover:text-cream/80 transition-colors inline-block"
            >
              +91-8770860208
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
