"use client";
import { motion } from "framer-motion";
import { Vortex } from "@/components/ui/vortex";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    budget: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We'll get back to you soon.");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: <MapPin size={24} />,
      title: "Visit Us",
      details: ["123 Architecture Lane", "Design City, DC 12345", "United States"],
    },
    {
      icon: <Phone size={24} />,
      title: "Call Us",
      details: ["+1 (555) 123-4567", "+1 (555) 987-6543"],
    },
    {
      icon: <Mail size={24} />,
      title: "Email Us",
      details: ["info@contemporaryarchitect.com", "projects@contemporaryarchitect.com"],
    },
    {
      icon: <Clock size={24} />,
      title: "Office Hours",
      details: ["Monday - Friday: 9:00 AM - 6:00 PM", "Saturday: 10:00 AM - 4:00 PM", "Sunday: Closed"],
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[50vh] w-full overflow-hidden">
        <Vortex
          backgroundColor="#000000"
          rangeY={400}
          particleCount={300}
          baseHue={220}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="font-heading text-5xl md:text-7xl font-bold text-white mb-6">
              Get in Touch
            </h1>
            <p className="font-body text-xl md:text-2xl text-silver-200 max-w-3xl mx-auto">
              Let's discuss your project and bring your architectural vision to life
            </p>
          </motion.div>
        </Vortex>
      </section>

      {/* Contact Info Cards */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-silver-50 p-6 rounded-sm border border-pewter-200 hover:shadow-lg transition-shadow"
              >
                <div className="text-black mb-4">{info.icon}</div>
                <h3 className="font-heading text-lg font-bold text-black mb-3">
                  {info.title}
                </h3>
                <div className="space-y-1">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="font-body text-sm text-pewter-600">
                      {detail}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="font-heading text-3xl font-bold text-black mb-6">
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block font-body text-sm font-medium text-pewter-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-pewter-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent font-body"
                    placeholder="John Doe"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block font-body text-sm font-medium text-pewter-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-pewter-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent font-body"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block font-body text-sm font-medium text-pewter-700 mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-pewter-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent font-body"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="projectType" className="block font-body text-sm font-medium text-pewter-700 mb-2">
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      required
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-pewter-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent font-body"
                    >
                      <option value="">Select a type</option>
                      <option value="residential">Residential</option>
                      <option value="commercial">Commercial</option>
                      <option value="mixed-use">Mixed Use</option>
                      <option value="institutional">Institutional</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="budget" className="block font-body text-sm font-medium text-pewter-700 mb-2">
                      Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-pewter-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent font-body"
                    >
                      <option value="">Select a range</option>
                      <option value="under-100k">Under $100k</option>
                      <option value="100k-250k">$100k - $250k</option>
                      <option value="250k-500k">$250k - $500k</option>
                      <option value="500k-1m">$500k - $1M</option>
                      <option value="over-1m">Over $1M</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block font-body text-sm font-medium text-pewter-700 mb-2">
                    Project Details *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-pewter-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent font-body resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center px-8 py-4 bg-black text-white font-body font-semibold rounded-sm hover:bg-pewter-800 transition-colors"
                >
                  Send Message
                  <Send className="ml-2" size={18} />
                </button>
              </form>
            </motion.div>

            {/* Info Section */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-silver-50 p-8 rounded-sm border border-pewter-200"
            >
              <h2 className="font-heading text-3xl font-bold text-black mb-6">
                Why Work With Us?
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-body font-semibold text-lg text-black mb-2">
                    Expert Consultation
                  </h3>
                  <p className="font-body text-pewter-600">
                    Free initial consultation to understand your vision and project requirements.
                  </p>
                </div>
                <div>
                  <h3 className="font-body font-semibold text-lg text-black mb-2">
                    Transparent Process
                  </h3>
                  <p className="font-body text-pewter-600">
                    Clear communication and regular updates throughout the entire project lifecycle.
                  </p>
                </div>
                <div>
                  <h3 className="font-body font-semibold text-lg text-black mb-2">
                    Proven Track Record
                  </h3>
                  <p className="font-body text-pewter-600">
                    25+ years of experience with 150+ successful projects and 40+ industry awards.
                  </p>
                </div>
                <div>
                  <h3 className="font-body font-semibold text-lg text-black mb-2">
                    Sustainable Design
                  </h3>
                  <p className="font-body text-pewter-600">
                    Committed to environmentally responsible architecture that stands the test of time.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-pewter-300">
                <h3 className="font-body font-semibold text-lg text-black mb-4">
                  What Happens Next?
                </h3>
                <ol className="space-y-3">
                  <li className="flex items-start">
                    <span className="flex-shrink-0 w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                      1
                    </span>
                    <span className="font-body text-pewter-600">
                      We'll review your message within 24 hours
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="flex-shrink-0 w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                      2
                    </span>
                    <span className="font-body text-pewter-600">
                      Schedule a free consultation call
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="flex-shrink-0 w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                      3
                    </span>
                    <span className="font-body text-pewter-600">
                      Discuss your project and explore possibilities
                    </span>
                  </li>
                </ol>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-96 bg-pewter-200">
        <div className="w-full h-full flex items-center justify-center text-pewter-600">
          <div className="text-center">
            <MapPin size={48} className="mx-auto mb-4" />
            <p className="font-body">Map integration placeholder</p>
            <p className="font-body text-sm">123 Architecture Lane, Design City, DC 12345</p>
          </div>
        </div>
      </section>
    </div>
  );
}
