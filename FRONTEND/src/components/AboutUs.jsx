import React from 'react';
import { FaCheckCircle, FaUsers, FaRocket } from 'react-icons/fa';

const AboutUs = () => {
  return (
    <section className="py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 bg-gray-50 text-center">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-blue-600 mb-4 sm:mb-6 md:mb-8 uppercase tracking-wider">About Us</h2>
      
      <div className="max-w-4xl mx-auto px-2">
        <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-6 sm:mb-8 md:mb-8 leading-relaxed">
          NextGen IT Solutions is a leading technology consulting and software development company dedicated to transforming businesses through innovative digital solutions. With over a decade of experience, we've partnered with hundreds of companies to achieve their digital transformation goals.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-10 md:mb-12">
          <div className="p-6 sm:p-8 bg-white rounded-lg border-l-4 border-blue-600 shadow-md hover:shadow-lg transition-all">
            <FaUsers className="text-3xl sm:text-4xl text-blue-600 mx-auto mb-3 sm:mb-4" />
            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 sm:mb-3">Our Team</h3>
            <p className="text-sm sm:text-base text-gray-600">Over 50 talented professionals with diverse expertise in various technologies and domains</p>
          </div>

          <div className="p-6 sm:p-8 bg-white rounded-lg border-l-4 border-blue-600 shadow-md hover:shadow-lg transition-all">
            <FaRocket className="text-3xl sm:text-4xl text-blue-600 mx-auto mb-3 sm:mb-4" />
            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 sm:mb-3">Our Mission</h3>
            <p className="text-sm sm:text-base text-gray-600">To deliver innovative, scalable, and cost-effective technology solutions that drive business success</p>
          </div>

          <div className="p-6 sm:p-8 bg-white rounded-lg border-l-4 border-blue-600 shadow-md hover:shadow-lg transition-all">
            <FaCheckCircle className="text-3xl sm:text-4xl text-blue-600 mx-auto mb-3 sm:mb-4" />
            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 sm:mb-3">Our Values</h3>
            <p className="text-sm sm:text-base text-gray-600">Excellence, integrity, innovation, and customer satisfaction in everything we do</p>
          </div>
        </div>

        <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md text-left border-l-4 border-blue-600">
          <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4 sm:mb-4">What We Do</h3>
          <ul className="text-gray-700 space-y-2 sm:space-y-3">
            <li className="flex items-start">
              <FaCheckCircle className="text-blue-600 mr-2 sm:mr-3 mt-1 flex-shrink-0 text-lg" />
              <span className="text-sm sm:text-base">Web Application Development - Custom solutions using modern frameworks</span>
            </li>
            <li className="flex items-start">
              <FaCheckCircle className="text-blue-600 mr-2 sm:mr-3 mt-1 flex-shrink-0 text-lg" />
              <span className="text-sm sm:text-base">Mobile App Development - Native and cross-platform solutions</span>
            </li>
            <li className="flex items-start">
              <FaCheckCircle className="text-blue-600 mr-2 sm:mr-3 mt-1 flex-shrink-0 text-lg" />
              <span className="text-sm sm:text-base">Cloud Solutions - AWS, Azure, and Google Cloud services</span>
            </li>
            <li className="flex items-start">
              <FaCheckCircle className="text-blue-600 mr-2 sm:mr-3 mt-1 flex-shrink-0 text-lg" />
              <span className="text-sm sm:text-base">IT Consulting - Strategic guidance for digital transformation</span>
            </li>
            <li className="flex items-start">
              <FaCheckCircle className="text-blue-600 mr-2 sm:mr-3 mt-1 flex-shrink-0 text-lg" />
              <span className="text-sm sm:text-base">Maintenance & Support - Ongoing technical support and optimization</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
