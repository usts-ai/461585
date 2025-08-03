import React from 'react';
import { motion } from 'framer-motion';
import { products } from '../data/mockData';
import { useInView } from 'react-intersection-observer';

const Store: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <section id="boutique" className="py-24 bg-white">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Boutique officielle</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez notre collection d'équipements et d'accessoires pour vos tournois et entraînements.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              className="bg-white rounded-xl overflow-hidden group relative"
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 * index }}
              whileHover={{ y: -10 }}
            >
              <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-gray-50 relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover object-center transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4">
                  <motion.div
                    className="bg-[#007BFF] text-white text-xs font-bold uppercase py-1 px-2 rounded"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {product.category}
                  </motion.div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-1">{product.name}</h3>
                <p className="text-[#007BFF] font-bold text-xl mb-3">{product.price.toFixed(2)} €</p>
                <p className="text-gray-600 text-sm mb-4">{product.description}</p>

                <div className="flex space-x-2">
                  <motion.button
                    className="flex-1 bg-[#007BFF] hover:bg-[#0069d9] text-white py-2 px-4 rounded-lg font-medium transition-colors"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Acheter
                  </motion.button>
                  <motion.button
                    className="bg-gray-100 hover:bg-gray-200 p-2 rounded-lg text-gray-600 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </motion.button>
                </div>
              </div>

              {/* Étiquette de promotion */}
              {index === 0 && (
                <div className="absolute top-0 left-0">
                  <div className="bg-gradient-to-r from-[#FF416C] to-[#FF4B2B] text-white text-xs font-bold py-1 px-3 rounded-br">
                    PROMO -20%
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          <motion.button
            className="bg-transparent border-2 border-[#007BFF] text-[#007BFF] px-8 py-3 rounded-full font-bold hover:bg-[#007BFF] hover:text-white transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir toute la boutique
          </motion.button>
        </motion.div>

        {/* Bannière promotionnelle */}
        <motion.div 
          className="mt-16 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] rounded-2xl overflow-hidden shadow-xl"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 p-8 md:p-12">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Offre spéciale équipes</h3>
              <p className="text-white/80 mb-6">
                Obtenez 15% de réduction sur les commandes groupées pour votre équipe. 
                Tenues personnalisées, équipements et accessoires.
              </p>
              <motion.button
                className="bg-white text-[#007BFF] px-6 py-3 rounded-full font-bold shadow-lg hover:shadow-xl transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                En profiter
              </motion.button>
            </div>
            <div className="md:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1517649763962-0c623066013b?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb" 
                alt="Équipe sportive" 
                className="w-full h-64 md:h-auto object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Store;
