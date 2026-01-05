"use client";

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
    // Handle form submission
    console.log("Form submitted:", formData);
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

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6" />,
      label: "Address",
      value: "Vasant Vihar, Delhi NCR, India",
    },
    {
      icon: <Phone className="w-6 h-6" />,
      label: "Phone",
      value: "+91-11-94282031",
      link: "tel:+911194282031",
    },
    {
      icon: <Phone className="w-6 h-6" />,
      label: "Alternative",
      value: "+91-8745512524",
      link: "tel:+918745512524",
    },
    {
      icon: <Mail className="w-6 h-6" />,
      label: "Email",
      value: "contact@hauzkhasarchite@hotmail.com",
      link: "mailto:contact@hauzkhasarchite@hotmail.com",
    },
    {
      icon: <Clock className="w-6 h-6" />,
      label: "Hours",
      value: "Mon-Fri: 10AM - 6PM, Sat: 10AM - 2PM",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-midnight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-light mb-6">
              Contact Us
            </h1>
            <p className="text-xl md:text-2xl text-light-dark">
              We&apos;d love to hear about your project. Get in touch with us today.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-midnight-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-light mb-8">
                Get in Touch
              </h2>

              <div className="space-y-6 mb-12">
                {contactInfo.map((info, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 bg-midnight border border-midnight-light/20 rounded-lg hover:border-navy-light transition-all duration-300"
                  >
                    <div className="text-navy-light flex-shrink-0">
                      {info.icon}
                    </div>
                    <div>
                      <div className="text-light-dark text-sm mb-1">
                        {info.label}
                      </div>
                      {info.link ? (
                        <a
                          href={info.link}
                          className="text-light hover:text-navy-light transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <div className="text-light">{info.value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map Placeholder */}
              <div className="aspect-video bg-midnight border border-midnight-light/20 rounded-lg overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-navy via-midnight to-midnight-dark flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-16 h-16 text-navy-light mx-auto mb-4" />
                    <p className="text-light-dark">Vasant Vihar, Delhi NCR</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-light mb-8">
                Send us a Message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-light mb-2 font-jost"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-midnight border border-midnight-light/20 rounded-lg text-light focus:border-navy-light focus:outline-none transition-colors"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-light mb-2 font-jost"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-midnight border border-midnight-light/20 rounded-lg text-light focus:border-navy-light focus:outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-light mb-2 font-jost"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-midnight border border-midnight-light/20 rounded-lg text-light focus:border-navy-light focus:outline-none transition-colors"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                <div>
                  <label
                    htmlFor="projectType"
                    className="block text-light mb-2 font-jost"
                  >
                    Project Type
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-midnight border border-midnight-light/20 rounded-lg text-light focus:border-navy-light focus:outline-none transition-colors"
                  >
                    <option value="">Select Project Type</option>
                    <option value="commercial">Commercial</option>
                    <option value="healthcare">Healthcare</option>
                    <option value="residential">Residential</option>
                    <option value="interior">Interior Design</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-light mb-2 font-jost"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-midnight border border-midnight-light/20 rounded-lg text-light focus:border-navy-light focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-navy hover:bg-navy-light transition-all duration-300 rounded-lg text-light font-jost font-medium shadow-lg flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="py-20 bg-midnight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-light mb-4">
              Prefer a Quick Call?
            </h2>
            <p className="text-light-dark text-lg">
              Our team is available during business hours to discuss your project
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+911194282031"
              className="px-8 py-4 bg-navy hover:bg-navy-light transition-all duration-300 rounded-lg text-light font-jost font-medium text-center shadow-lg"
            >
              Call +91-11-94282031
            </a>
            <a
              href="tel:+918745512524"
              className="px-8 py-4 border-2 border-light text-light hover:bg-light hover:text-midnight transition-all duration-300 rounded-lg font-jost font-medium text-center"
            >
              Call +91-8745512524
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
