import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';

// Import all juice images
import appleJuiceImage from "../assets/apple-juice-image.webp";
import avocadoJuiceImage from "../assets/avocado-smoothie-juice-image.webp";
import bananaJuiceImage from "../assets/banana-smoothie-juice-image.webp";
import blueberryJuiceImage from "../assets/blueberry-juice-image.webp";
import carrotJuiceImage from "../assets/carrot-juice-image.webp";
import cherryJuiceImage from "../assets/cherry-juice-image.webp";
import coconutJuiceImage from "../assets/coconut-juice-image.webp";
import dragonJuiceImage from "../assets/dragon-fruit-juice-image.webp";
import grapeJuiceImage from "../assets/grape-juice-image.webp";
import kiwiJuiceImage from "../assets/kiwi-juice-image.webp";
import lemonJuiceImage from "../assets/lemon-juice-image.webp";
import mangoJuiceImage from "../assets/mango-juice-image.webp";
import mixedJuiceImage from "../assets/mixed-fruit-juice-image.webp";
import orangeJuiceImage from "../assets/orange-juice-image.webp";
import papayaJuiceImage from "../assets/papaya-juice-image.webp";
import peachJuiceImage from "../assets/peach-juice-image.webp";
import pineappleJuiceImage from "../assets/pineapple-juice-image.webp";
import pomegranateJuiceImage from "../assets/pomegranate-juice-image.webp";
import strawberryJuiceImage from "../assets/strawberry-juice-image.webp";
import watermelonJuiceImage from "../assets/watermelon-juice-image.webp";

const Products = () => {
  const [filter, setFilter] = useState('all');
  
  const products = [
    {
      id: 1,
      name: 'Orange Juice',
      description: 'Sweet oranges fresh juice',
      price: 5.99,
      originalPrice: 7.99,
      image: orangeJuiceImage,
      rating: 4.8,
      category: 'citrus',
      isNew: true
    },
    {
      id: 2,
      name: 'Mango Juice',
      description: 'Sweet mangoes fresh juice',
      price: 7.99,
      image: mangoJuiceImage,
      rating: 4.7,
      category: 'tropical'
    },
    {
      id: 3,
      name: 'Apples Juice',
      description: 'Sweet apples fresh juice',
      price: 8.99,
      originalPrice: 10.99,
      image: appleJuiceImage,
      rating: 4.6,
      category: 'healthy'
    },
    {
      id: 4,
      name: 'Watermelon Juice',
      description: 'Sweet watermelones fresh juice',
      price: 5.99,
      image: watermelonJuiceImage,
      rating: 4.8,
      category: 'tropical',
      isNew: true
    },
    {
      id: 5,
      name: 'Carrot Juice',
      description: 'Sweet carrotes fresh juice',
      price: 6.99,
      image: carrotJuiceImage,
      rating: 4.5,
      category: 'healthy'
    },
    {
      id: 6,
      name: 'Strawberry Juice',
      description: 'Sweet strawberries fresh juice',
      price: 7.99,
      image: strawberryJuiceImage,
      rating: 4.9,
      category: 'berry',
      isBestseller: true
    },
    {
      id: 7,
      name: 'Pineapple Juice',
      description: 'Sweet pineapples fresh juice',
      price: 6.99,
      image: pineappleJuiceImage,
      rating: 4.7,
      category: 'tropical'
    },
    {
      id: 8,
      name: 'Grape Juice',
      description: 'Sweet grapes fresh juice',
      price: 6.99,
      image: grapeJuiceImage,
      rating: 4.7,
      category: 'berry'
    },
    {
      id: 9,
      name: 'Kiwi Juice',
      description: 'Sweet kiwi fresh juice',
      price: 7.99,
      image: kiwiJuiceImage,
      rating: 4.8,
      category: 'citrus',
      isNew: true
    },
    {
      id: 10,
      name: 'Pomegranate Juice',
      description: 'Sweet pomegranates fresh juice',
      price: 8.99,
      image: pomegranateJuiceImage,
      rating: 4.9,
      category: 'berry',
      isBestseller: true
    },
    {
      id: 11,
      name: 'Lemon Juice',
      description: 'Sweet lemon fresh juice',
      price: 4.99,
      image: lemonJuiceImage,
      rating: 4.5,
      category: 'citrus'
    },
    {
      id: 12,
      name: 'Peach Juice',
      description: 'Sweet peaches fresh juice',
      price: 6.99,
      image: peachJuiceImage,
      rating: 4.7,
      category: 'tropical'
    },
    {
      id: 13,
      name: 'Cherry Juice',
      description: 'Sweet cherries fresh juices',
      price: 7.99,
      image: cherryJuiceImage,
      rating: 4.8,
      category: 'berry'
    },
    {
      id: 14,
      name: 'Coconut Juice',
      description: 'Sweet coconutes fresh juices',
      price: 5.99,
      image: coconutJuiceImage,
      rating: 4.6,
      category: 'tropical'
    },
    {
      id: 15,
      name: 'Banana Smoothie Juice',
      description: 'Sweet bananaes fresh juices',
      price: 6.99,
      image: bananaJuiceImage,
      rating: 4.7,
      category: 'healthy'
    },
    {
      id: 16,
      name: 'Avocado Juice',
      description: 'Sweet avocado fresh juices',
      price: 8.99,
      image: avocadoJuiceImage,
      rating: 4.8,
      category: 'healthy',
      isNew: true
    },
    {
      id: 17,
      name: 'Dragon Fruit Juice',
      description: 'Sweet dragon fruit fresh juices',
      price: 9.99,
      image: dragonJuiceImage,
      rating: 4.9,
      category: 'tropical',
      isBestseller: true
    },
    {
      id: 18,
      name: 'Papaya Juice',
      description: 'Sweet papaya fresh juices',
      price: 7.99,
      image: papayaJuiceImage,
      rating: 4.7,
      category: 'tropical'
    },
    {
      id: 19,
      name: 'Blueberry Juice',
      description: 'Sweet blueberry fresh juices',
      price: 8.99,
      image: blueberryJuiceImage,
      rating: 4.8,
      category: 'berry'
    },
    {
      id: 20,
      name: 'Mixed Fruit Juice',
      description: 'Sweet mixed fruits fresh juices',
      price: 7.99,
      image: mixedJuiceImage,
      rating: 4.7,
      category: 'healthy'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Juices' },
    { id: 'citrus', name: 'Citrus' },
    { id: 'berry', name: 'Berry' },
    { id: 'tropical', name: 'Tropical' },
    { id: 'healthy', name: 'Healthy' }
  ];

  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(p => p.category === filter);

  return (
    <div className="min-h-screen py-12 bg-gradient-to-br from-orange-50 via-yellow-50 to-green-50">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-orange-500 to-green-500 bg-clip-text text-transparent">
              Our Fresh Juice Collection
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our delicious range of cold-pressed juices made from the freshest ingredients
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-6 py-2 rounded-full font-medium transition-all transform hover:scale-105 ${
                filter === cat.id
                  ? 'bg-orange-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-orange-50 shadow-md'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </motion.div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Show count of products */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center mt-8 text-gray-600"
        >
          Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
        </motion.div>
      </div>
    </div>
  );
};

export default Products;