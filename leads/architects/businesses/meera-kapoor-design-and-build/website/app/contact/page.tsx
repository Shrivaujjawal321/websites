"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send, Linkedin, Instagram, Facebook } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    projectLocation: "",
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
        projectLocation: "",
        budget: "",
        message: "",
      });

      // Reset success message after 5 seconds
      setTimeout(() => setSubmitStatus("idle"), 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="bg-dark min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-cyan/10 to-aquamarine/10">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-cyan mb-6">
              Let's Start a Conversation
            </h1>
            <p className="text-xl text-white/80">We'd love to hear about your project</p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-dark">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl font-heading font-bold text-aquamarine mb-6">Contact Information</h2>

                {/* Address */}
                <div className="bg-dark-700 border border-cyan/20 rounded-lg p-6 mb-4">
                  <div className="flex items-start gap-4">
                    <MapPin className="text-cyan flex-shrink-0 mt-1" size={24} />
                    <div>
                      <h3 className="font-semibold text-white mb-2">Office Address</h3>
                      <p className="text-white/70">
                        Janakpuri
                        <br />
                        Delhi NCR, India
                      </p>
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div className="bg-dark-700 border border-cyan/20 rounded-lg p-6 mb-4">
                  <div className="flex items-start gap-4">
                    <Phone className="text-cyan flex-shrink-0 mt-1" size={24} />
                    <div>
                      <h3 className="font-semibold text-white mb-2">Phone</h3>
                      <a
                        href="tel:+911149138960"
                        className="text-white/70 hover:text-cyan transition-colors block"
                      >
                        +91-11-49138960
                      </a>
                      <a href="tel:+919884893428" className="text-white/70 hover:text-cyan transition-colors block">
                        +91-9884893428
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="bg-dark-700 border border-cyan/20 rounded-lg p-6 mb-4">
                  <div className="flex items-start gap-4">
                    <Mail className="text-cyan flex-shrink-0 mt-1" size={24} />
                    <div>
                      <h3 className="font-semibold text-white mb-2">Email</h3>
                      <a
                        href="mailto:contact@meerakapoordesi@yahoo.com"
                        className="text-white/70 hover:text-cyan transition-colors break-all"
                      >
                        contact@meerakapoordesi@yahoo.com
                      </a>
                    </div>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="bg-dark-700 border border-cyan/20 rounded-lg p-6 mb-4">
                  <div className="flex items-start gap-4">
                    <Clock className="text-cyan flex-shrink-0 mt-1" size={24} />
                    <div>
                      <h3 className="font-semibold text-white mb-2">Business Hours</h3>
                      <p className="text-white/70">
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
                  <h3 className="font-semibold text-white mb-4">Follow Us</h3>
                  <div className="flex gap-4">
                    <a
                      href="https://linkedin.com/company/meera-kapoor-design---build"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-full bg-dark-700 border border-cyan/20 flex items-center justify-center text-cyan hover:bg-cyan hover:text-dark transition-all duration-300"
                      aria-label="LinkedIn"
                    >
                      <Linkedin size={20} />
                    </a>
                    <a
                      href="https://instagram.com/meerakapoordesignbuild"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-full bg-dark-700 border border-cyan/20 flex items-center justify-center text-cyan hover:bg-cyan hover:text-dark transition-all duration-300"
                      aria-label="Instagram"
                    >
                      <Instagram size={20} />
                    </a>
                    <a
                      href="https://facebook.com/meerakapoordesignbuild"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-full bg-dark-700 border border-cyan/20 flex items-center justify-center text-cyan hover:bg-cyan hover:text-dark transition-all duration-300"
                      aria-label="Facebook"
                    >
                      <Facebook size={20} />
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-dark-700 border border-cyan/20 rounded-lg p-8"
              >
                <h2 className="text-3xl font-heading font-bold text-cyan mb-6">Send Us a Message</h2>

                {submitStatus === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-aquamarine/20 border border-aquamarine/50 rounded-lg p-4 mb-6"
                  >
                    <p className="text-aquamarine font-semibold">
                      Thank you for reaching out! We've received your message and will contact you within 24 hours.
                    </p>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-white font-semibold mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-dark border border-cyan/30 rounded-lg text-white focus:outline-none focus:border-cyan transition-colors"
                      placeholder="Your full name"
                    />
                  </div>

                  {/* Email and Phone */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-white font-semibold mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-dark border border-cyan/30 rounded-lg text-white focus:outline-none focus:border-cyan transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-white font-semibold mb-2">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-dark border border-cyan/30 rounded-lg text-white focus:outline-none focus:border-cyan transition-colors"
                        placeholder="+91-XXXXXXXXXX"
                      />
                    </div>
                  </div>

                  {/* Project Type and Location */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="projectType" className="block text-white font-semibold mb-2">
                        Project Type *
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-dark border border-cyan/30 rounded-lg text-white focus:outline-none focus:border-cyan transition-colors"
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
                      <label htmlFor="projectLocation" className="block text-white font-semibold mb-2">
                        Project Location
                      </label>
                      <input
                        type="text"
                        id="projectLocation"
                        name="projectLocation"
                        value={formData.projectLocation}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-dark border border-cyan/30 rounded-lg text-white focus:outline-none focus:border-cyan transition-colors"
                        placeholder="City or area"
                      />
                    </div>
                  </div>

                  {/* Budget Range */}
                  <div>
                    <label htmlFor="budget" className="block text-white font-semibold mb-2">
                      Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-dark border border-cyan/30 rounded-lg text-white focus:outline-none focus:border-cyan transition-colors"
                    >
                      <option value="">Select budget range</option>
                      <option value="under-25">Under ₹25 Lakhs</option>
                      <option value="25-50">₹25 - 50 Lakhs</option>
                      <option value="50-100">₹50 Lakhs - 1 Crore</option>
                      <option value="100-500">₹1 - 5 Crores</option>
                      <option value="above-500">Above ₹5 Crores</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-white font-semibold mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 bg-dark border border-cyan/30 rounded-lg text-white focus:outline-none focus:border-cyan transition-colors resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-8 py-4 bg-cyan text-dark font-bold text-lg rounded-lg hover:bg-aquamarine transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      "Sending..."
                    ) : (
                      <>
                        Send Message <Send size={20} />
                      </>
                    )}
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-dark-800">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-aquamarine mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-6">
            {[
              {
                question: "How do I start a project with Meera Kapoor Design & Build?",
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
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-dark border border-cyan/20 rounded-lg p-6"
              >
                <h3 className="text-xl font-heading font-bold text-cyan mb-3">{faq.question}</h3>
                <p className="text-white/70 leading-relaxed">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
