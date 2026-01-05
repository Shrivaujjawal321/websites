"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Office Address",
    details: ["Premium Design Workshop", "Vasant Vihar", "Delhi NCR, India"],
  },
  {
    icon: Phone,
    title: "Phone",
    details: [
      { label: "Office", value: "+91-11-58614621", href: "tel:+911158614621" },
      { label: "Mobile", value: "+91-9984602011", href: "tel:+919984602011" },
    ],
  },
  {
    icon: Mail,
    title: "Email",
    details: [
      { label: "General Inquiries", value: "info@premiumdesignwo.com", href: "mailto:info@premiumdesignwo.com" },
      { label: "Projects", value: "projects@premiumdesignworkshop.com", href: "mailto:projects@premiumdesignworkshop.com" },
    ],
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: [
      "Monday - Friday: 10:00 AM - 6:00 PM",
      "Saturday: 10:00 AM - 2:00 PM",
      "Sunday: Closed",
    ],
  },
];

const faqs = [
  {
    question: "How do I start a project with Premium Design Workshop?",
    answer: "Simply fill out the contact form or call us to schedule an initial consultation. We'll discuss your requirements, timeline, and budget to understand how we can help.",
  },
  {
    question: "Do you offer free consultations?",
    answer: "Yes, we offer a complimentary initial consultation to understand your project needs and explain our process and approach.",
  },
  {
    question: "What areas do you serve?",
    answer: "We primarily serve Delhi NCR including Vasant Vihar, but also take on projects across India based on scope and requirements.",
  },
  {
    question: "How long does a typical project take?",
    answer: "Project timelines vary based on scope and complexity. A residential project typically takes 8-12 months from design to completion, while larger commercial projects may take 18-24 months.",
  },
];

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
    // In a real application, you would send this data to your backend
    console.log("Form submitted:", formData);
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-glaucous-dark to-glaucous-primary text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              Let&apos;s Start a Conversation
            </h1>
            <p className="font-body text-xl md:text-2xl text-glaucous-100">
              We&apos;d love to hear about your project
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-glaucous-50 rounded-2xl hover:shadow-lg transition-shadow"
              >
                <info.icon className="text-glaucous-primary mb-4" size={32} />
                <h3 className="font-heading text-xl font-bold text-glaucous-dark mb-3">
                  {info.title}
                </h3>
                <div className="space-y-2 font-body text-glaucous-600">
                  {info.details.map((detail, idx) => (
                    <div key={idx}>
                      {typeof detail === "string" ? (
                        <p>{detail}</p>
                      ) : (
                        <div>
                          <span className="font-medium text-glaucous-dark">
                            {detail.label}:
                          </span>{" "}
                          <a
                            href={detail.href}
                            className="text-glaucous-primary hover:text-glaucous-dark transition-colors"
                          >
                            {detail.value}
                          </a>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map Section */}
      <section className="py-20 bg-glaucous-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-heading text-4xl font-bold text-glaucous-dark mb-6">
                Send Us a Message
              </h2>
              <p className="font-body text-lg text-glaucous-600 mb-8">
                Fill out the form below and we&apos;ll get back to you within 24 hours.
              </p>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-8 bg-green-50 border-2 border-green-200 rounded-2xl text-center"
                >
                  <CheckCircle className="mx-auto mb-4 text-green-600" size={64} />
                  <h3 className="font-heading text-2xl font-bold text-green-800 mb-2">
                    Thank You!
                  </h3>
                  <p className="font-body text-green-700">
                    We&apos;ve received your message and will contact you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block font-body font-medium text-glaucous-dark mb-2"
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
                      className="w-full px-4 py-3 bg-white border-2 border-glaucous-200 rounded-lg focus:border-glaucous-primary focus:outline-none transition-colors font-body"
                      placeholder="Your full name"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="email"
                        className="block font-body font-medium text-glaucous-dark mb-2"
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
                        className="w-full px-4 py-3 bg-white border-2 border-glaucous-200 rounded-lg focus:border-glaucous-primary focus:outline-none transition-colors font-body"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block font-body font-medium text-glaucous-dark mb-2"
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
                        className="w-full px-4 py-3 bg-white border-2 border-glaucous-200 rounded-lg focus:border-glaucous-primary focus:outline-none transition-colors font-body"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="projectType"
                        className="block font-body font-medium text-glaucous-dark mb-2"
                      >
                        Project Type *
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        required
                        value={formData.projectType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white border-2 border-glaucous-200 rounded-lg focus:border-glaucous-primary focus:outline-none transition-colors font-body"
                      >
                        <option value="">Select type</option>
                        <option value="Residential">Residential</option>
                        <option value="Commercial">Commercial</option>
                        <option value="Institutional">Institutional</option>
                        <option value="Interior Design">Interior Design</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="location"
                        className="block font-body font-medium text-glaucous-dark mb-2"
                      >
                        Project Location
                      </label>
                      <input
                        type="text"
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white border-2 border-glaucous-200 rounded-lg focus:border-glaucous-primary focus:outline-none transition-colors font-body"
                        placeholder="City, Area"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="budget"
                      className="block font-body font-medium text-glaucous-dark mb-2"
                    >
                      Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border-2 border-glaucous-200 rounded-lg focus:border-glaucous-primary focus:outline-none transition-colors font-body"
                    >
                      <option value="">Select budget range</option>
                      <option value="Under 25L">Under ₹25 Lakhs</option>
                      <option value="25-50L">₹25 - 50 Lakhs</option>
                      <option value="50L-1Cr">₹50 Lakhs - 1 Crore</option>
                      <option value="1-5Cr">₹1 - 5 Crores</option>
                      <option value="Above 5Cr">Above ₹5 Crores</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block font-body font-medium text-glaucous-dark mb-2"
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
                      className="w-full px-4 py-3 bg-white border-2 border-glaucous-200 rounded-lg focus:border-glaucous-primary focus:outline-none transition-colors font-body resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-glaucous-primary text-white rounded-lg hover:bg-glaucous-dark transition-all duration-300 font-body font-bold text-lg shadow-lg hover:shadow-xl hover:-translate-y-1"
                  >
                    Send Message
                    <Send size={20} />
                  </button>
                </form>
              )}
            </motion.div>

            {/* Map & Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Map Placeholder */}
              <div className="aspect-[4/3] bg-glaucous-100 rounded-2xl overflow-hidden shadow-xl">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14015.076753425284!2d77.14771!3d28.56953!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1d6c3f3c3c3f%3A0x3f3c3c3f3c3c3c3c!2sVasant%20Vihar%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Office Location"
                />
              </div>

              {/* Quick Contact Card */}
              <div className="p-8 bg-gradient-to-br from-glaucous-primary to-glaucous-dark text-white rounded-2xl shadow-xl">
                <h3 className="font-heading text-2xl font-bold mb-4">
                  Prefer to Talk?
                </h3>
                <p className="font-body text-glaucous-100 mb-6">
                  Call us directly for immediate assistance
                </p>
                <a
                  href="tel:+919984602011"
                  className="inline-flex items-center gap-3 px-6 py-3 bg-white text-glaucous-primary rounded-lg hover:bg-glaucous-50 transition-colors font-body font-bold"
                >
                  <Phone size={20} />
                  +91-9984602011
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-glaucous-dark mb-4">
              Frequently Asked Questions
            </h2>
            <p className="font-body text-lg text-glaucous-600">
              Common questions about working with us
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-glaucous-50 rounded-2xl hover:shadow-lg transition-shadow"
              >
                <h3 className="font-heading text-xl font-bold text-glaucous-dark mb-3">
                  {faq.question}
                </h3>
                <p className="font-body text-glaucous-600 leading-relaxed">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-glaucous-dark to-glaucous-primary text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              Ready to Transform Your Space?
            </h2>
            <p className="font-body text-xl text-glaucous-100 mb-8">
              Let&apos;s discuss your vision and create something extraordinary together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+919984602011"
                className="inline-flex items-center justify-center gap-2 px-10 py-5 bg-white text-glaucous-primary rounded-lg hover:bg-glaucous-50 transition-all duration-300 font-body font-bold text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1"
              >
                <Phone size={20} />
                Call Now
              </a>
              <a
                href="mailto:info@premiumdesignwo.com"
                className="inline-flex items-center justify-center gap-2 px-10 py-5 bg-glaucous-600 text-white rounded-lg hover:bg-glaucous-700 transition-all duration-300 font-body font-bold text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1"
              >
                <Mail size={20} />
                Email Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
