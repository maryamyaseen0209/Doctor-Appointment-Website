import React from 'react';
import Navbar from '../../components/navBar/navBar';
import Footer from '../../components/footer/footer';

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-50">
        <Navbar/>
      <div className="max-w-5xl mx-auto  py-16 px-5">
        {/* Header */}
        <div className="text-center mb-14">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-5">
            Get in Touch
          </h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Have questions or need assistance? We're here to help.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-10">
          {/* Contact Information */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 h-full">
              <h3 className="text-2xl font-semibold text-gray-800 mb-6">Contact Information</h3>
              
              <div className="space-y-8 text-gray-700">
                <div>
                  <p className="font-medium text-gray-800 mb-1">Email</p>
                  <a href="mailto:support@healthconnect.pk" className="text-blue-600 hover:underline">
                    support@healthconnect.pk
                  </a>
                </div>

                <div>
                  <p className="font-medium text-gray-800 mb-1">Phone</p>
                  <p>+92 321 1234567</p>
                  <p className="text-sm text-gray-500 mt-1">Monday – Saturday, 9:00 AM – 8:00 PM</p>
                </div>

                <div>
                  <p className="font-medium text-gray-800 mb-1">Response Time</p>
                  <p>We usually reply within 1–2 hours during business hours</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-3">
            <form className="bg-white rounded-2xl shadow-lg p-8 md:p-10 border border-gray-100">
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-5 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="w-full px-5 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    rows="6"
                    className="w-full px-5 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition resize-none"
                    placeholder="How can we assist you today?"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-md transition-all duration-200"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Final Note */}
        <p className="text-center text-gray-600 mt-12">
          We appreciate your feedback and will get back to you as soon as possible.
        </p>
      </div>
      <Footer/>
    </div>
  );
};

export default Contact;