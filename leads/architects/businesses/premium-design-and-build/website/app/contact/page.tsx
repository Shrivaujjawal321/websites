"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
} from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Office Address",
    details: ["Premium Design & Build", "Chanakyapuri", "Delhi NCR, India"],
  },
  {
    icon: Phone,
    title: "Phone",
    details: ["+91-11-81363539", "+91-8869357278"],
  },
  {
    icon: Mail,
    title: "Email",
    details: [
      "contact@premiumdesignan@rediffmail.com",
      "projects@premiumdesignbuild.com",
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
    question: "How do I start a project with Premium Design & Build?",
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
      "We primarily serve Delhi NCR including Chanakyapuri, but also take on projects across India based on scope and requirements.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Project timelines vary based on scope and complexity. A residential project typically takes 8-12 months from design to completion, while larger commercial projects may take 18-24 months.",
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
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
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
    <div className="bg-white pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-feldgrau-800 overflow-hidden">
        <AnimatedGridPattern
          numSquares={40}
          maxOpacity={0.2}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]",
            "text-feldgrau-600"
          )}
        />
        <div className="mx-auto max-w-7xl px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-white mb-6">
              Let's Start a Conversation
            </h1>
            <p className="text-xl text-feldgrau-200 max-w-2xl mx-auto">
              We'd love to hear about your project
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="py-16 bg-feldgrau-50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white border border-feldgrau-200 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300"
                >
                  <Icon className="h-8 w-8 text-feldgrau-600 mb-4" />
                  <h3 className="text-lg font-heading font-semibold text-feldgrau-800 mb-3">
                    {info.title}
                  </h3>
                  <div className="space-y-1">
                    {info.details.map((detail, i) => (
                      <p key={i} className="text-sm text-feldgrau-600">
                        {detail}
                      </p>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-heading font-bold text-feldgrau-800 mb-6">
                Send Us a Message
              </h2>

              {submitted && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3 text-green-800">
                  <CheckCircle2 className="h-5 w-5" />
                  <p>
                    Thank you for reaching out! We've received your message and will contact you within 24 hours.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-feldgrau-700 mb-2"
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
                    className="w-full px-4 py-3 border border-feldgrau-300 rounded-lg focus:ring-2 focus:ring-feldgrau-500 focus:border-transparent outline-none transition-all"
                    placeholder="Your full name"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-feldgrau-700 mb-2"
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
                      className="w-full px-4 py-3 border border-feldgrau-300 rounded-lg focus:ring-2 focus:ring-feldgrau-500 focus:border-transparent outline-none transition-all"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold text-feldgrau-700 mb-2"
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
                      className="w-full px-4 py-3 border border-feldgrau-300 rounded-lg focus:ring-2 focus:ring-feldgrau-500 focus:border-transparent outline-none transition-all"
                      placeholder="+91-XXXXXXXXXX"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="projectType"
                      className="block text-sm font-semibold text-feldgrau-700 mb-2"
                    >
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      required
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-feldgrau-300 rounded-lg focus:ring-2 focus:ring-feldgrau-500 focus:border-transparent outline-none transition-all"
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
                      htmlFor="budget"
                      className="block text-sm font-semibold text-feldgrau-700 mb-2"
                    >
                      Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-feldgrau-300 rounded-lg focus:ring-2 focus:ring-feldgrau-500 focus:border-transparent outline-none transition-all"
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
                  <label
                    htmlFor="location"
                    className="block text-sm font-semibold text-feldgrau-700 mb-2"
                  >
                    Project Location
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-feldgrau-300 rounded-lg focus:ring-2 focus:ring-feldgrau-500 focus:border-transparent outline-none transition-all"
                    placeholder="City, State"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-feldgrau-700 mb-2"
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
                    className="w-full px-4 py-3 border border-feldgrau-300 rounded-lg focus:ring-2 focus:ring-feldgrau-500 focus:border-transparent outline-none transition-all resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-feldgrau-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-feldgrau-600 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <Send className="h-5 w-5" />
                  Send Message
                </button>
              </form>
            </motion.div>

            {/* FAQ Section */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-heading font-bold text-feldgrau-800 mb-6">
                Frequently Asked Questions
              </h2>

              <div className="space-y-6">
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className="bg-feldgrau-50 border border-feldgrau-200 rounded-lg p-6"
                  >
                    <h3 className="text-lg font-heading font-semibold text-feldgrau-800 mb-3">
                      {faq.question}
                    </h3>
                    <p className="text-feldgrau-600">{faq.answer}</p>
                  </div>
                ))}
              </div>

              {/* Call CTA */}
              <div className="mt-8 bg-feldgrau-800 text-white rounded-lg p-8 text-center">
                <h3 className="text-2xl font-heading font-bold mb-3">
                  Prefer to Talk?
                </h3>
                <p className="text-feldgrau-200 mb-4">
                  Call us directly for immediate assistance
                </p>
                <a
                  href="tel:+918869357278"
                  className="inline-flex items-center gap-2 text-2xl font-bold text-feldgrau-300 hover:text-white transition-colors"
                >
                  <Phone className="h-6 w-6" />
                  +91-8869357278
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
