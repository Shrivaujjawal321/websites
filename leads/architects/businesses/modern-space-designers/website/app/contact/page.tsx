"use client";

import { useState } from "react";
import Image from "next/image";
import { Mail, Phone, MapPin, Send, Clock } from "lucide-react";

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
    // Handle form submission
    console.log("Form submitted:", formData);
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
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-b from-sage/5 to-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-unna text-5xl md:text-6xl lg:text-7xl font-bold text-forest mb-6">
              Get in Touch
            </h1>
            <p className="font-poppins text-xl md:text-2xl text-forest/80 leading-relaxed">
              Let's discuss your vision and bring it to life with exceptional architecture
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="font-unna text-4xl md:text-5xl font-bold text-forest mb-8">
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block font-poppins font-medium text-forest mb-2"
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
                    className="w-full px-4 py-3 border-2 border-sage/20 rounded-lg focus:border-sage focus:outline-none transition-colors font-poppins"
                    placeholder="John Doe"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="email"
                      className="block font-poppins font-medium text-forest mb-2"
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
                      className="w-full px-4 py-3 border-2 border-sage/20 rounded-lg focus:border-sage focus:outline-none transition-colors font-poppins"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block font-poppins font-medium text-forest mb-2"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-sage/20 rounded-lg focus:border-sage focus:outline-none transition-colors font-poppins"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block font-poppins font-medium text-forest mb-2"
                  >
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-sage/20 rounded-lg focus:border-sage focus:outline-none transition-colors font-poppins bg-white"
                  >
                    <option value="">Select a subject</option>
                    <option value="residential">Residential Design</option>
                    <option value="educational">Educational Spaces</option>
                    <option value="consultation">General Consultation</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-poppins font-medium text-forest mb-2"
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
                    className="w-full px-4 py-3 border-2 border-sage/20 rounded-lg focus:border-sage focus:outline-none transition-colors font-poppins resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-sage text-white font-poppins font-semibold rounded-lg hover:bg-eucalyptus transition-all duration-300 hover:shadow-xl hover:scale-105"
                >
                  Send Message
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="font-unna text-4xl md:text-5xl font-bold text-forest mb-8">
                  Contact Information
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-sage/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-sage" />
                    </div>
                    <div>
                      <h3 className="font-poppins font-semibold text-forest mb-1">
                        Office Location
                      </h3>
                      <p className="font-poppins text-forest/70">
                        Defence Colony<br />
                        Delhi NCR, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-sage/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-sage" />
                    </div>
                    <div>
                      <h3 className="font-poppins font-semibold text-forest mb-1">
                        Phone
                      </h3>
                      <a
                        href="tel:+911144275103"
                        className="font-poppins text-forest/70 hover:text-sage transition-colors"
                      >
                        +91-11-44275103
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-sage/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-sage" />
                    </div>
                    <div>
                      <h3 className="font-poppins font-semibold text-forest mb-1">
                        Email
                      </h3>
                      <a
                        href="mailto:info@modernspacedesi.com"
                        className="font-poppins text-forest/70 hover:text-sage transition-colors"
                      >
                        info@modernspacedesi.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-sage/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-sage" />
                    </div>
                    <div>
                      <h3 className="font-poppins font-semibold text-forest mb-1">
                        Business Hours
                      </h3>
                      <p className="font-poppins text-forest/70">
                        Monday - Friday: 9:00 AM - 6:00 PM<br />
                        Saturday: 10:00 AM - 4:00 PM<br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Image */}
              <div className="relative h-64 rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
                  alt="Modern Space Designers office"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-white to-sage/5">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-unna text-4xl md:text-5xl lg:text-6xl font-bold text-forest mb-4">
              Find Us
            </h2>
            <p className="font-poppins text-lg text-forest/70">
              Located in the heart of Defence Colony
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-sage/10 to-eucalyptus/10 rounded-2xl p-8 md:p-12 border border-sage/20">
              <div className="aspect-video bg-white rounded-xl overflow-hidden shadow-lg flex items-center justify-center">
                <div className="text-center p-8">
                  <MapPin className="w-16 h-16 text-sage mx-auto mb-4" />
                  <p className="font-poppins text-forest/60">
                    Map integration placeholder
                  </p>
                  <p className="font-poppins text-sm text-forest/50 mt-2">
                    Defence Colony, Delhi NCR
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-unna text-4xl md:text-5xl lg:text-6xl font-bold text-forest mb-4">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-6">
              {[
                {
                  question: "What is your typical project timeline?",
                  answer:
                    "Project timelines vary based on scope and complexity. A typical residential design project takes 3-6 months from initial consultation to final delivery. We'll provide a detailed timeline during our initial consultation.",
                },
                {
                  question: "Do you offer consultation services?",
                  answer:
                    "Yes, we offer initial consultations to understand your needs and discuss how we can help bring your vision to life. Contact us to schedule a consultation.",
                },
                {
                  question: "What areas do you serve?",
                  answer:
                    "We are based in Defence Colony and primarily serve Delhi NCR and surrounding areas. We also take on select projects in other locations.",
                },
                {
                  question: "What is included in your design services?",
                  answer:
                    "Our services include comprehensive design documentation, 3D visualizations, material specifications, project coordination, and site supervision. We tailor our services to meet your specific needs.",
                },
              ].map((faq, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-sage/5 to-transparent p-6 md:p-8 rounded-2xl border border-sage/10"
                >
                  <h3 className="font-unna text-xl md:text-2xl font-bold text-forest mb-3">
                    {faq.question}
                  </h3>
                  <p className="font-poppins text-forest/70 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
