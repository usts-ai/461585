import React, { useEffect } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Tournaments from '../components/Tournaments';
import Fields from '../components/Fields';
import Store from '../components/Store';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';
import { motion, useScroll, useSpring } from 'framer-motion';

const Home: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    // Ajout d'une classe pour gérer overflow-x hidden et éviter le scroll horizontal
    document.body.classList.add('overflow-x-hidden');
    
    return () => {
      document.body.classList.remove('overflow-x-hidden');
    };
  }, []);

  return (
    <>
      {/* Barre de progression */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] origin-left z-50"
        style={{ scaleX }}
      />

      {/* Composants de la page d'accueil */}
      <Header />
      <Hero />
      <Tournaments />
      <Fields />
      <Store />
      <Testimonials />
      <Footer />

      {/* Bouton de retour en haut */}
      <motion.button
        className="fixed bottom-6 right-6 bg-[#007BFF] text-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center z-40"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        initial={{ opacity: 0 }}
        animate={{ 
          opacity: scrollYProgress.get() > 0.1 ? 1 : 0,
          y: scrollYProgress.get() > 0.1 ? 0 : 20
        }}
        transition={{ duration: 0.3 }}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </motion.button>
    </>
  );
};

export default Home;
