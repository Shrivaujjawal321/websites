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
    // Here you would typically send the form data to your backend
    console.log("Form submitted:", formData);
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

  const faqs = [
    {
      question: "How do I start a project with Innovative Design Workshop?",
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
        "We primarily serve Delhi NCR including Hauz Khas, but also take on projects across India based on scope and requirements.",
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
  ];

  return (
    <div className="bg-dark pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-dark to-dark-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-alegreya font-bold text-primary mb-6">
              Let&apos;s Start a Conversation
            </h1>
            <p className="text-xl md:text-2xl text-primary-light font-alegreyaSans max-w-3xl mx-auto">
              We&apos;d love to hear about your project
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl md:text-4xl font-alegreya font-bold text-primary mb-8">
                  Get in Touch
                </h2>
                <p className="text-lg text-primary-light font-alegreyaSans mb-8">
                  Have a project in mind? We&apos;re here to help bring your vision to life. Reach out to us through any of the following channels.
                </p>
              </div>

              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-alegreya font-semibold text-primary mb-1">
                      Office Address
                    </h3>
                    <p className="text-primary-light font-alegreyaSans">
                      Innovative Design Workshop
                      <br />
                      Hauz Khas
                      <br />
                      Delhi NCR, India
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center">
                    <Phone className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-alegreya font-semibold text-primary mb-1">
                      Phone
                    </h3>
                    <p className="text-primary-light font-alegreyaSans">
                      Office:{" "}
                      <a
                        href="tel:+911140889258"
                        className="text-secondary hover:text-secondary-light transition-colors"
                      >
                        +91-11-40889258
                      </a>
                      <br />
                      Mobile:{" "}
                      <a
                        href="tel:+918836213597"
                        className="text-secondary hover:text-secondary-light transition-colors"
                      >
                        +91-8836213597
                      </a>
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center">
                    <Mail className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-alegreya font-semibold text-primary mb-1">
                      Email
                    </h3>
                    <p className="text-primary-light font-alegreyaSans">
                      General:{" "}
                      <a
                        href="mailto:contact@innovativedesig@rediffmail.com"
                        className="text-secondary hover:text-secondary-light transition-colors break-all"
                      >
                        contact@innovativedesig@rediffmail.com
                      </a>
                      <br />
                      Projects:{" "}
                      <a
                        href="mailto:projects@innovativedesignworkshop.com"
                        className="text-secondary hover:text-secondary-light transition-colors"
                      >
                        projects@innovativedesignworkshop.com
                      </a>
                    </p>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-alegreya font-semibold text-primary mb-1">
                      Business Hours
                    </h3>
                    <p className="text-primary-light font-alegreyaSans">
                      Monday - Friday: 10:00 AM - 6:00 PM
                      <br />
                      Saturday: 10:00 AM - 2:00 PM
                      <br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-dark-light border border-primary/20 rounded-lg p-8"
            >
              <h2 className="text-2xl md:text-3xl font-alegreya font-bold text-primary mb-6">
                Send Us a Message
              </h2>

              {isSubmitted && (
                <div className="mb-6 p-4 bg-secondary/20 border border-secondary rounded-lg">
                  <p className="text-primary font-alegreyaSans">
                    Thank you for reaching out! We&apos;ve received your message and will contact you within 24 hours.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-primary font-alegreyaSans mb-2"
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
                    className="w-full px-4 py-3 bg-dark border border-primary/20 rounded-lg text-primary-light font-alegreyaSans focus:outline-none focus:border-secondary transition-colors"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-primary font-alegreyaSans mb-2"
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
                    className="w-full px-4 py-3 bg-dark border border-primary/20 rounded-lg text-primary-light font-alegreyaSans focus:outline-none focus:border-secondary transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-primary font-alegreyaSans mb-2"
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
                    className="w-full px-4 py-3 bg-dark border border-primary/20 rounded-lg text-primary-light font-alegreyaSans focus:outline-none focus:border-secondary transition-colors"
                    placeholder="+91-XXXXXXXXXX"
                  />
                </div>

                <div>
                  <label
                    htmlFor="projectType"
                    className="block text-primary font-alegreyaSans mb-2"
                  >
                    Project Type *
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    required
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark border border-primary/20 rounded-lg text-primary-light font-alegreyaSans focus:outline-none focus:border-secondary transition-colors"
                  >
                    <option value="">Select project type</option>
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
                    className="block text-primary font-alegreyaSans mb-2"
                  >
                    Project Location
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark border border-primary/20 rounded-lg text-primary-light font-alegreyaSans focus:outline-none focus:border-secondary transition-colors"
                    placeholder="City, State"
                  />
                </div>

                <div>
                  <label
                    htmlFor="budget"
                    className="block text-primary font-alegreyaSans mb-2"
                  >
                    Budget Range
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark border border-primary/20 rounded-lg text-primary-light font-alegreyaSans focus:outline-none focus:border-secondary transition-colors"
                  >
                    <option value="">Select budget range</option>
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
                    className="block text-primary font-alegreyaSans mb-2"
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
                    className="w-full px-4 py-3 bg-dark border border-primary/20 rounded-lg text-primary-light font-alegreyaSans focus:outline-none focus:border-secondary transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-secondary hover:bg-secondary-dark transition duration-200 rounded-lg text-white font-alegreyaSans font-semibold shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
                >
                  <span>Send Message</span>
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-dark-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-alegreya font-bold text-primary mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-dark border border-primary/20 rounded-lg p-6"
              >
                <h3 className="text-xl font-alegreya font-bold text-primary mb-3">
                  {faq.question}
                </h3>
                <p className="text-primary-light font-alegreyaSans leading-relaxed">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-alegreya font-bold text-primary mb-6">
              Prefer to Talk?
            </h2>
            <p className="text-xl text-primary-light font-alegreyaSans mb-8">
              Call us directly for immediate assistance
            </p>
            <a
              href="tel:+918836213597"
              className="inline-flex items-center px-8 py-4 bg-secondary hover:bg-secondary-dark transition duration-200 rounded-lg text-white font-alegreyaSans font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <Phone className="w-5 h-5 mr-2" />
              +91-8836213597
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
