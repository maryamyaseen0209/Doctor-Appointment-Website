import React from 'react';
import Footer from '../../components/footer/footer';
import Navbar from '../../components/navBar/navBar';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
        <Navbar/>
      <div className="max-w-6xl mx-auto py-16 px-5">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            About HealthConnect
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            We're committed to making quality healthcare more accessible by connecting patients 
            with trusted doctors in a simple, reliable, and efficient way.
          </p>
        </div>

        {/* Mission & Values */}
        <div className="grid md:grid-cols-2 gap-10 mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
            <h3 className="text-2xl font-semibold text-gray-800 mb-5">Our Mission</h3>
            <p className="text-gray-700 leading-relaxed">
              To bridge the gap between patients and healthcare providers by offering a seamless, 
              transparent, and secure platform for booking appointments, reducing wait times, 
              and empowering people to take control of their health.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
            <h3 className="text-2xl font-semibold text-gray-800 mb-5">Our Values</h3>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start">
                <span className="text-blue-600 font-bold mr-3">•</span>
                <span><strong>Trust</strong> — Verified doctors and secure data handling</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 font-bold mr-3">•</span>
                <span><strong>Accessibility</strong> — Healthcare made simple for everyone</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 font-bold mr-3">•</span>
                <span><strong>Transparency</strong> — Clear information, no hidden fees</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 font-bold mr-3">•</span>
                <span><strong>Care</strong> — Designed with patients and doctors in mind</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Closing */}
        <div className="text-center">
          <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed mb-8">
            HealthConnect was founded with one clear goal: to make finding and booking quality 
            healthcare easier, faster, and more reliable for people across Pakistan.
          </p>
          <p className="text-gray-600 font-medium">
            Thank you for trusting us with your health journey.
          </p>
        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default About;