import { Link } from 'react-scroll';
import {
  HomeIcon, // Laman Utama
  CalendarDaysIcon, // Kiraan Detik
  HeartIcon, // Pasangan
  MapPinIcon, // Butiran Majlis
  ClipboardDocumentListIcon, // Atur Cara
  PhotoIcon // Momen Indah
} from "@heroicons/react/24/outline";

export default function Navbar() {
  const links = [
    { id: "hero", label: "Laman Utama", icon: HomeIcon },
    { id: "countdown", label: "Kiraan Detik", icon: CalendarDaysIcon },
    { id: "couple", label: "Pasangan", icon: HeartIcon },
    { id: "events", label: "Butiran Majlis", icon: MapPinIcon },
    { id: "aturcara", label: "Atur Cara", icon: ClipboardDocumentListIcon },
    { id: "moments", label: "Momen Indah", icon: PhotoIcon },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md shadow-md py-3 px-2 flex flex-wrap justify-center gap-y-2 gap-x-3 font-[Montserrat,sans-serif]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
      {links.map((link) => (
        <Link
          key={link.id}
          to={link.id}
          smooth={true}
          duration={600}
          offset={-100}
          spy={true}
          className="cursor-pointer text-xs sm:text-sm font-medium text-green-700 hover:underline transition-transform duration-200 hover:scale-110 hover:text-pink-600 flex items-center gap-1"
          style={{ fontFamily: 'Montserrat, sans-serif' }}
        >
          {link.icon && <link.icon className="h-3 w-3 sm:h-4 sm:w-4" />}
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
