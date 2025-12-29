import React, { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to a backend
    console.log('Form submitted:', formData);
    alert('Thank you for reaching out! We will contact you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section className="py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 bg-gray-50 text-gray-800">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-center mb-3 sm:mb-4 md:mb-4 text-blue-600 uppercase tracking-wider">Get In Touch</h2>
      <p className="text-sm sm:text-base md:text-lg text-gray-600 text-center mb-8 sm:mb-10 md:mb-12 max-w-2xl mx-auto px-2">Have any questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 px-2">
        {/* Contact Information */}
        <div className="space-y-6 sm:space-y-8">
          <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4 sm:mb-6">Contact Information</h3>
          
          <div className="flex items-start space-x-3 sm:space-x-4">
            <FaPhone className="text-blue-600 text-xl sm:text-2xl mt-1 flex-shrink-0" />
            <div>
              <h4 className="text-base sm:text-lg font-semibold text-gray-800 mb-1">Phone</h4>
              <p className="text-sm sm:text-base text-gray-600">+1 (555) 123-4567</p>
              <p className="text-sm sm:text-base text-gray-600">+1 (555) 987-6543</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 sm:space-x-4">
            <FaEnvelope className="text-blue-600 text-xl sm:text-2xl mt-1 flex-shrink-0" />
            <div>
              <h4 className="text-base sm:text-lg font-semibold text-gray-800 mb-1">Email</h4>
              <p className="text-sm sm:text-base text-gray-600">info@nextgenitsolutions.com</p>
              <p className="text-sm sm:text-base text-gray-600">support@nextgenitsolutions.com</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 sm:space-x-4">
            <FaMapMarkerAlt className="text-blue-600 text-xl sm:text-2xl mt-1 flex-shrink-0" />
            <div>
              <h4 className="text-base sm:text-lg font-semibold text-gray-800 mb-1">Address</h4>
              <p className="text-sm sm:text-base text-gray-600">123 Tech Street</p>
              <p className="text-sm sm:text-base text-gray-600">San Francisco, CA 94105</p>
              <p className="text-sm sm:text-base text-gray-600">USA</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md border-l-4 border-blue-600">
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            <div>
              <label htmlFor="name" className="block text-xs sm:text-sm font-semibold text-gray-800 mb-2">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-gray-50 border border-gray-300 rounded-lg px-3 sm:px-4 py-2 text-sm sm:text-base text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="Your Name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-xs sm:text-sm font-semibold text-gray-800 mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-gray-50 border border-gray-300 rounded-lg px-3 sm:px-4 py-2 text-sm sm:text-base text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-xs sm:text-sm font-semibold text-gray-800 mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                className="w-full bg-gray-50 border border-gray-300 rounded-lg px-3 sm:px-4 py-2 text-sm sm:text-base text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none"
                placeholder="Your message here..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 sm:py-3 text-sm sm:text-base rounded-lg transition-all transform hover:translate-y-[-2px] shadow-md"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
