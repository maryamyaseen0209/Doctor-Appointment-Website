export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Logo & About */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-600 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
                🩺
              </div>
              <span className="text-2xl font-bold text-gray-800">MediBook</span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              MediBook helps you book appointments with trusted doctors easily
              and quickly. Your health, our priority.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-gray-800 font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">Home</a></li>
              <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">All Doctors</a></li>
              <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">About Us</a></li>
              <li><a href="#" className="text-gray-600 hover:text-blue-600 transition">Contact Us</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-gray-800 font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-600">Doctor Appointment</li>
              <li className="text-gray-600">Online Consultation</li>
              <li className="text-gray-600">Health Records</li>
              <li className="text-gray-600">Admin Panel</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-gray-800 font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>Email: support@medibook.com</li>
              <li>Phone: +92 300 1234567</li>
              <li>Location: Pakistan</li>
            </ul>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} MediBook. All rights reserved.
          </p>

          <div className="flex space-x-4 text-gray-500">
            <a href="#" className="hover:text-blue-600 transition">Privacy Policy</a>
            <a href="#" className="hover:text-blue-600 transition">Terms</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
