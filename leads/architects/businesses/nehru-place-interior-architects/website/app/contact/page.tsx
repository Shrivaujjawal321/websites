"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, Linkedin, Facebook, Instagram } from "lucide-react";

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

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
    }, 3000);
  };

  const faqs = [
    {
      question: "How do I start a project with Nehru Place Interior Architects?",
      answer: "Simply fill out the contact form or call us to schedule an initial consultation. We'll discuss your requirements, timeline, and budget to understand how we can help.",
    },
    {
      question: "Do you offer free consultations?",
      answer: "Yes, we offer a complimentary initial consultation to understand your project needs and explain our process and approach.",
    },
    {
      question: "What areas do you serve?",
      answer: "We primarily serve Delhi NCR including Kalkaji, but also take on projects across India based on scope and requirements.",
    },
    {
      question: "How long does a typical project take?",
      answer: "Project timelines vary based on scope and complexity. A residential project typically takes 8-12 months from design to completion, while larger commercial projects may take 18-24 months.",
    },
  ];

  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-cream to-cream-dark">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl font-bold text-claret mb-6"
          >
            Let's Start a Conversation
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-wine"
          >
            We'd love to hear about your project
          </motion.p>
        </div>
      </section>

      {/* Contact Info & Form Section */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-claret mb-8">
              Contact Information
            </h2>

            <div className="space-y-6">
              <div className="flex items-start gap-4 p-4 bg-cream-dark rounded-lg">
                <MapPin className="w-6 h-6 text-wine mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-claret mb-1">Office Address</h3>
                  <p className="text-wine">
                    Nehru Place Interior Architects<br />
                    Kalkaji<br />
                    Delhi NCR, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-cream-dark rounded-lg">
                <Phone className="w-6 h-6 text-wine mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-claret mb-1">Phone</h3>
                  <p className="text-wine">Office: +91-11-88061673</p>
                  <p className="text-wine">Mobile: +91-9894100554</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-cream-dark rounded-lg">
                <Mail className="w-6 h-6 text-wine mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-claret mb-1">Email</h3>
                  <p className="text-wine">info@nehruplaceinter.com</p>
                  <p className="text-wine">projects@nehruplaceinteriorarchitects.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-cream-dark rounded-lg">
                <Clock className="w-6 h-6 text-wine mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-claret mb-1">Business Hours</h3>
                  <p className="text-wine">Monday - Friday: 10:00 AM - 6:00 PM</p>
                  <p className="text-wine">Saturday: 10:00 AM - 2:00 PM</p>
                  <p className="text-wine">Sunday: Closed</p>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <a
                  href="#"
                  className="w-12 h-12 bg-claret text-cream rounded-full flex items-center justify-center hover:bg-wine transition-colors"
                >
                  <Linkedin size={24} />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-claret text-cream rounded-full flex items-center justify-center hover:bg-wine transition-colors"
                >
                  <Facebook size={24} />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-claret text-cream rounded-full flex items-center justify-center hover:bg-wine transition-colors"
                >
                  <Instagram size={24} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-claret mb-8">
              Send Us a Message
            </h2>

            {submitted ? (
              <div className="bg-wine text-cream p-8 rounded-lg text-center">
                <h3 className="text-2xl font-bold mb-4">Thank You!</h3>
                <p>We've received your message and will contact you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-claret font-semibold mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-wine/20 rounded-lg focus:border-wine focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-claret font-semibold mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-wine/20 rounded-lg focus:border-wine focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-claret font-semibold mb-2">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-wine/20 rounded-lg focus:border-wine focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="projectType" className="block text-claret font-semibold mb-2">
                    Project Type *
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-wine/20 rounded-lg focus:border-wine focus:outline-none transition-colors"
                  >
                    <option value="">Select a project type</option>
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Institutional">Institutional</option>
                    <option value="Interior Design">Interior Design</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="location" className="block text-claret font-semibold mb-2">
                    Project Location
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-wine/20 rounded-lg focus:border-wine focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="budget" className="block text-claret font-semibold mb-2">
                    Budget Range
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-wine/20 rounded-lg focus:border-wine focus:outline-none transition-colors"
                  >
                    <option value="">Select a budget range</option>
                    <option value="Under ₹25 Lakhs">Under ₹25 Lakhs</option>
                    <option value="₹25 - 50 Lakhs">₹25 - 50 Lakhs</option>
                    <option value="₹50 Lakhs - 1 Crore">₹50 Lakhs - 1 Crore</option>
                    <option value="₹1 - 5 Crores">₹1 - 5 Crores</option>
                    <option value="Above ₹5 Crores">Above ₹5 Crores</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-claret font-semibold mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border-2 border-wine/20 rounded-lg focus:border-wine focus:outline-none transition-colors resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-claret text-cream rounded-lg font-semibold hover:bg-wine transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Send Message <Send size={20} />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-cream-dark">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-claret mb-12 text-center"
          >
            Frequently Asked Questions
          </motion.h2>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-cream p-6 rounded-lg shadow-md"
              >
                <h3 className="text-xl font-bold text-claret mb-3">{faq.question}</h3>
                <p className="text-wine">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-claret">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-cream mb-6"
          >
            Prefer to Talk?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-xl text-cream-dark mb-8"
          >
            Call us directly for immediate assistance
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <a
              href="tel:+919894100554"
              className="text-3xl md:text-4xl font-bold text-cream hover:text-cream-dark transition-colors inline-flex items-center gap-3"
            >
              <Phone size={32} />
              +91-9894100554
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
