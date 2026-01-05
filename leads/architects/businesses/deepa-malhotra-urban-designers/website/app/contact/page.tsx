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
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We will get back to you soon.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      projectType: "",
      message: "",
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Address",
      details: ["Karol Bagh", "Delhi NCR, India"],
    },
    {
      icon: Phone,
      title: "Phone",
      details: ["+91-11-54171556", "+91-9987911941"],
      links: ["tel:+911154171556", "tel:+919987911941"],
    },
    {
      icon: Mail,
      title: "Email",
      details: ["info@deepamalhotraur.com"],
      links: ["mailto:info@deepamalhotraur.com"],
    },
    {
      icon: Clock,
      title: "Hours",
      details: ["Mon-Fri: 10AM - 6PM", "Sat: 10AM - 2PM"],
    },
  ];

  return (
    <div className="w-full pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-midnight-950">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="font-outfit font-bold text-5xl md:text-6xl text-white mb-6">
              Contact Us
            </h1>
            <p className="font-source text-xl text-steel-300 max-w-3xl mx-auto">
              We&apos;d love to hear about your project. Get in touch with us today.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-midnight-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-1 space-y-6"
            >
              <div>
                <h2 className="font-outfit font-bold text-3xl text-white mb-6">
                  Get in Touch
                </h2>
                <p className="font-source text-steel-300 mb-8">
                  Ready to start your architectural journey? Reach out to us through any of these channels.
                </p>
              </div>

              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-midnight-800 rounded-xl p-6 border border-steel-800/30"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-steel-700 flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-outfit font-semibold text-lg text-white mb-2">
                        {info.title}
                      </h3>
                      {info.details.map((detail, idx) => (
                        <div key={idx}>
                          {info.links && info.links[idx] ? (
                            <a
                              href={info.links[idx]}
                              className="font-source text-steel-300 hover:text-white transition-colors block"
                            >
                              {detail}
                            </a>
                          ) : (
                            <p className="font-source text-steel-300">{detail}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Additional Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-steel-700 rounded-xl p-6"
              >
                <h3 className="font-outfit font-semibold text-xl text-midnight-900 mb-3">
                  Why Choose Us?
                </h3>
                <ul className="space-y-2 font-source text-midnight-800">
                  <li>• 10 Years of Experience</li>
                  <li>• 61+ Completed Projects</li>
                  <li>• 95% Client Satisfaction</li>
                  <li>• Free Initial Consultation</li>
                </ul>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              <div className="bg-midnight-800 rounded-2xl p-8 md:p-12 border border-steel-800/30">
                <h2 className="font-outfit font-bold text-3xl text-white mb-8">
                  Send us a Message
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label htmlFor="name" className="block font-source font-semibold text-white mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-midnight-900 border border-steel-800/30 rounded-lg text-white font-source focus:outline-none focus:border-steel-600 transition-colors"
                        placeholder="John Doe"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="block font-source font-semibold text-white mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-midnight-900 border border-steel-800/30 rounded-lg text-white font-source focus:outline-none focus:border-steel-600 transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Phone */}
                    <div>
                      <label htmlFor="phone" className="block font-source font-semibold text-white mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-midnight-900 border border-steel-800/30 rounded-lg text-white font-source focus:outline-none focus:border-steel-600 transition-colors"
                        placeholder="+91 1234567890"
                      />
                    </div>

                    {/* Project Type */}
                    <div>
                      <label htmlFor="projectType" className="block font-source font-semibold text-white mb-2">
                        Project Type *
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-midnight-900 border border-steel-800/30 rounded-lg text-white font-source focus:outline-none focus:border-steel-600 transition-colors"
                      >
                        <option value="">Select Project Type</option>
                        <option value="residential">Residential</option>
                        <option value="commercial">Commercial</option>
                        <option value="hospitality">Hospitality</option>
                        <option value="landscape">Landscape</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block font-source font-semibold text-white mb-2">
                      Your Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 bg-midnight-900 border border-steel-800/30 rounded-lg text-white font-source focus:outline-none focus:border-steel-600 transition-colors resize-none"
                      placeholder="Tell us about your project..."
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full md:w-auto bg-steel-600 hover:bg-steel-500 text-white px-8 py-4 rounded-lg transition-all font-source font-semibold text-lg flex items-center justify-center gap-2"
                  >
                    Send Message <Send size={20} />
                  </button>

                  <p className="font-source text-steel-400 text-sm">
                    * Required fields. We&apos;ll get back to you within 24 hours.
                  </p>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="py-20 bg-midnight-950">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-outfit font-bold text-3xl text-white text-center mb-8">
              Visit Our Office
            </h2>
            <div className="bg-midnight-800 rounded-2xl overflow-hidden border border-steel-800/30 h-96 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-steel-500 mx-auto mb-4" />
                <p className="font-source text-steel-400 text-lg">
                  Karol Bagh, Delhi NCR, India
                </p>
                <p className="font-source text-steel-500 text-sm mt-2">
                  Map integration available
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-steel-700">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto px-4 text-center"
        >
          <h2 className="font-outfit font-bold text-4xl text-midnight-900 mb-6">
            Prefer to Call?
          </h2>
          <p className="font-source text-xl text-midnight-800 mb-8">
            Speak directly with our team for immediate assistance
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+911154171556"
              className="bg-midnight-900 hover:bg-midnight-800 text-white px-8 py-4 rounded-lg transition-all font-source font-semibold text-lg inline-flex items-center justify-center gap-2"
            >
              <Phone size={20} /> +91-11-54171556
            </a>
            <a
              href="tel:+919987911941"
              className="bg-midnight-900 hover:bg-midnight-800 text-white px-8 py-4 rounded-lg transition-all font-source font-semibold text-lg inline-flex items-center justify-center gap-2"
            >
              <Phone size={20} /> +91-9987911941
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
