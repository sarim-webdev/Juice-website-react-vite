import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import citrusCategroyImage from "../assets/citrus-juices-category.webp"
import berryCategroyImage from "../assets/berry-juices-category.webp"
import tropicalCategroyImage from "../assets/tropical-juices-category.webp"
import healthyCategroyImage from "../assets/healthy-juices-category.webp"

const Categories = () => {
  const navigate = useNavigate();
  
  const categories = [
    {
      id: 1,
      title: 'Citrus Blends',
      image: citrusCategroyImage,
      description: 'Orange, Lemon, Grapefruit',
      color: 'from-orange-400 to-yellow-400'
    },
    {
      id: 2,
      title: 'Berry Burst',
      image: berryCategroyImage,
      description: 'Strawberry, Blueberry, cherries',
      color: 'from-pink-400 to-purple-400'
    },
    {
      id: 3,
      title: 'Tropical Paradise',
      image: tropicalCategroyImage,
      description: 'Mango, Pineapple, Papaya',
      color: 'from-yellow-400 to-green-400'
    },
    {
      id: 4,
      title: 'Healthy Greens',
      image: healthyCategroyImage,
      description: 'Carrot, Avocado, Mixed Vegetable',
      color: 'from-green-400 to-emerald-400'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-orange-50 to-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-orange-500 to-green-500 bg-clip-text text-transparent">
              Our Juice Categories
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our wide range of delicious and nutritious juice blends
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              onClick={() => navigate('/products')}
              className="cursor-pointer group"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-lg">
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-20 transition-opacity`} />
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                  <h3 className="text-xl font-bold text-white mb-1">{category.title}</h3>
                  <p className="text-white/90 text-sm">{category.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;