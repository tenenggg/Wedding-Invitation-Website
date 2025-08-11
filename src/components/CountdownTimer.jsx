import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CountdownTimer() {
  const targetDate = new Date("2025-06-27T00:00:00");
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const diff = targetDate - now;

      if (diff <= 0) {
        clearInterval(timer);
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      setTimeLeft({ days, hours, mins, secs });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-gradient-to-b from-green-100 via-white to-pink-100 py-16">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-3xl font-bold text-green-700 mb-4 text-center"
        style={{ fontFamily: 'Montserrat, sans-serif' }}
      >
        Kiraan Detik
      </motion.h2>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-xl mx-auto text-center bg-white/80 rounded-2xl shadow-2xl p-8"
        style={{ fontFamily: 'Montserrat, sans-serif' }}
      >
        <div className="flex justify-center gap-6 text-xl text-gray-700" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          <div><span className="text-4xl text-green-600">{timeLeft.days}</span><div>Hari</div></div>
          <div className="border-l border-green-200"></div>
          <div><span className="text-4xl text-green-600">{timeLeft.hours}</span><div>Jam</div></div>
          <div className="border-l border-green-200"></div>
          <div><span className="text-4xl text-green-600">{timeLeft.mins}</span><div>Minit</div></div>
          <div className="border-l border-green-200"></div>
          <div><span className="text-4xl text-green-600">{timeLeft.secs}</span><div>Saat</div></div>
        </div>
      </motion.div>
    </div>
  );
}
