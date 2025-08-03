import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { fields } from '../data/mockData';
import { useInView } from 'react-intersection-observer';

const Fields: React.FC = () => {
  const [activeField, setActiveField] = useState<string | null>(null);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <section id="terrains" className="py-24 bg-gradient-to-r from-[#007BFF]/5 to-[#40E0D0]/5">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Terrains à proximité</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez les terrains disponibles près de chez vous et réservez facilement pour vos entraînements ou matchs.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Carte interactive */}
          <motion.div 
            className="lg:w-2/3 relative h-[400px] md:h-[500px] rounded-xl overflow-hidden shadow-xl"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <img
              src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb"
              alt="Carte des terrains"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20"></div>

            {/* Points sur la carte */}
            {fields.map((field, index) => (
              <motion.div
                key={field.id}
                className="absolute cursor-pointer"
                style={{
                  left: `${30 + index * 20}%`,
                  top: `${20 + index * 15}%`
                }}
                whileHover={{ scale: 1.2 }}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.8 + index * 0.2 }}
                onClick={() => setActiveField(field.id === activeField ? null : field.id)}
              >
                <div className="relative">
                  <div className={`w-6 h-6 rounded-full ${field.id === activeField ? 'bg-[#007BFF]' : 'bg-white'} flex items-center justify-center shadow-lg`}>
                    <span className="text-xs font-bold">{index + 1}</span>
                  </div>
                  <motion.div
                    className="absolute -inset-1 rounded-full bg-white/50"
                    animate={{ scale: [1, 1.5, 1], opacity: [0.7, 0, 0.7] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatType: "loop"
                    }}
                  ></motion.div>
                </div>

                {field.id === activeField && (
                  <motion.div
                    className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-white rounded-lg shadow-xl p-3 z-10 w-48"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <p className="font-semibold text-gray-800">{field.name}</p>
                    <p className="text-sm text-gray-600">{field.location}</p>
                    <div className="flex items-center mt-1">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className={`w-3 h-3 ${
                              i < Math.floor(field.rating) ? 'text-yellow-400' : 'text-gray-300'
                            }`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-xs text-gray-600 ml-1">{field.rating}</span>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </motion.div>

          {/* Liste des terrains */}
          <motion.div
            className="lg:w-1/3"
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <h3 className="text-2xl font-bold mb-6 text-gray-800">Terrains populaires</h3>
            <div className="space-y-4">
              {fields.map((field) => (
                <motion.div
                  key={field.id}
                  variants={itemVariants}
                  whileHover={{ 
                    x: 5, 
                    boxShadow: "0 10px 15px -3px rgba(0, 123, 255, 0.1), 0 4px 6px -2px rgba(0, 123, 255, 0.05)"
                  }}
                  className={`bg-white p-4 rounded-lg shadow-md cursor-pointer transition-all border-l-4 ${
                    field.id === activeField ? 'border-[#007BFF]' : 'border-transparent'
                  }`}
                  onClick={() => setActiveField(field.id === activeField ? null : field.id)}
                >
                  <div className="flex items-start">
                    <div className="w-16 h-16 rounded-md overflow-hidden mr-4 flex-shrink-0">
                      <img 
                        src={field.image} 
                        alt={field.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800">{field.name}</h4>
                      <div className="flex items-center my-1">
                        <svg className="w-4 h-4 text-gray-500 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                        </svg>
                        <span className="text-sm text-gray-600">{field.location} ({field.distance} km)</span>
                      </div>
                      <div className="flex items-center">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <svg
                              key={i}
                              className={`w-4 h-4 ${
                                i < Math.floor(field.rating) ? 'text-yellow-400' : 'text-gray-300'
                              }`}
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                        <span className="text-sm text-gray-600 ml-1">{field.rating}</span>
                      </div>
                    </div>
                    <motion.div
                      className="text-[#007BFF]"
                      animate={{ rotate: field.id === activeField ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </motion.div>
                  </div>

                  {field.id === activeField && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-3 pt-3 border-t border-gray-100"
                    >
                      <h5 className="text-sm font-medium text-gray-700 mb-2">Disponibilités :</h5>
                      <div className="grid grid-cols-1 gap-1">
                        {field.availability.map((slot, index) => (
                          <p key={index} className="text-xs text-gray-600 py-1 px-2 bg-gray-50 rounded">
                            {slot}
                          </p>
                        ))}
                      </div>
                      <motion.button
                        className="mt-3 w-full bg-[#007BFF] hover:bg-[#0069d9] text-white py-2 rounded text-sm font-medium transition-colors"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Réserver ce terrain
                      </motion.button>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
            <motion.button
              className="mt-6 w-full border border-[#007BFF] text-[#007BFF] py-2 rounded text-sm font-medium hover:bg-[#007BFF] hover:text-white transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 1 }}
            >
              Afficher plus de terrains
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Fields;
