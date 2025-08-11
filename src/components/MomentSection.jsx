import { motion } from "framer-motion";

export default function MomentSection() {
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
      <div className="absolute inset-0 bg-white/60 z-10"></div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-20 max-w-4xl mx-auto p-6 rounded-2xl shadow-2xl bg-white/60"
        style={{ fontFamily: 'Montserrat, sans-serif' }}
      >
        

        {/* Image of Moment */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-8"
        >
          <img
            src="/images/moment2.JPG"
            alt="Momen Indah Mohammad Shahir & Farah Wahida"
            className="w-full h-auto rounded-xl shadow-lg border-4 border-pink-200 object-cover"
            style={{ maxHeight: '600px' }}
            
          />
        </motion.div>

        {/* Doa Section */}
        <div className="text-base md:text-lg text-gray-700 italic">
          "Ya Allah, berkatilah majlis perkahwinan ini. Satukanlah hati kedua mempelai kami Mohammad Shahir Bin Nordin dan Farah Wahida Binti Abd Rahman seperti Engkau menyatukan hati Adam dan Hawa, Yusuf dan Zulaikha, serta Muhammad S.A.W dan Khadijah. Kurniakanlah mereka zuriat yang soleh dan solehah serta jadikanlah mereka pasangan yang berbahagia di dunia dan di akhirat. Amin."
        </div>
      </motion.div>
    </div>
  );
} 