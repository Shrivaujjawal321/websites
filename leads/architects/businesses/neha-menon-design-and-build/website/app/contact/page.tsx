"use client";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { useState } from "react";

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
    // Handle form submission here
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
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
      <section className="relative pt-32 pb-20 bg-dark-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-heading text-5xl md:text-7xl font-bold text-white mb-6">
              Let's Start a <span className="text-crimson">Conversation</span>
            </h1>
            <p className="font-body text-xl text-gray-400 max-w-3xl mx-auto">
              We'd love to hear about your project
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-8">
                Get In <span className="text-crimson">Touch</span>
              </h2>

              <div className="space-y-6 mb-12">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-crimson/20 rounded-lg flex items-center justify-center">
                    <MapPin className="text-crimson" size={24} />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-white mb-1">Office Address</h3>
                    <p className="font-body text-gray-400">
                      Pitampura
                      <br />
                      Delhi NCR, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-crimson/20 rounded-lg flex items-center justify-center">
                    <Phone className="text-crimson" size={24} />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-white mb-1">Phone</h3>
                    <p className="font-body text-gray-400">
                      Office: <a href="tel:+911139807833" className="hover:text-crimson transition-colors">+91-11-39807833</a>
                      <br />
                      Mobile: <a href="tel:+918839988165" className="hover:text-crimson transition-colors">+91-8839988165</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-crimson/20 rounded-lg flex items-center justify-center">
                    <Mail className="text-crimson" size={24} />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-white mb-1">Email</h3>
                    <p className="font-body text-gray-400">
                      General: <a href="mailto:info@nehamenondesign.com" className="hover:text-crimson transition-colors">info@nehamenondesign.com</a>
                      <br />
                      Projects: <a href="mailto:projects@nehamenondesignbuild.com" className="hover:text-crimson transition-colors">projects@nehamenondesignbuild.com</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-crimson/20 rounded-lg flex items-center justify-center">
                    <Clock className="text-crimson" size={24} />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-white mb-1">Business Hours</h3>
                    <p className="font-body text-gray-400">
                      Monday - Friday: 10:00 AM - 6:00 PM
                      <br />
                      Saturday: 10:00 AM - 2:00 PM
                      <br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              {/* Map placeholder */}
              <div className="bg-dark-950 border border-crimson/20 rounded-lg overflow-hidden h-64">
                <div className="w-full h-full flex items-center justify-center">
                  <p className="font-body text-gray-500">Map View - Pitampura, Delhi NCR</p>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-dark-950 border border-crimson/20 rounded-lg p-8"
            >
              <h2 className="font-heading text-3xl font-bold text-white mb-6">Send Us a Message</h2>

              {isSubmitted && (
                <div className="mb-6 p-4 bg-crimson/20 border border-crimson rounded-lg">
                  <p className="font-body text-white">
                    Thank you for reaching out! We've received your message and will contact you within 24 hours.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block font-body text-gray-300 mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark-900 border border-crimson/20 rounded-lg text-white focus:border-crimson focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block font-body text-gray-300 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark-900 border border-crimson/20 rounded-lg text-white focus:border-crimson focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block font-body text-gray-300 mb-2">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark-900 border border-crimson/20 rounded-lg text-white focus:border-crimson focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="projectType" className="block font-body text-gray-300 mb-2">
                    Project Type *
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    required
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark-900 border border-crimson/20 rounded-lg text-white focus:border-crimson focus:outline-none transition-colors"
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
                  <label htmlFor="location" className="block font-body text-gray-300 mb-2">
                    Project Location
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark-900 border border-crimson/20 rounded-lg text-white focus:border-crimson focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="budget" className="block font-body text-gray-300 mb-2">
                    Budget Range
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark-900 border border-crimson/20 rounded-lg text-white focus:border-crimson focus:outline-none transition-colors"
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
                  <label htmlFor="message" className="block font-body text-gray-300 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark-900 border border-crimson/20 rounded-lg text-white focus:border-crimson focus:outline-none transition-colors resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full font-body px-6 py-4 bg-crimson hover:bg-crimson-700 text-white rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 group"
                >
                  Send Message
                  <Send className="group-hover:translate-x-1 transition-transform" size={18} />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-dark-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
              Frequently Asked <span className="text-crimson">Questions</span>
            </h2>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                question: "How do I start a project with Neha Menon Design & Build?",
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
                  "We primarily serve Delhi NCR including Pitampura, but also take on projects across India based on scope and requirements.",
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
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-dark-900 border border-crimson/20 rounded-lg p-6 hover:border-crimson/50 transition-colors duration-300"
              >
                <h3 className="font-heading text-xl font-semibold text-white mb-3">{faq.question}</h3>
                <p className="font-body text-gray-400">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
