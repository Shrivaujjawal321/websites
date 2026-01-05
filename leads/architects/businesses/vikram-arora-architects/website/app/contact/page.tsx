"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Vortex } from "@/components/ui/vortex";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  Linkedin,
  Instagram,
  Facebook,
} from "lucide-react";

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
    // Handle form submission here
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="h-[50vh] relative overflow-hidden">
        <Vortex
          backgroundColor="#F5F5F0"
          rangeY={400}
          particleCount={300}
          baseHue={144}
          className="flex items-center justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <div className="relative z-10 max-w-5xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display text-feldgrau-900 mb-6">
                Let's Start a Conversation
              </h1>
              <p className="text-xl md:text-2xl text-feldgrau-700">
                We'd love to hear about your project
              </p>
            </motion.div>
          </div>
        </Vortex>
      </section>

      {/* Contact Content */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-display text-feldgrau-900 mb-8">
                Contact Information
              </h2>

              <div className="space-y-6 mb-12">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-feldgrau-100 rounded-lg">
                    <MapPin className="w-6 h-6 text-feldgrau-700" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-feldgrau-900 mb-1">
                      Office Address
                    </h3>
                    <p className="text-feldgrau-600">
                      Vikram Arora Architects
                      <br />
                      Paschim Vihar
                      <br />
                      Delhi NCR, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-feldgrau-100 rounded-lg">
                    <Phone className="w-6 h-6 text-feldgrau-700" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-feldgrau-900 mb-1">
                      Phone
                    </h3>
                    <p className="text-feldgrau-600">
                      Office: +91-11-94503919
                      <br />
                      Mobile: +91-8854313804
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-feldgrau-100 rounded-lg">
                    <Mail className="w-6 h-6 text-feldgrau-700" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-feldgrau-900 mb-1">
                      Email
                    </h3>
                    <p className="text-feldgrau-600">
                      General: contact@vikramaroraarch@yahoo.com
                      <br />
                      Projects: projects@vikramaroraarchitects.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-feldgrau-100 rounded-lg">
                    <Clock className="w-6 h-6 text-feldgrau-700" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-feldgrau-900 mb-1">
                      Business Hours
                    </h3>
                    <p className="text-feldgrau-600">
                      Monday - Friday: 10:00 AM - 6:00 PM
                      <br />
                      Saturday: 10:00 AM - 2:00 PM
                      <br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div>
                <h3 className="font-display text-lg text-feldgrau-900 mb-4">
                  Follow Us
                </h3>
                <div className="flex gap-4">
                  <a
                    href="https://linkedin.com/company/vikram-arora-architects"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-feldgrau-100 rounded-lg hover:bg-feldgrau-200 transition-colors"
                  >
                    <Linkedin className="w-6 h-6 text-feldgrau-700" />
                  </a>
                  <a
                    href="https://instagram.com/vikramaroraarchitects"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-feldgrau-100 rounded-lg hover:bg-feldgrau-200 transition-colors"
                  >
                    <Instagram className="w-6 h-6 text-feldgrau-700" />
                  </a>
                  <a
                    href="https://facebook.com/vikramaroraarchitects"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-feldgrau-100 rounded-lg hover:bg-feldgrau-200 transition-colors"
                  >
                    <Facebook className="w-6 h-6 text-feldgrau-700" />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-feldgrau-50 p-8 rounded-lg border border-feldgrau-200">
                <h2 className="text-3xl md:text-4xl font-display text-feldgrau-900 mb-8">
                  Send Us a Message
                </h2>

                {isSubmitted ? (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
                    <div className="flex items-center gap-3 text-green-800">
                      <CheckCircle className="w-6 h-6" />
                      <div>
                        <h3 className="font-display text-lg mb-1">
                          Thank you for reaching out!
                        </h3>
                        <p className="text-sm">
                          We've received your message and will contact you within
                          24 hours.
                        </p>
                      </div>
                    </div>
                  </div>
                ) : null}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-feldgrau-700 mb-2"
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
                      className="w-full px-4 py-3 bg-white border border-feldgrau-300 rounded focus:ring-2 focus:ring-feldgrau-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-feldgrau-700 mb-2"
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
                      className="w-full px-4 py-3 bg-white border border-feldgrau-300 rounded focus:ring-2 focus:ring-feldgrau-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-feldgrau-700 mb-2"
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
                      className="w-full px-4 py-3 bg-white border border-feldgrau-300 rounded focus:ring-2 focus:ring-feldgrau-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="projectType"
                      className="block text-sm font-medium text-feldgrau-700 mb-2"
                    >
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      required
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-feldgrau-300 rounded focus:ring-2 focus:ring-feldgrau-500 focus:border-transparent outline-none transition-all"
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
                      htmlFor="location"
                      className="block text-sm font-medium text-feldgrau-700 mb-2"
                    >
                      Project Location
                    </label>
                    <input
                      type="text"
                      id="location"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-feldgrau-300 rounded focus:ring-2 focus:ring-feldgrau-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="budget"
                      className="block text-sm font-medium text-feldgrau-700 mb-2"
                    >
                      Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-feldgrau-300 rounded focus:ring-2 focus:ring-feldgrau-500 focus:border-transparent outline-none transition-all"
                    >
                      <option value="">Select budget range</option>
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
                      className="block text-sm font-medium text-feldgrau-700 mb-2"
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
                      className="w-full px-4 py-3 bg-white border border-feldgrau-300 rounded focus:ring-2 focus:ring-feldgrau-500 focus:border-transparent outline-none transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-feldgrau text-white font-sans font-medium rounded hover:bg-feldgrau-600 transition-all flex items-center justify-center gap-2"
                  >
                    Send Message
                    <Send size={18} />
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-feldgrau-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display text-feldgrau-900 mb-6">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                question: "How do I start a project with Vikram Arora Architects?",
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
                  "We primarily serve Delhi NCR including Paschim Vihar, but also take on projects across India based on scope and requirements.",
              },
              {
                question: "How long does a typical project take?",
                answer:
                  "Project timelines vary based on scope and complexity. A residential project typically takes 8-12 months from design to completion, while larger commercial projects may take 18-24 months.",
              },
              {
                question:
                  "What information should I prepare for the first meeting?",
                answer:
                  "It's helpful to have your site details, approximate budget, timeline expectations, and any reference images or ideas you'd like to share.",
              },
            ].map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg border border-feldgrau-200"
              >
                <h3 className="text-xl font-display text-feldgrau-900 mb-3">
                  {faq.question}
                </h3>
                <p className="text-feldgrau-600 leading-relaxed">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call Section */}
      <section className="py-24 bg-feldgrau-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display text-white mb-6">
              Prefer to Talk?
            </h2>
            <p className="text-xl text-feldgrau-200 mb-8">
              Call us directly for immediate assistance
            </p>
            <a
              href="tel:+918854313804"
              className="inline-block px-8 py-4 bg-white text-feldgrau-900 font-sans font-medium rounded hover:bg-feldgrau-100 transition-all text-2xl"
            >
              +91-8854313804
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
