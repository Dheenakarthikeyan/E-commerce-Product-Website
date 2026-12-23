import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Truck,
  Headphones,
  RefreshCw,
  Award,
  Users,
  ShoppingBag,
  Star,
} from "lucide-react";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import PageTitle from "../components/PageTitle";

const About = () => {
  const features = [
    {
      icon: Truck,
      title: "Fast & Free Shipping",
      description: "Quick delivery right to your doorstep on eligible orders nationwide.",
    },
    {
      icon: ShieldCheck,
      title: "100% Secure Payments",
      description: "All transactions are encrypted with the highest level of banking security.",
    },
    {
      icon: RefreshCw,
      title: "Easy 7-Day Returns",
      description: "Not satisfied with your order? Return hassle-free within 7 days.",
    },
    {
      icon: Headphones,
      title: "24/7 Customer Support",
      description: "Our dedicated support team is here to assist you whenever you need help.",
    },
  ];

  const stats = [
    { label: "Active Customers", value: "50,000+", icon: Users },
    { label: "Products Available", value: "10,000+", icon: ShoppingBag },
    { label: "Positive Ratings", value: "4.9 / 5", icon: Star },
    { label: "Quality Certified", value: "100%", icon: Award },
  ];

  return (
    <>
      <PageTitle title="About Us | Shopping Hub" />
      <Navigation />

      <div className="bg-gray-50 min-h-screen">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 text-white py-20 px-4">
          <div className="max-w-5xl mx-auto text-center">
            <span className="bg-blue-500/30 text-blue-200 text-xs uppercase font-bold tracking-wider px-3.5 py-1.5 rounded-full inline-block mb-4 border border-blue-400/30">
              Welcome to Shopping Hub
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
              Redefining Your Everyday <br className="hidden sm:inline" /> Online Shopping Experience
            </h1>
            <p className="text-blue-100 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
              We bring you premium products across electronics, fashion, and lifestyle at the most
              competitive prices, backed by unmatched customer satisfaction.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="max-w-6xl mx-auto px-4 -mt-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-xl shadow-md border p-6 text-center transform transition hover:-translate-y-1"
                >
                  <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-3">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                    {stat.value}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 mt-1 font-medium">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Our Mission Section */}
        <div className="max-w-6xl mx-auto px-4 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-blue-600 font-bold uppercase tracking-wider text-xs">
                Our Mission
              </span>
              <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-6">
                Passionate About Quality, Built for You
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Founded with a simple vision, Shopping Hub was created to connect shoppers directly with
                top-tier curated products. We believe that online shopping should be seamless, dependable,
                and exciting.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                From stringent quality testing to swift deliveries and responsive customer service, every
                detail of our platform is designed around delivering the best possible value to you.
              </p>
              <Link
                to="/products"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3.5 rounded-lg shadow-md transition"
              >
                Explore Our Collection
              </Link>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=800&q=80"
                alt="Shopping Hub Experience"
                className="rounded-2xl shadow-xl w-full object-cover h-[380px]"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-5 rounded-xl shadow-lg border hidden sm:block max-w-xs">
                <p className="text-sm font-semibold text-gray-800">
                  "Shopping Hub is our go-to store for quality and reliability."
                </p>
                <span className="text-xs text-blue-600 font-medium block mt-2">
                  — Happy Customer
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="bg-white py-16 border-t">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-blue-600 font-bold uppercase tracking-wider text-xs">
                Why Choose Us
              </span>
              <h2 className="text-3xl font-bold text-gray-900 mt-2">
                We Guarantee The Best Experience
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, idx) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 rounded-xl border border-gray-100 bg-gray-50/50 hover:bg-white hover:shadow-lg transition"
                  >
                    <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-4">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default About;