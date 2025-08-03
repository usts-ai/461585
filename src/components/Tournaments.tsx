import React from 'react';
import { motion } from 'framer-motion';
import { tournaments } from '../data/mockData';
import { useInView } from 'react-intersection-observer';

const Tournaments: React.FC = () => {
  const [sectionRef, inView] = useInView({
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
    hidden: { y: 50, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <section id="tournois" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4" ref={sectionRef}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Tournois à venir</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez les tournois disponibles et inscrivez-vous facilement. Places limitées, ne tardez pas !
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {tournaments.map((tournament) => (
            <motion.div
              key={tournament.id}
              variants={itemVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="bg-white rounded-xl overflow-hidden shadow-lg group"
            >
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                <img
                  src={tournament.image}
                  alt={tournament.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute bottom-4 left-4 z-20">
                  <p className="inline-block px-3 py-1 bg-[#007BFF] text-white text-sm rounded-full">
                    {tournament.date}
                  </p>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-800 group-hover:text-[#007BFF] transition-colors">
                  {tournament.name}
                </h3>
                <p className="text-gray-600 mb-3 flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  </svg>
                  {tournament.location}
                </p>

                <p className="text-gray-700 mb-4">{tournament.description}</p>

                <div className="flex justify-between items-center mt-4">
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <motion.div
                      className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] h-2.5 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${(tournament.currentParticipants / tournament.maxParticipants) * 100}%` }}
                      transition={{ duration: 1.5, delay: 0.5 }}
                    ></motion.div>
                  </div>
                </div>
                <div className="flex justify-between text-sm text-gray-500 mt-1">
                  <span>{tournament.currentParticipants} inscrits</span>
                  <span>{tournament.maxParticipants} places</span>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-6 w-full bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white py-3 rounded-lg font-medium transition-all"
                >
                  S'inscrire
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          <motion.button
            className="bg-transparent border-2 border-[#007BFF] text-[#007BFF] px-8 py-3 rounded-full font-bold hover:bg-[#007BFF] hover:text-white transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir tous les tournois
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Tournaments;
