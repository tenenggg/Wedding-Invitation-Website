export default function Footer() {
  return (
    <footer className="relative text-green-700 py-6 text-center font-[Montserrat,sans-serif] border-t border-green-200 overflow-hidden bg-white/60" style={{ fontFamily: 'Montserrat, sans-serif', boxShadow: '0 -4px 16px 0 rgba(0,0,0,0.08), 0 -1px 0 0 #d1fae5' }}>
      {/* Background image */}
      <img
        
        className="absolute inset-0 w-full h-full object-cover opacity-60 z-0"
        style={{ filter: 'blur(0.5px)' }}
      />
      {/* White overlay */}
      <div className="absolute inset-0 bg-white/50 z-10"></div>

      <p className="relative z-20 text-sm">© 2025 Perkahwinan Mohammad Shahir & Farah Wahida. Hak Cipta Terpelihara.</p>
    </footer>
  );
}
