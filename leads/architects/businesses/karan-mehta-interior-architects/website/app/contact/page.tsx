"use client";

import { Button } from "@/components/ui/button";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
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
    // Form submission logic would go here
    console.log("Form submitted:", formData);
    alert("Thank you for your inquiry! We will get back to you soon.");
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
      icon: MapPin,
      title: "Address",
      details: ["Defence Colony", "Delhi NCR, India"],
    },
    {
      icon: Phone,
      title: "Phone",
      details: ["+91-11-37235692", "+91-7094824221"],
    },
    {
      icon: Mail,
      title: "Email",
      details: ["contact@karanmehtainter@outlook.com"],
    },
    {
      icon: Clock,
      title: "Hours",
      details: ["Mon-Fri: 10AM - 6PM", "Sat: 10AM - 2PM"],
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-white dark:bg-dark-950 overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.08}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%]",
          )}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-dark-900 dark:text-sky-50 mb-6">
              Get in <span className="text-gradient-azure">Touch</span>
            </h1>
            <p className="text-xl text-dark-600 dark:text-sky-200">
              We'd love to hear about your project. Let's create something
              extraordinary together.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-sky-50 dark:bg-dark-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-dark-900 dark:text-sky-50 mb-8">
                Contact Information
              </h2>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-6 bg-white dark:bg-dark-800 rounded-xl shadow-md"
                  >
                    <div className="w-12 h-12 bg-azure rounded-lg flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-dark-900 dark:text-sky-50 mb-2">
                        {info.title}
                      </h3>
                      {info.details.map((detail, idx) => (
                        <p
                          key={idx}
                          className="text-dark-600 dark:text-sky-200"
                        >
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 bg-azure rounded-xl text-white">
                <h3 className="text-xl font-bold mb-4">Why Choose Us?</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-white rounded-full"></span>
                    11 years of architectural excellence
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-white rounded-full"></span>
                    56+ successfully completed projects
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-white rounded-full"></span>
                    Dedicated team of 9 professionals
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-white rounded-full"></span>
                    100% client satisfaction rate
                  </li>
                </ul>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-dark-900 dark:text-sky-50 mb-8">
                Send us a Message
              </h2>
              <form
                onSubmit={handleSubmit}
                className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-8 space-y-6"
              >
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-dark-700 dark:text-sky-200 mb-2"
                  >
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-dark-300 dark:border-dark-700 bg-white dark:bg-dark-900 text-dark-900 dark:text-sky-50 focus:outline-none focus:ring-2 focus:ring-azure"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-dark-700 dark:text-sky-200 mb-2"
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
                    className="w-full px-4 py-3 rounded-lg border border-dark-300 dark:border-dark-700 bg-white dark:bg-dark-900 text-dark-900 dark:text-sky-50 focus:outline-none focus:ring-2 focus:ring-azure"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-dark-700 dark:text-sky-200 mb-2"
                  >
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-dark-300 dark:border-dark-700 bg-white dark:bg-dark-900 text-dark-900 dark:text-sky-50 focus:outline-none focus:ring-2 focus:ring-azure"
                    placeholder="+91-XXXXXXXXXX"
                  />
                </div>

                <div>
                  <label
                    htmlFor="projectType"
                    className="block text-sm font-medium text-dark-700 dark:text-sky-200 mb-2"
                  >
                    Project Type *
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    required
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-dark-300 dark:border-dark-700 bg-white dark:bg-dark-900 text-dark-900 dark:text-sky-50 focus:outline-none focus:ring-2 focus:ring-azure"
                  >
                    <option value="">Select Project Type</option>
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="interior">Interior Design</option>
                    <option value="landscape">Landscape</option>
                    <option value="heritage">Heritage Conservation</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-dark-700 dark:text-sky-200 mb-2"
                  >
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-dark-300 dark:border-dark-700 bg-white dark:bg-dark-900 text-dark-900 dark:text-sky-50 focus:outline-none focus:ring-2 focus:ring-azure resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="h-96 bg-dark-200 dark:bg-dark-800">
        <div className="w-full h-full flex items-center justify-center text-dark-600 dark:text-sky-200">
          <div className="text-center">
            <MapPin className="w-16 h-16 mx-auto mb-4 text-azure" />
            <p className="text-lg">Defence Colony, Delhi NCR, India</p>
          </div>
        </div>
      </section>
    </>
  );
}
