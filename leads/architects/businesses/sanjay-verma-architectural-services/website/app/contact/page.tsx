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
    console.log(formData);
    alert("Thank you for your message! We will get back to you soon.");
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Location",
      details: ["Mayur Vihar", "Delhi NCR, India"],
    },
    {
      icon: Phone,
      title: "Phone",
      details: ["+91-11-23761837"],
      link: "tel:+911123761837",
    },
    {
      icon: Mail,
      title: "Email",
      details: ["contact@sanjayvermaarch@gmail.com"],
      link: "mailto:contact@sanjayvermaarch@gmail.com",
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Monday - Friday: 9:00 AM - 6:00 PM", "Saturday: 10:00 AM - 4:00 PM"],
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-payne-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-neuton font-bold text-payne-dark mb-6">
              Get in Touch
            </h1>
            <p className="text-xl text-payne-700 max-w-3xl mx-auto font-chivo">
              Let's discuss your architectural vision and bring it to life
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-neuton font-bold text-payne-dark mb-6">
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-payne-700 font-chivo font-semibold mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-payne-200 focus:border-payne-primary focus:ring-2 focus:ring-payne-primary/20 outline-none transition-all font-chivo"
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-payne-700 font-chivo font-semibold mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-payne-200 focus:border-payne-primary focus:ring-2 focus:ring-payne-primary/20 outline-none transition-all font-chivo"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-payne-700 font-chivo font-semibold mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-payne-200 focus:border-payne-primary focus:ring-2 focus:ring-payne-primary/20 outline-none transition-all font-chivo"
                      placeholder="+91 1234567890"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-payne-700 font-chivo font-semibold mb-2">
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-payne-200 focus:border-payne-primary focus:ring-2 focus:ring-payne-primary/20 outline-none transition-all font-chivo"
                  >
                    <option value="">Select a subject</option>
                    <option value="heritage">Heritage Conservation</option>
                    <option value="residential">Residential Design</option>
                    <option value="commercial">Commercial Spaces</option>
                    <option value="consultation">General Consultation</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-payne-700 font-chivo font-semibold mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 rounded-lg border border-payne-200 focus:border-payne-primary focus:ring-2 focus:ring-payne-primary/20 outline-none transition-all resize-none font-chivo"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-payne-primary text-white px-8 py-4 rounded-lg hover:bg-payne-dark transition-colors font-chivo font-semibold shadow-md hover:shadow-lg flex items-center justify-center space-x-2 group"
                >
                  <span>Send Message</span>
                  <Send className="group-hover:translate-x-1 transition-transform" size={20} />
                </button>
              </form>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-neuton font-bold text-payne-dark mb-6">
                  Contact Information
                </h2>
                <p className="text-lg text-payne-700 font-chivo mb-8">
                  Reach out to us through any of the following channels. We're here to help bring
                  your architectural vision to life.
                </p>
              </div>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-payne-50 p-6 rounded-xl border border-payne-200 hover:shadow-md transition-all duration-300"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-payne-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <info.icon className="text-payne-primary" size={24} />
                      </div>
                      <div>
                        <h3 className="text-lg font-neuton font-bold text-payne-dark mb-2">
                          {info.title}
                        </h3>
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="text-payne-700 font-chivo">
                            {info.link ? (
                              <a
                                href={info.link}
                                className="hover:text-payne-primary transition-colors"
                              >
                                {detail}
                              </a>
                            ) : (
                              detail
                            )}
                          </p>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Map Placeholder */}
              <div className="bg-payne-100 h-64 rounded-xl overflow-hidden border border-payne-200">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="text-payne-primary mx-auto mb-2" size={48} />
                    <p className="text-payne-700 font-chivo">
                      Mayur Vihar, Delhi NCR
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-payne-dark text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-neuton font-bold mb-6">
              Visit Our Office
            </h2>
            <p className="text-xl text-payne-200 mb-10 max-w-2xl mx-auto font-chivo">
              Schedule an appointment to visit our office and discuss your project in person
            </p>
            <a
              href="tel:+911123761837"
              className="inline-flex items-center bg-payne-light text-payne-dark px-8 py-4 rounded-lg hover:bg-white transition-colors font-chivo font-semibold shadow-lg hover:shadow-xl"
            >
              <Phone className="mr-2" size={20} />
              Call to Schedule
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
