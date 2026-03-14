import React from 'react';
import { motion } from 'framer-motion';
import { FaLeaf, FaBolt, FaHeart, FaTint } from 'react-icons/fa';
import aboutImage from "../assets/about-image.webp"

const About = () => {
  const benefits = [
    {
      icon: <FaLeaf className="text-3xl text-green-500" />,
      title: "100% Organic",
      description: "All our ingredients are certified organic and locally sourced"
    },
    {
      icon: <FaBolt className="text-3xl text-yellow-500" />,
      title: "Natural Energy",
      description: "Packed with vitamins and minerals for natural energy boost"
    },
    {
      icon: <FaHeart className="text-3xl text-red-500" />,
      title: "Heart Healthy",
      description: "Rich in antioxidants that promote heart health"
    },
    {
      icon: <FaTint className="text-3xl text-blue-500" />,
      title: "Hydrating",
      description: "Perfect for maintaining optimal hydration levels"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-orange-500 to-green-500 bg-clip-text text-transparent">
              Why Choose FreshJuice?
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're passionate about bringing you the freshest, most nutritious juices made from the finest ingredients
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="text-center p-6 rounded-2xl bg-gradient-to-br from-orange-50 to-green-50 hover:shadow-xl transition-all"
            >
              <div className="inline-block p-4 bg-white rounded-full shadow-lg mb-4">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Fresh Ingredients Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 grid lg:grid-cols-2 gap-12 items-center"
        >
          <div className="relative">
            <img
              src={aboutImage}
              alt="Fresh Fruits"
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6">
              <p className="text-2xl font-bold text-green-500">Fresh Daily</p>
              <p className="text-gray-600">Harvested at peak ripeness</p>
            </div>
          </div>

          <div>
            <h3 className="text-3xl font-bold mb-6 text-gray-800">
              Fresh Ingredients, 
              <span className="text-orange-500"> Better Taste</span>
            </h3>
            <p className="text-lg text-gray-600 mb-6">
              We believe that great juice starts with great ingredients. That's why we source our fruits and vegetables from local organic farms, ensuring you get the freshest, most flavorful juice every time.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span className="text-gray-700">Locally sourced from organic farms</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span className="text-gray-700">Harvested within 24 hours of juicing</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span className="text-gray-700">No pesticides or harmful chemicals</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span className="text-gray-700">Cold-pressed to retain nutrients</span>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;