"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { useState } from "react";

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

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // In a real application, you would send the form data to a server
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

  const contactInfo = [
    {
      icon: MapPin,
      title: "Office Address",
      details: ["Deepa Menon Space Designers", "Noida Sector 18", "Delhi NCR, India"],
    },
    {
      icon: Phone,
      title: "Phone",
      details: ["Office: +91-11-47316397", "Mobile: +91-8835365881"],
    },
    {
      icon: Mail,
      title: "Email",
      details: ["General: info@deepamenonspace.com", "Projects: projects@deepamenonspacedesigners.com"],
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Mon - Fri: 10:00 AM - 6:00 PM", "Sat: 10:00 AM - 2:00 PM", "Sun: Closed"],
    },
  ];

  const faqs = [
    {
      question: "How do I start a project with Deepa Menon Space Designers?",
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
        "We primarily serve Delhi NCR including Noida Sector 18, but also take on projects across India based on scope and requirements.",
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
      <section className="pt-32 pb-20 bg-gradient-to-b from-moss-50 to-cream">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-bitter text-5xl md:text-7xl font-bold text-moss-800 mb-6">
              Let's Start a Conversation
            </h1>
            <p className="font-karla text-xl md:text-2xl text-moss-600 max-w-3xl mx-auto">
              We'd love to hear about your project
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-lg border border-moss/10"
            >
              <h2 className="font-bitter text-3xl font-bold text-moss-800 mb-6">
                Send Us a Message
              </h2>

              {isSubmitted ? (
                <div className="bg-moss-50 border border-moss-200 rounded-xl p-6 text-center">
                  <div className="text-moss-700 text-5xl mb-4">✓</div>
                  <h3 className="font-bitter text-xl font-bold text-moss-800 mb-2">
                    Thank You!
                  </h3>
                  <p className="font-karla text-moss-600">
                    We've received your message and will contact you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="font-karla text-moss-700 font-semibold block mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-moss-200 focus:border-moss-500 focus:ring-2 focus:ring-moss-200 outline-none transition-all font-karla"
                      placeholder="Your full name"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="font-karla text-moss-700 font-semibold block mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-moss-200 focus:border-moss-500 focus:ring-2 focus:ring-moss-200 outline-none transition-all font-karla"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div>
                      <label className="font-karla text-moss-700 font-semibold block mb-2">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-moss-200 focus:border-moss-500 focus:ring-2 focus:ring-moss-200 outline-none transition-all font-karla"
                        placeholder="+91-"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="font-karla text-moss-700 font-semibold block mb-2">
                        Project Type *
                      </label>
                      <select
                        name="projectType"
                        required
                        value={formData.projectType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-moss-200 focus:border-moss-500 focus:ring-2 focus:ring-moss-200 outline-none transition-all font-karla"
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
                      <label className="font-karla text-moss-700 font-semibold block mb-2">
                        Budget Range
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-moss-200 focus:border-moss-500 focus:ring-2 focus:ring-moss-200 outline-none transition-all font-karla"
                      >
                        <option value="">Select range</option>
                        <option value="Under ₹25 Lakhs">Under ₹25 Lakhs</option>
                        <option value="₹25 - 50 Lakhs">₹25 - 50 Lakhs</option>
                        <option value="₹50 Lakhs - 1 Crore">₹50 Lakhs - 1 Crore</option>
                        <option value="₹1 - 5 Crores">₹1 - 5 Crores</option>
                        <option value="Above ₹5 Crores">Above ₹5 Crores</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="font-karla text-moss-700 font-semibold block mb-2">
                      Project Location
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-moss-200 focus:border-moss-500 focus:ring-2 focus:ring-moss-200 outline-none transition-all font-karla"
                      placeholder="City, State"
                    />
                  </div>

                  <div>
                    <label className="font-karla text-moss-700 font-semibold block mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg border border-moss-200 focus:border-moss-500 focus:ring-2 focus:ring-moss-200 outline-none transition-all font-karla resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-moss hover:bg-moss-700 text-cream font-karla text-lg py-6"
                  >
                    <Send size={20} className="mr-2" />
                    Send Message
                  </Button>
                </form>
              )}
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {contactInfo.map((item, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-2xl shadow-lg border border-moss/10"
                >
                  <div className="flex items-start">
                    <div className="bg-moss-100 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 mr-4">
                      <item.icon className="text-moss-700" size={24} />
                    </div>
                    <div>
                      <h3 className="font-bitter text-xl font-bold text-moss-800 mb-2">
                        {item.title}
                      </h3>
                      {item.details.map((detail, i) => (
                        <p key={i} className="font-karla text-moss-600">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              ))}

              {/* Quick Call */}
              <div className="bg-earth-700 text-cream p-8 rounded-2xl text-center">
                <Phone className="mx-auto mb-4" size={48} />
                <h3 className="font-bitter text-2xl font-bold mb-2">Prefer to Talk?</h3>
                <p className="font-karla mb-4">Call us directly for immediate assistance</p>
                <a
                  href="tel:+918835365881"
                  className="font-bitter text-3xl font-bold hover:text-cream/80 transition-colors"
                >
                  +91-8835365881
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-moss-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-bitter text-4xl md:text-5xl font-bold text-moss-800 mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl border border-moss/10"
              >
                <h3 className="font-bitter text-xl font-bold text-moss-800 mb-3">
                  {faq.question}
                </h3>
                <p className="font-karla text-moss-600">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto"
          >
            <div className="bg-moss-50 rounded-2xl overflow-hidden border border-moss/10 h-96 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="text-moss-600 mx-auto mb-4" size={48} />
                <p className="font-bitter text-2xl font-bold text-moss-800 mb-2">
                  Visit Our Office
                </p>
                <p className="font-karla text-moss-600">
                  Noida Sector 18, Delhi NCR
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
