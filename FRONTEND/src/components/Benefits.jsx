import React from 'react';
import { FaTrophy, FaLightbulb, FaChartLine, FaHeadset, FaCog, FaGlobeAmericas } from 'react-icons/fa';

const Benefits = () => {
  const benefits = [
    {
      icon: <FaTrophy className="text-5xl text-blue-600" />,
      title: "Industry-Leading Expertise",
      description: "Years of experience delivering award-winning solutions to diverse industries"
    },
    {
      icon: <FaLightbulb className="text-5xl text-blue-600" />,
      title: "Innovative Solutions",
      description: "Cutting-edge technology and creative approaches to solve complex problems"
    },
    {
      icon: <FaChartLine className="text-5xl text-blue-600" />,
      title: "Business Growth",
      description: "Solutions designed to scale with your business and drive revenue growth"
    },
    {
      icon: <FaHeadset className="text-5xl text-blue-600" />,
      title: "24/7 Support",
      description: "Dedicated support team available round the clock for your needs"
    },
    {
      icon: <FaCog className="text-5xl text-blue-600" />,
      title: "Custom Solutions",
      description: "Tailored solutions built specifically for your unique requirements"
    },
    {
      icon: <FaGlobeAmericas className="text-5xl text-blue-600" />,
      title: "Global Reach",
      description: "Serving clients worldwide with local expertise and support"
    },
  ];

  return (
    <section className="py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 bg-white text-center">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-blue-600 mb-4 sm:mb-6 md:mb-8 uppercase tracking-wider">Why Choose Our Services</h2>
      <p className="text-sm sm:text-base md:text-lg text-gray-600 mb-8 sm:mb-10 md:mb-12 max-w-3xl mx-auto px-2">Discover the advantages of partnering with us for your IT and digital transformation needs.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 max-w-6xl mx-auto px-2">
        {benefits.map((benefit, index) => (
          <div
            key={index}
            className="bg-gray-50 p-6 sm:p-8 rounded-lg shadow-md hover:shadow-xl transition-all transform hover:translate-y-[-10px] border-t-4 border-blue-600"
          >
            <div className="flex justify-center mb-3 sm:mb-4">
              <div className="text-4xl sm:text-5xl">{benefit.icon}</div>
            </div>
            <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 mb-2 sm:mb-3">{benefit.title}</h3>
            <p className="text-sm sm:text-base text-gray-600">{benefit.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Benefits;
