import { motion } from "framer-motion";

export default function AturCaraMajlis() {
  return (
    <div className="relative py-12 px-6 text-center font-[Montserrat,sans-serif] overflow-hidden">
      {/* Background image */}
      <img
        src="/images/Garden Background.jpg"
        alt="Garden background"
        className="absolute inset-0 w-full h-full object-cover opacity-60 z-0"
        style={{ filter: 'blur(0.5px)' }}
      />
      {/* White overlay */}
      <div className="absolute inset-0 bg-white/50 z-10"></div>

      <h2 className="relative z-20 text-3xl font-bold text-green-700 mb-8">Atur Cara Majlis</h2>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-20 max-w-xl mx-auto bg-white/60 p-8 rounded-2xl shadow-2xl"
        style={{ fontFamily: 'Montserrat, sans-serif' }}
      >
        <div className="grid grid-cols-2 gap-4 text-left border-b-2 border-green-200 pb-2 mb-4">
          <div className="font-bold text-green-700 text-lg">Masa</div>
          <div className="font-bold text-green-700 text-lg">Program</div>
        </div>
        <div className="grid grid-cols-2 gap-4 text-left items-center border-b border-green-100 py-2">
          <div className="text-gray-800">5.00 petang - 5.30 petang</div>
          <div className="text-gray-800">Majlis Akad Nikah</div>
        </div>
        <div className="grid grid-cols-2 gap-4 text-left items-center py-2">
          <div className="text-gray-800">5.30 petang - 6.30 petang</div>
          <div className="text-gray-800">Jamuan Makan</div>
        </div>
      </motion.div>
    </div>
  );
} 