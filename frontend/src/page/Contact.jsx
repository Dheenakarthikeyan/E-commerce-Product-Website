import React, { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, MessageSquareCheck } from "lucide-react";
import toast from "react-hot-toast";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import PageTitle from "../components/PageTitle";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Thank you! Your message has been sent successfully.");
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    }, 600);
  };

  const contactCards = [
    {
      icon: Phone,
      title: "Call Us Directly",
      description: "Mon-Sat from 9am to 8pm IST",
      detail: "+91 98765 43210",
      href: "tel:+919876543210",
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "We usually reply within 24 hours",
      detail: "support@example.com",
      href: "mailto:support@example.com",
    },
    {
      icon: MapPin,
      title: "Headquarters",
      description: "Our regional fulfillment office",
      detail: "Tamil Nadu, India",
      href: "#",
    },
    {
      icon: Clock,
      title: "Working Hours",
      description: "Customer service operating schedule",
      detail: "Monday – Saturday (9:00 AM – 8:00 PM)",
      href: "#",
    },
  ];

  return (
    <>
      <PageTitle title="Contact Us | Shopping Hub" />
      <Navigation />

      <div className="bg-gray-50 min-h-screen py-12 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-blue-600 font-bold uppercase tracking-wider text-xs">
              Get In Touch
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2 mb-4">
              We'd Love to Hear From You
            </h1>
            <p className="text-gray-600 text-sm sm:text-base">
              Have questions about your order, products, or feedback? Send us a message and our team will get in touch with you shortly.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {contactCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-xl shadow-sm border p-6 text-center hover:shadow-md transition"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-4">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-bold text-gray-800 text-base">{card.title}</h3>
                  <p className="text-xs text-gray-500 mt-1 mb-3">{card.description}</p>
                  <a
                    href={card.href}
                    className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition block"
                  >
                    {card.detail}
                  </a>
                </div>
              );
            })}
          </div>

          {/* Form & Info Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border p-6 sm:p-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <MessageSquareCheck className="text-blue-600" size={26} />
                Send Us a Message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className="w-full border rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 transition"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full border rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 transition"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="How can we help you?"
                    className="w-full border rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Your Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={5}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your inquiry or feedback in detail..."
                    className="w-full border rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold px-8 py-3 rounded-lg shadow transition"
                >
                  <Send size={18} />
                  {submitting ? "Sending..." : "Submit Message"}
                </button>
              </form>
            </div>

            {/* Sidebar FAQ / Info */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl text-white p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold mb-3">Customer Service Guarantee</h3>
                <p className="text-blue-100 text-sm leading-relaxed mb-6">
                  Every message is reviewed by our dedicated customer care team. For urgent order inquiries, please include your Order ID in the message.
                </p>

                <div className="space-y-4 pt-4 border-t border-blue-500/50">
                  <div>
                    <h4 className="font-semibold text-sm">Need quick answers?</h4>
                    <p className="text-xs text-blue-200 mt-0.5">
                      Check your order status under My Orders in your profile.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">Return & Refunds</h4>
                    <p className="text-xs text-blue-200 mt-0.5">
                      Hassle-free 7-day returns on delivered items.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-blue-500/50 text-xs text-blue-200">
                Shopping Hub © {new Date().getFullYear()} • Dedicated Customer Support
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Contact;
