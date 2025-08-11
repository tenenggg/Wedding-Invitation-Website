import { MapPinIcon, ClockIcon, PhoneIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";

export default function EventDetails() {
  return (
    <div className="bg-gradient-to-b from-green-100 via-white to-pink-100 py-16 px-6 text-center font-[Montserrat,sans-serif]">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl font-bold text-green-700 mb-10"
        style={{ fontFamily: 'Montserrat, sans-serif' }}
      >
        Butiran Majlis
      </motion.h2>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="max-w-2xl mx-auto bg-white/80 p-8 rounded-2xl shadow-2xl"
      >
        <div className="flex flex-col items-center gap-4">
          <MapPinIcon className="h-10 w-10 text-green-400 mb-2" />
          <div className="text-lg text-gray-700" style={{ fontFamily: 'Montserrat, sans-serif' }}>
             Masjid Wilayah, Kuala Lumpur
          </div>
          <ClockIcon className="h-10 w-10 text-green-400 mb-2" />
          <div className="text-lg text-gray-700" style={{ fontFamily: 'Montserrat, sans-serif' }}>
             27 Jun 2025
          </div>
          <div className="text-lg text-gray-700" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            5:00 Petang
          </div>
          <PhoneIcon className="h-8 w-8 text-green-400 mb-2 mt-4" />
          <div className="text-lg text-gray-700" style={{ fontFamily: 'Montserrat, sans-serif' }}>
             018-3726065 (Shahir)
          </div>
          <div className="text-lg text-gray-700 mt-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
             012-4860041 (Farah)
          </div>
        </div>
      </motion.div>
    </div>
  );
}
