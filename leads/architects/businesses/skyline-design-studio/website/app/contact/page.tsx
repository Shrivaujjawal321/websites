"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { useState } from "react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Location",
    details: "Nehru Place, Delhi NCR",
  },
  {
    icon: Phone,
    title: "Phone",
    details: "+91-11-52189987",
    link: "tel:+911152189987",
  },
  {
    icon: Mail,
    title: "Email",
    details: "info@skylinedesignst.com",
    link: "mailto:info@skylinedesignst.com",
  },
  {
    icon: Clock,
    title: "Working Hours",
    details: "Mon - Sat: 9:00 AM - 6:00 PM",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic here
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We will get back to you soon.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-secondary">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-heading text-5xl md:text-7xl font-bold text-accent mb-6">
              Get in <span className="text-primary">Touch</span>
            </h1>
            <p className="font-body text-xl text-accent-dark leading-relaxed">
              Ready to start your architectural journey? Let's discuss your vision and create something extraordinary together.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-secondary-light">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                className="bg-secondary p-6 rounded-2xl border border-primary/20 hover:border-primary transition-all duration-300 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <info.icon className="text-primary mx-auto mb-4" size={40} />
                <h3 className="font-heading text-xl font-bold text-accent mb-2">
                  {info.title}
                </h3>
                {info.link ? (
                  <a
                    href={info.link}
                    className="font-body text-accent-dark hover:text-primary transition-colors"
                  >
                    {info.details}
                  </a>
                ) : (
                  <p className="font-body text-accent-dark">{info.details}</p>
                )}
              </motion.div>
            ))}
          </div>

          {/* Contact Form and Map */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-heading text-4xl font-bold text-accent mb-6">
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="font-body text-accent block mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-secondary border border-primary/20 rounded-lg text-accent focus:border-primary focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="font-body text-accent block mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-secondary border border-primary/20 rounded-lg text-accent focus:border-primary focus:outline-none transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="font-body text-accent block mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-secondary border border-primary/20 rounded-lg text-accent focus:border-primary focus:outline-none transition-colors"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="font-body text-accent block mb-2"
                  >
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-secondary border border-primary/20 rounded-lg text-accent focus:border-primary focus:outline-none transition-colors"
                  >
                    <option value="">Select a subject</option>
                    <option value="landscape">Landscape Architecture</option>
                    <option value="heritage">Heritage Conservation</option>
                    <option value="consultation">General Consultation</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="font-body text-accent block mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className="w-full px-4 py-3 bg-secondary border border-primary/20 rounded-lg text-accent focus:border-primary focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary-dark text-secondary px-8 py-4 rounded-lg font-body font-semibold transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  Send Message
                  <Send className="group-hover:translate-x-1 transition-transform" size={20} />
                </button>
              </form>
            </motion.div>

            {/* Map and Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-heading text-4xl font-bold text-accent mb-6">
                Visit Our Office
              </h2>

              {/* Map Placeholder */}
              <div className="bg-secondary rounded-2xl overflow-hidden mb-6 h-[400px] relative border border-primary/20">
                <img
                  src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=800&h=600&fit=crop"
                  alt="Office Location"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="font-heading text-2xl font-bold text-accent mb-2">
                    Nehru Place, Delhi NCR
                  </p>
                  <p className="font-body text-accent-dark">
                    Easily accessible location in the heart of Delhi
                  </p>
                </div>
              </div>

              {/* Additional Info */}
              <div className="bg-secondary p-8 rounded-2xl border border-primary/20">
                <h3 className="font-heading text-2xl font-bold text-accent mb-4">
                  Why Visit Us?
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 font-body text-accent-dark">
                    <span className="text-primary mt-1">•</span>
                    <span>Free initial consultation to discuss your project</span>
                  </li>
                  <li className="flex items-start gap-3 font-body text-accent-dark">
                    <span className="text-primary mt-1">•</span>
                    <span>View our portfolio of completed projects</span>
                  </li>
                  <li className="flex items-start gap-3 font-body text-accent-dark">
                    <span className="text-primary mt-1">•</span>
                    <span>Meet our experienced team of architects</span>
                  </li>
                  <li className="flex items-start gap-3 font-body text-accent-dark">
                    <span className="text-primary mt-1">•</span>
                    <span>Explore material samples and design options</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-accent mb-4">
              Frequently Asked Questions
            </h2>
            <p className="font-body text-accent-dark text-lg max-w-2xl mx-auto">
              Quick answers to common questions about our services
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-4">
            {[
              {
                q: "What services do you offer?",
                a: "We specialize in Landscape Architecture and Heritage Conservation, offering comprehensive design, planning, and execution services.",
              },
              {
                q: "How long does a typical project take?",
                a: "Project timelines vary based on scope and complexity, ranging from a few months for smaller projects to over a year for larger developments.",
              },
              {
                q: "Do you offer free consultations?",
                a: "Yes, we offer a complimentary initial consultation to discuss your project requirements and vision.",
              },
              {
                q: "What areas do you serve?",
                a: "While based in Nehru Place, we serve clients across Delhi NCR and surrounding regions.",
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                className="bg-secondary-light p-6 rounded-xl border border-primary/20"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <h3 className="font-heading text-xl font-bold text-accent mb-3">
                  {faq.q}
                </h3>
                <p className="font-body text-accent-dark leading-relaxed">
                  {faq.a}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
