import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#7b2d26] text-white py-12">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand + About */}
        <div>
          <h2 className="text-4xl font-bold flex items-center gap-2 mb-4">
            <span className="text-yellow-400">
               <Image
                              src="/catering pics/cater.png"
                              alt="Cater D'Luxe Logo"
                              width={300}     // make logo bigger
                              height={300}
                              className="object-cover max-h-10 w-auto" // ✅ keeps navbar height consistent
                            />
              </span> Cater D&apos;Luxe
          </h2>
          <p className="text-gray-200 text-sm mb-4">
            Premium catering and event management services for the most
            discerning clients.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-[#d4af37]">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-[#d4af37]">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-[#d4af37]">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-[#d4af37]">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#home" className="hover:text-[#d4af37]">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-[#d4af37]">
                About Us
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-[#d4af37]">
                Services
              </a>
            </li>
            <li>
              <a href="#gallery" className="hover:text-[#d4af37]">
                Gallery
              </a>
            </li>

            <li>
              <a href="#contact" className="hover:text-[#d4af37]">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Services</h3>
          <ul className="space-y-2 text-sm">
            <li>Weddings</li>
            <li>Corporate Events</li>
            <li>Private Functions</li>
            <li>Canteen Management</li>
            <li>Outside Catering</li>
            <li>Full Event Planning</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
          <p className="text-gray-200 text-sm mb-4">
            Subscribe to our newsletter for the latest updates and special
            offers.
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="Your email"
              className="w-full px-4 py-2 rounded-l-md text-black border-1 focus:outline-none"
            />
            <button className="bg-[#d4af37] px-4 py-2 rounded-r-md hover:bg-yellow-600 transition">
              ➤
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#d4af37] mt-10 pt-6 text-center text-sm text-gray-200">
        © 2025 Cater D&apos;Luxe Events. All rights reserved.
      </div>
    </footer>
  );
}
