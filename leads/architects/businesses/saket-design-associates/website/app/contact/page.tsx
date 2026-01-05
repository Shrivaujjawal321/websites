"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We'll get back to you soon.");
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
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
      title: "Visit Us",
      content: "Mayur Vihar, Delhi NCR",
      link: "#",
    },
    {
      icon: Phone,
      title: "Call Us",
      content: "+91-11-71049614",
      link: "tel:+911171049614",
    },
    {
      icon: Mail,
      title: "Email Us",
      content: "info@saketdesignasso.com",
      link: "mailto:info@saketdesignasso.com",
    },
    {
      icon: Clock,
      title: "Working Hours",
      content: "Mon - Sat: 9:00 AM - 6:00 PM",
      link: "#",
    },
  ];

  return (
    <div className="page-transition pt-20">
      {/* Hero Section with Background Paths */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-gamboge-50 to-white">
        <div className="absolute inset-0 opacity-20">
          <svg
            className="w-full h-full text-primary"
            viewBox="0 0 696 316"
            fill="none"
          >
            {Array.from({ length: 20 }, (_, i) => (
              <motion.path
                key={i}
                d={`M-${380 - i * 10} -${189 + i * 8}C-${380 - i * 10} -${189 + i * 8} -${312 - i * 10} ${216 - i * 8} ${152 - i * 10} ${343 - i * 8}C${616 - i * 10} ${470 - i * 8} ${684 - i * 10} ${875 - i * 8} ${684 - i * 10} ${875 - i * 8}`}
                stroke="currentColor"
                strokeWidth={0.5 + i * 0.05}
                strokeOpacity={0.3}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "linear",
                }}
              />
            ))}
          </svg>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-gamboge-800 mb-6">
              Get In Touch
            </h1>
            <p className="text-xl text-gamboge-600 leading-relaxed">
              Let's discuss how we can bring your architectural vision to life
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <motion.a
                key={index}
                href={info.link}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-gradient-to-br from-gamboge-50 to-white p-6 rounded-2xl border-2 border-gamboge-200 hover:border-primary hover:shadow-xl transition-all duration-300"
              >
                <div className="w-12 h-12 bg-primary text-white rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <info.icon size={24} />
                </div>
                <h3 className="font-bold text-gamboge-800 mb-2">{info.title}</h3>
                <p className="text-gamboge-600">{info.content}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Map Section */}
      <section className="py-20 bg-gradient-to-br from-gamboge-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white p-8 rounded-2xl shadow-xl border-2 border-gamboge-200"
            >
              <h2 className="text-3xl font-bold text-gamboge-800 mb-6">
                Send us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-gamboge-700 font-semibold mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border-2 border-gamboge-200 focus:border-primary focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-gamboge-700 font-semibold mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border-2 border-gamboge-200 focus:border-primary focus:outline-none transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-gamboge-700 font-semibold mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border-2 border-gamboge-200 focus:border-primary focus:outline-none transition-colors"
                    placeholder="+91 1234567890"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-gamboge-700 font-semibold mb-2">
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border-2 border-gamboge-200 focus:border-primary focus:outline-none transition-colors"
                  >
                    <option value="">Select a subject</option>
                    <option value="residential">Residential Design</option>
                    <option value="commercial">Commercial Spaces</option>
                    <option value="urban">Urban Planning</option>
                    <option value="consultation">General Consultation</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-gamboge-700 font-semibold mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border-2 border-gamboge-200 focus:border-primary focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-lg hover:shadow-primary/50 flex items-center justify-center gap-2"
                >
                  Send Message
                  <Send size={20} />
                </button>
              </form>
            </motion.div>

            {/* Map and Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              {/* Map Placeholder */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-gamboge-200 h-80">
                <div className="w-full h-full bg-gradient-to-br from-gamboge-100 to-gamboge-200 flex items-center justify-center">
                  <div className="text-center text-gamboge-700">
                    <MapPin size={48} className="mx-auto mb-4 text-primary" />
                    <p className="font-semibold text-lg">Mayur Vihar, Delhi NCR</p>
                    <p className="text-sm mt-2">Interactive map will be integrated here</p>
                  </div>
                </div>
              </div>

              {/* Why Contact Us */}
              <div className="bg-white p-8 rounded-2xl shadow-xl border-2 border-gamboge-200">
                <h3 className="text-2xl font-bold text-gamboge-800 mb-4">
                  Why Choose Us?
                </h3>
                <ul className="space-y-3">
                  {[
                    "Free initial consultation",
                    "23 years of experience",
                    "Award-winning designs",
                    "Transparent pricing",
                    "On-time delivery",
                    "Personalized service",
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3 text-gamboge-700">
                      <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-sm">✓</span>
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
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
            <h2 className="text-4xl font-bold text-gamboge-800 mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                q: "What is your typical project timeline?",
                a: "Project timelines vary based on scope and complexity. Typically, residential projects take 3-6 months, while commercial projects may take 6-12 months from concept to completion.",
              },
              {
                q: "Do you offer free consultations?",
                a: "Yes! We offer a complimentary initial consultation to discuss your project requirements, vision, and budget.",
              },
              {
                q: "What areas do you serve?",
                a: "We primarily serve Delhi NCR and surrounding areas, including Mayur Vihar, Noida, Gurgaon, and Greater Delhi.",
              },
              {
                q: "What is included in your architectural services?",
                a: "Our services include concept design, detailed drawings, 3D visualizations, project management, contractor coordination, and site supervision.",
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-gamboge-50 to-white p-6 rounded-xl border-2 border-gamboge-200"
              >
                <h4 className="font-bold text-lg text-gamboge-800 mb-2">{faq.q}</h4>
                <p className="text-gamboge-600">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
