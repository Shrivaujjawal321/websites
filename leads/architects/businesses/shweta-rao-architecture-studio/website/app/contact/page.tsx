"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  Linkedin,
  Instagram,
  Facebook,
  CheckCircle,
} from "lucide-react";
import { GridPattern } from "@/components/ui/animated-grid";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const contactInfo = [
  {
    icon: MapPin,
    title: "Office Address",
    details: ["Malviya Nagar", "Delhi NCR, India"],
  },
  {
    icon: Phone,
    title: "Phone",
    details: ["+91-11-67527206", "+91-9943184205"],
    links: ["tel:+911167527206", "tel:+919943184205"],
  },
  {
    icon: Mail,
    title: "Email",
    details: ["info@shwetaraoarchit.com", "projects@shwetaraoarchitecturestudio.com"],
    links: [
      "mailto:info@shwetaraoarchit.com",
      "mailto:projects@shwetaraoarchitecturestudio.com",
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
    question: "How do I start a project with Shweta Rao Architecture Studio?",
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
      "We primarily serve Delhi NCR including Malviya Nagar, but also take on projects across India based on scope and requirements.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Project timelines vary based on scope and complexity. A residential project typically takes 8-12 months from design to completion, while larger commercial projects may take 18-24 months.",
  },
];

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
    // Here you would typically send the form data to your backend
    console.log("Form submitted:", formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
    setFormData({
      name: "",
      email: "",
      phone: "",
      projectType: "",
      location: "",
      budget: "",
      message: "",
    });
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
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-hunter-900 text-white overflow-hidden">
        <GridPattern className="opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.2,
                },
              },
            }}
            className="text-center"
          >
            <motion.h1
              variants={fadeInUp}
              className="font-heading text-5xl md:text-6xl mb-6"
            >
              Let's Start a Conversation
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="font-body text-xl md:text-2xl text-hunter-100 max-w-3xl mx-auto"
            >
              We'd love to hear about your project
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-hunter-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-lg"
              >
                <info.icon className="w-12 h-12 text-hunter-600 mb-4" />
                <h3 className="font-heading text-xl text-hunter-800 mb-3">
                  {info.title}
                </h3>
                <div className="space-y-2">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="font-body text-hunter-700">
                      {info.links && info.links[idx] ? (
                        <a
                          href={info.links[idx]}
                          className="hover:text-hunter-600 transition-colors"
                        >
                          {detail}
                        </a>
                      ) : (
                        detail
                      )}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-heading text-4xl text-hunter-800 mb-6">
                Send us a Message
              </h2>
              {isSubmitted && (
                <div className="bg-hunter-100 border border-hunter-600 text-hunter-800 px-4 py-3 rounded-lg mb-6 flex items-center space-x-2">
                  <CheckCircle className="text-hunter-600" size={20} />
                  <p className="font-body">
                    Thank you for reaching out! We've received your message and
                    will contact you within 24 hours.
                  </p>
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block font-body font-medium text-hunter-800 mb-2"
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
                    className="w-full px-4 py-3 border border-hunter-300 rounded-md focus:outline-none focus:ring-2 focus:ring-hunter-600 font-body"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block font-body font-medium text-hunter-800 mb-2"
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
                    className="w-full px-4 py-3 border border-hunter-300 rounded-md focus:outline-none focus:ring-2 focus:ring-hunter-600 font-body"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block font-body font-medium text-hunter-800 mb-2"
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
                    className="w-full px-4 py-3 border border-hunter-300 rounded-md focus:outline-none focus:ring-2 focus:ring-hunter-600 font-body"
                  />
                </div>
                <div>
                  <label
                    htmlFor="projectType"
                    className="block font-body font-medium text-hunter-800 mb-2"
                  >
                    Project Type *
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    required
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-hunter-300 rounded-md focus:outline-none focus:ring-2 focus:ring-hunter-600 font-body"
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
                  <label
                    htmlFor="location"
                    className="block font-body font-medium text-hunter-800 mb-2"
                  >
                    Project Location
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-hunter-300 rounded-md focus:outline-none focus:ring-2 focus:ring-hunter-600 font-body"
                  />
                </div>
                <div>
                  <label
                    htmlFor="budget"
                    className="block font-body font-medium text-hunter-800 mb-2"
                  >
                    Budget Range
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-hunter-300 rounded-md focus:outline-none focus:ring-2 focus:ring-hunter-600 font-body"
                  >
                    <option value="">Select a budget range</option>
                    <option value="Under ₹25 Lakhs">Under ₹25 Lakhs</option>
                    <option value="₹25 - 50 Lakhs">₹25 - 50 Lakhs</option>
                    <option value="₹50 Lakhs - 1 Crore">
                      ₹50 Lakhs - 1 Crore
                    </option>
                    <option value="₹1 - 5 Crores">₹1 - 5 Crores</option>
                    <option value="Above ₹5 Crores">Above ₹5 Crores</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block font-body font-medium text-hunter-800 mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 border border-hunter-300 rounded-md focus:outline-none focus:ring-2 focus:ring-hunter-600 font-body"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-hunter-600 text-white px-8 py-4 rounded-md hover:bg-hunter-700 transition-colors font-body font-medium flex items-center justify-center space-x-2"
                >
                  <span>Send Message</span>
                  <Send size={20} />
                </button>
              </form>
            </motion.div>

            {/* Map & Social */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h3 className="font-heading text-3xl text-hunter-800 mb-6">
                  Visit Our Office
                </h3>
                <div className="bg-hunter-100 rounded-lg overflow-hidden h-80">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28031.65464832453!2d77.19379379999999!3d28.5284846!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce21a1b6c3b33%3A0x12f3eb1f59e7c5f6!2sMalviya%20Nagar%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>

              <div>
                <h3 className="font-heading text-3xl text-hunter-800 mb-4">
                  Connect With Us
                </h3>
                <div className="flex space-x-4">
                  <a
                    href="https://linkedin.com/company/shweta-rao-architecture-studio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-hunter-600 text-white p-3 rounded-full hover:bg-hunter-700 transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={24} />
                  </a>
                  <a
                    href="https://instagram.com/shwetaraoarchitecturestudio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-hunter-600 text-white p-3 rounded-full hover:bg-hunter-700 transition-colors"
                    aria-label="Instagram"
                  >
                    <Instagram size={24} />
                  </a>
                  <a
                    href="https://facebook.com/shwetaraoarchitecturestudio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-hunter-600 text-white p-3 rounded-full hover:bg-hunter-700 transition-colors"
                    aria-label="Facebook"
                  >
                    <Facebook size={24} />
                  </a>
                </div>
              </div>

              <div className="bg-hunter-800 text-white p-8 rounded-lg">
                <h3 className="font-heading text-2xl mb-4">Prefer to Talk?</h3>
                <p className="font-body text-hunter-100 mb-4">
                  Call us directly for immediate assistance
                </p>
                <a
                  href="tel:+919943184205"
                  className="font-heading text-3xl hover:text-hunter-200 transition-colors"
                >
                  +91-9943184205
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-hunter-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-hunter-800 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="font-body text-lg text-hunter-600 max-w-2xl mx-auto">
              Quick answers to common questions
            </p>
          </motion.div>
          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-md"
              >
                <h3 className="font-heading text-xl text-hunter-800 mb-3">
                  {faq.question}
                </h3>
                <p className="font-body text-hunter-700 leading-relaxed">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
