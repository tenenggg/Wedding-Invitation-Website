// components/HeroSection.jsx
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden font-[Montserrat,sans-serif]">
      {/* Background image */}
      <img
        src="/images/Garden Background.jpg"
        alt="Garden background"
        className="absolute inset-0 w-full h-full object-cover opacity-60 z-0"
        style={{ filter: 'blur(0.5px)' }}
      />
      {/* White overlay */}
      <div className="absolute inset-0 bg-white/50 z-10"></div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-20 text-center p-8 rounded-2xl shadow-2xl bg-white/60 max-w-xl mx-auto border border-pink-100"
        style={{ fontFamily: 'Montserrat, sans-serif' }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-green-800 mb-6" style={{ fontFamily: 'Dancing Script, cursive', letterSpacing: '2px' }}>
          Mohammad Shahir<br/>
          <span className="text-2xl block my-2" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 400 }}>dan</span>
          Farah Wahida
        </h1>
        <div className="text-2xl md:text-3xl font-bold text-gray-700 mb-6" style={{ fontFamily: 'Montserrat, sans-serif', letterSpacing: '2px' }}>
          27 JUN 2025
        </div>
        <div className="text-base md:text-lg text-gray-600 italic" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          "Dan di antara tanda-tanda (kebesaran) Allah ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri supaya kamu mendapat ketenangan hati dan dijadikan-Nya kasih sayang di antara kamu."
          <br/>
          <span className="text-sm">(Ar-Rum: 21)</span>
        </div>
      </motion.div>
    </div>
  );
}
