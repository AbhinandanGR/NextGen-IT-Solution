import React from 'react';
import webDevelopmentIcon from '../assets/icons/web.png'; // Example path
import appdevelopmentIcon from '../assets/icons/app.png'; // Example path
import itConsultingIcon from '../assets/icons/Itsol.png'; // Example path
import seoMarketingIcon from '../assets/icons/dbcreation.png';
import iotIcon from '../assets/icons/IOT.png'; // Example path
import cybersecurityIcon from '../assets/icons/Cybersecurity.png';
import dbMigrationIcon from '../assets/icons/dbmigration.png';
import databaseIcon from '../assets/icons/database.png';
import arrowIcon from '../assets/icons/right-arrow.png';
import '../CSS/services.css';

const Services = () => {
  return (
    <section className="py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 text-center bg-gray-100">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-blue-600 mb-4 sm:mb-6 md:mb-8 uppercase tracking-wider">Our Services</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 md:gap-8 max-w-7xl mx-auto px-2">
        <div className="service-card cursor-pointer bg-white p-6 sm:p-8 rounded-lg shadow-lg border-t-4 border-b-4 border-blue-600 transform transition-all hover:translate-y-[-10px] group relative overflow-hidden min-h-64">
          <img src={webDevelopmentIcon} alt="Web Development" className="mb-4 h-16 w-16 mx-auto" />
          <h3 className="text-base sm:text-lg font-semibold mb-4 text-gray-800">Web Development</h3>
          <p className="service-description text-sm sm:text-base text-gray-600 absolute inset-0 p-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Custom websites built with modern technologies to meet your business goals.
          </p>
          <img src={arrowIcon} alt="arrow" className="absolute bottom-4 left-1/2 transform -translate-x-1/2 h-10 w-10 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>

        <div className="service-card cursor-pointer bg-white p-6 sm:p-8 rounded-lg shadow-lg border-t-4 border-b-4 border-blue-600 transform transition-all hover:translate-y-[-10px] group relative overflow-hidden min-h-64">
          <img src={appdevelopmentIcon} alt="App-Development Solutions" className="mb-4 h-16 w-16 mx-auto" />
          <h3 className="text-base sm:text-lg font-semibold mb-4 text-gray-800">App Development</h3>
          <p className="service-description text-sm sm:text-base text-gray-600 absolute inset-0 p-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Explore Tailored App Development for Your Business.
          </p>
          <img src={arrowIcon} alt="arrow" className="absolute bottom-4 left-1/2 transform -translate-x-1/2 h-10 w-10 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>

        <div className="service-card cursor-pointer bg-white p-6 sm:p-8 rounded-lg shadow-lg border-t-4 border-b-4 border-blue-600 transform transition-all hover:translate-y-[-10px] group relative overflow-hidden min-h-64">
          <img src={itConsultingIcon} alt="IT Consulting" className="mb-4 h-16 w-16 mx-auto" />
          <h3 className="text-base sm:text-lg font-semibold mb-4 text-gray-800">IT Consulting</h3>
          <p className="service-description text-sm sm:text-base text-gray-600 absolute inset-0 p-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Professional advice and solutions to optimize your IT infrastructure and processes.
          </p>
          <img src={arrowIcon} alt="arrow" className="absolute bottom-4 left-1/2 transform -translate-x-1/2 h-10 w-10 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>

        <div className="service-card cursor-pointer bg-white p-6 sm:p-8 rounded-lg shadow-lg border-t-4 border-b-4 border-blue-600 transform transition-all hover:translate-y-[-10px] group relative overflow-hidden min-h-64">
          <img src={seoMarketingIcon} alt="SEO & Marketing" className="mb-4 h-16 w-16 mx-auto" />
          <h3 className="text-base sm:text-lg font-semibold mb-4 text-gray-800">SEO & Marketing</h3>
          <p className="service-description text-sm sm:text-base text-gray-600 absolute inset-0 p-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Boost your online presence and drive more traffic with our SEO and digital marketing services.
          </p>
          <img src={arrowIcon} alt="arrow" className="absolute bottom-4 left-1/2 transform -translate-x-1/2 h-10 w-10 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>

        <div className="service-card cursor-pointer bg-white p-6 sm:p-8 rounded-lg shadow-lg border-t-4 border-b-4 border-blue-600 transform transition-all hover:translate-y-[-10px] group relative overflow-hidden min-h-64">
          <img src={cybersecurityIcon} alt="Cybersecurity" className="mb-4 h-16 w-16 mx-auto" />
          <h3 className="text-base sm:text-lg font-semibold mb-4 text-gray-800">Cybersecurity Solutions</h3>
          <p className="service-description text-sm sm:text-base text-gray-600 absolute inset-0 p-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Fortify Your Business with Expert Cybersecurity Solutions.
          </p>
          <img src={arrowIcon} alt="arrow" className="absolute bottom-4 left-1/2 transform -translate-x-1/2 h-10 w-10 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>

        <div className="service-card cursor-pointer bg-white p-6 sm:p-8 rounded-lg shadow-lg border-t-4 border-b-4 border-blue-600 transform transition-all hover:translate-y-[-10px] group relative overflow-hidden min-h-64">
          <img src={iotIcon} alt="IOT Icon" className="mb-4 h-16 w-16 mx-auto" />
          <h3 className="text-base sm:text-lg font-semibold mb-4 text-gray-800">IOT Solutions</h3>
          <p className="service-description text-sm sm:text-base text-gray-600 absolute inset-0 p-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Experience the Power of Connectivity with Our IoT Services.
          </p>
          <img src={arrowIcon} alt="arrow" className="absolute bottom-4 left-1/2 transform -translate-x-1/2 h-10 w-10 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>

        <div className="service-card cursor-pointer bg-white p-6 sm:p-8 rounded-lg shadow-lg border-t-4 border-b-4 border-blue-600 transform transition-all hover:translate-y-[-10px] group relative overflow-hidden min-h-64">
          <img src={dbMigrationIcon} alt="DB Migration" className="mb-4 h-16 w-16 mx-auto" />
          <h3 className="text-base sm:text-lg font-semibold mb-4 text-gray-800">Database Migration</h3>
          <p className="service-description text-sm sm:text-base text-gray-600 absolute inset-0 p-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Migrate, Optimize, and Scale with Expert Data Migration Services.
          </p>
          <img src={arrowIcon} alt="arrow" className="absolute bottom-4 left-1/2 transform -translate-x-1/2 h-10 w-10 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>

        <div className="service-card cursor-pointer bg-white p-6 sm:p-8 rounded-lg shadow-lg border-t-4 border-b-4 border-blue-600 transform transition-all hover:translate-y-[-10px] group relative overflow-hidden min-h-64">
          <img src={databaseIcon} alt="Database Creation" className="mb-4 h-16 w-16 mx-auto" />
          <h3 className="text-base sm:text-lg font-semibold mb-4 text-gray-800">Database Creation</h3>
          <p className="service-description text-sm sm:text-base text-gray-600 absolute inset-0 p-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Empowering Your Data with Scalable Database Solutions.
          </p>
          <img src={arrowIcon} alt="arrow" className="absolute bottom-4 left-1/2 transform -translate-x-1/2 h-10 w-10 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>
    </section>
  );
};

export default Services;
