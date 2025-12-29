import React from 'react';
import { FaReact, FaNode, FaDatabase, FaCode, FaServer, FaShieldAlt } from 'react-icons/fa';
import { SiTypescript, SiTailwindcss } from 'react-icons/si';

const Technologies = () => {
  const technologies = [
    {
      icon: <FaReact className="text-5xl text-blue-600" />,
      name: "React",
      description: "Modern front-end framework for building dynamic UIs"
    },
    {
      icon: <FaNode className="text-5xl text-blue-600" />,
      name: "Node.js",
      description: "Scalable back-end JavaScript runtime"
    },
    {
      icon: <FaDatabase className="text-5xl text-blue-600" />,
      name: "MongoDB",
      description: "NoSQL database for flexible data storage"
    },
    {
      icon: <SiTypescript className="text-5xl text-blue-600" />,
      name: "TypeScript",
      description: "Type-safe JavaScript for larger projects"
    },
    {
      icon: <SiTailwindcss className="text-5xl text-blue-600" />,
      name: "Tailwind CSS",
      description: "Utility-first CSS framework for responsive design"
    },
    {
      icon: <FaServer className="text-5xl text-blue-600" />,
      name: "Cloud Services",
      description: "AWS, Azure, and Google Cloud deployment"
    },
  ];

  return (
    <section className="py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 bg-gray-50 text-center">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-blue-600 mb-4 sm:mb-6 md:mb-8 uppercase tracking-wider">Technologies We Use</h2>
      <p className="text-sm sm:text-base md:text-lg text-gray-600 mb-8 sm:mb-10 md:mb-12 max-w-3xl mx-auto px-2">We leverage cutting-edge technologies to build robust, scalable, and innovative solutions for our clients.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 max-w-6xl mx-auto px-2">
        {technologies.map((tech, index) => (
          <div
            key={index}
            className="bg-white p-6 sm:p-8 rounded-lg shadow-md hover:shadow-xl transition-all transform hover:translate-y-[-10px] border-l-4 border-blue-600"
          >
            <div className="flex justify-center mb-3 sm:mb-4">
              <div className="text-4xl sm:text-5xl">{tech.icon}</div>
            </div>
            <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-800 mb-2 sm:mb-3">{tech.name}</h3>
            <p className="text-sm sm:text-base text-gray-600">{tech.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Technologies;
