import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Arrière-plan */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1543351611-58f69d7c1781?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb" 
          className="w-full h-full object-cover" 
          alt="Terrain de sport" 
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#007BFF]/80 to-[#40E0D0]/60"></div>
      </div>

      {/* Contenu */}
      <div className="container mx-auto px-4 z-10 flex flex-col lg:flex-row items-center pt-20">
        <div className="lg:w-1/2 text-white mb-10 lg:mb-0">
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Inscrivez-vous aux meilleurs tournois sportifs
          </motion.h1>
          
          <motion.p 
            className="text-lg md:text-xl opacity-90 mb-8 max-w-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Trouvez des terrains près de chez vous, rejoignez des équipes et participez à des tournois passionnants. Notre plateforme facilite l'organisation et la participation.
          </motion.p>
          
          <motion.div 
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <motion.button
              className="bg-white text-[#007BFF] px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-xl transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Découvrir
            </motion.button>
            <motion.button
              className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white/10 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              En savoir plus
            </motion.button>
          </motion.div>

          {/* Statistiques */}
          <motion.div 
            className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {[
              { number: '12K+', text: 'Joueurs' },
              { number: '450+', text: 'Tournois' },
              { number: '320+', text: 'Terrains' },
              { number: '98%', text: 'Satisfaction' },
            ].map((stat, index) => (
              <motion.div 
                key={index}
                className="text-center"
                whileHover={{ y: -5, scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                <p className="text-2xl md:text-3xl font-bold">{stat.number}</p>
                <p className="text-sm opacity-80">{stat.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
        
        <div className="lg:w-1/2 relative">
          <motion.div
            className="relative z-10 rounded-2xl shadow-2xl overflow-hidden border-4 border-white/20"
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            whileHover={{ scale: 1.02 }}
          >
            <img 
              src="https://images.unsplash.com/photo-1599058917212-d750089bc07e?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb" 
              alt="Application mobile TournamentPro" 
              className="w-full h-auto rounded-xl" 
            />
          </motion.div>
          
          {/* Éléments décoratifs */}
          <motion.div 
            className="absolute -top-10 -right-10 w-40 h-40 bg-[#40E0D0] rounded-full opacity-20 filter blur-xl"
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.3, 0.2],
            }}
            transition={{ 
              repeat: Infinity,
              duration: 5,
            }}
          />
          
          <motion.div 
            className="absolute -bottom-10 -left-10 w-60 h-60 bg-[#007BFF] rounded-full opacity-20 filter blur-xl"
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.3, 0.2],
            }}
            transition={{ 
              repeat: Infinity,
              duration: 7,
              delay: 1,
            }}
          />
        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  );
};

export default Hero;
