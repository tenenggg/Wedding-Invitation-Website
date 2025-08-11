import { motion } from "framer-motion";

export default function CoupleSection() {
  return (
    <div className="relative py-16 px-6 text-center font-[Montserrat,sans-serif] overflow-hidden">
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
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-20 max-w-4xl mx-auto p-6 rounded-2xl shadow-2xl bg-white/60"
        style={{ fontFamily: 'Montserrat, sans-serif' }}
      >
        <div className="mb-6 text-lg">Assalamualaikum & Salam Sejahtera</div>
        <div className="mb-6 text-base md:text-lg">
          Dengan penuh kesyukuran, berbesar hati menjemput<br/>
          Dato'/ Datin/ Tuan/ Puan/ Encik/ Cik<br/>
          sekeluarga untuk menghadiri majlis perkahwinan pasangan
        </div>
        
        {/* Couple Images and Names */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-8 mb-8">
          {/* Groom */}
          <div className="flex flex-col items-center">
            <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-green-200 shadow-lg mb-4">
              <img 
                src="/images/groom2.JPG" 
                alt="Mohammad Shahir" 
                className="w-full h-full object-cover"
                style={{ objectPosition: '50% 40%' }}
              />
            </div>
            <span className="block text-2xl md:text-3xl font-bold" style={{ fontFamily: 'Dancing Script, cursive' }}>
              Mohammad Shahir Bin Nordin
            </span>
          </div>

          <span className="text-3xl md:text-4xl font-bold text-pink-500" style={{ fontFamily: 'Dancing Script, cursive' }}>&</span>

          {/* Bride */}
          <div className="flex flex-col items-center">
            <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-pink-200 shadow-lg mb-4">
              <img 
                src="/images/bride2.JPG" 
                alt="Farah Wahida" 
                className="w-full h-full object-cover"
                style={{ objectPosition: '50% 40%' }}
              />
            </div>
            <span className="block text-2xl md:text-3xl font-bold" style={{ fontFamily: 'Dancing Script, cursive' }}>
              Farah Wahida Binti Abd Rahman
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
