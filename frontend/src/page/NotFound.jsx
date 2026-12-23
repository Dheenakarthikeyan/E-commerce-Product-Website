import React from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, Home, ShoppingBag } from "lucide-react";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import PageTitle from "../components/PageTitle";

const NotFound = () => {
  return (
    <>
      <PageTitle title="404 Page Not Found | Shopping Hub" />
      <Navigation />

      <div className="min-h-[70vh] bg-gray-50 flex items-center justify-center px-4 py-16">
        <div className="bg-white rounded-2xl shadow-sm border max-w-md w-full p-8 text-center">
          <div className="w-20 h-20 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertTriangle size={42} />
          </div>

          <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight">404</h1>
          <h2 className="text-xl font-bold text-gray-800 mt-2 mb-3">Page Not Found</h2>
          <p className="text-gray-500 text-sm leading-relaxed mb-8">
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to="/"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition"
            >
              <Home size={18} />
              Home Page
            </Link>
            <Link
              to="/products"
              className="flex-1 inline-flex items-center justify-center gap-2 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold py-3 px-4 rounded-lg transition"
            >
              <ShoppingBag size={18} />
              Browse Products
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default NotFound;
