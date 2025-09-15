import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import AOS from "aos";
import "aos/dist/aos.css";

export default function ServicesPage() {
  const phrases = [
  "curating unforgettable culinary experiences",
  "bringing gourmet creations to your events",
  "transforming fresh ingredients into artful dishes"
];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    AOS.init({ duration: 800, easing: "ease-in-out", once: true });
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % phrases.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="pt-0">
      {/* Hero Section */}
<section className="relative min-h-[80vh] w-full overflow-hidden flex flex-col justify-center items-center text-center text-white mb-16">
  {/* Background Image */}
  <div className="absolute inset-0 -z-10">
    <Image
      src="/catering pics/pexels-naimbic-2291367 (1).jpg" // <-- replace with your desired hero image
      alt="Services hero background"
      fill
      style={{ objectFit: "cover", objectPosition: "center" }}
      priority
    />
    {/* Optional overlay for better text readability */}
    <div className="absolute inset-0 bg-black/40"></div>
  </div>

  {/* Animated floating shapes */}
  <div className="absolute top-10 left-20 w-24 h-24 bg-cyan-400/20 rounded-full blur-3xl animate-pulse-slow"></div>
  <div className="absolute bottom-20 right-20 w-32 h-32 bg-white/10 rounded-full blur-3xl animate-pulse-slow"></div>

  <motion.p
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1, delay: 0.3 }}
    className="text-4xl md:text-5xl max-w-3xl mt-10"
    style={{ fontFamily: "Playfair Display, serif" }}
  >
    Crafting Flavors, Creating Memories
  </motion.p>

  <motion.p
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
    className="text-xl md:text-2xl font-bold mt-6"
    style={{ fontFamily: "Playfair Display, serif" }}
  >
    We specialize in{" "}
    <span
      className="text-yellow-300 transition-opacity duration-500"
      key={currentIndex}
    >
      {phrases[currentIndex]}
    </span>
  </motion.p>

  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.8, delay: 0.5 }}
    className="flex mt-10"
  >
    <div className="flex flex-col sm:flex-row justify-center gap-4">
      <a
        href="/contact"
        className="bg-[#d4af37] hover:bg-yellow-500 text-black font-semibold py-3 px-6 rounded shadow transition"
      >
        Book Now
      </a>
      <a
        href="/menu"
        className="bg-transparent border border-white text-white hover:bg-white hover:text-black font-semibold py-3 px-6 rounded shadow transition"
      >
        Our Menu
      </a>
    </div>
  </motion.div>
</section>


      {/* Page Content with Margin */}
      <div className="mx-auto max-w-7xl px-6">
        {/* Services Overview */}
        <section className="py-16 md:py-20 -mt-20">
          <h2 className="text-3xl md:text-4xl font-bold text-black text-center mb-12">
            Our Services
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[ 
              {
                title: "Delivery",
                text: "Available Monday through Sunday. Drop-off or casual get-together catering in Harare.",
                img: "/cater/ChatGPT Image Sep 10, 2025, 09_53_49 AM.png",
              },
              {
                title: "Menu",
                text: "We use the freshest seasonal ingredients to create exceptional, tailored menus.",
                img: "/cater/ChatGPT Image Sep 10, 2025, 10_02_38 AM.png",
              },
              {
                title: "Service Staff",
                text: "From black-tie to casual, we provide experienced staff, including waiters and chefs.",
                img: "/cater/IMG-20250822-WA0053.jpg",
              },
              {
                title: "Flowers & Décor",
                text: "Décor and floral design arranged through our sources or yours, plus lighting and AV.",
                img: "/cater/pexels-claudia-ferrer-2001874974-28998260.jpg",
              },
            ].map((service, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
                <Image
                  src={service.img}
                  alt={service.title}
                  width={400}
                  height={250}
                  className="object-cover w-full h-48"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-black">{service.title}</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">{service.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Events Section */}
        <section className="py-16 md:py-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-black">
            Events We Cater
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[ 
              {
                title: "Entertainment",
                text: "We can arrange entertainment upon request through our trusted sources.",
                img: "/cater/pexels-pixabay-207474.jpg",
              },
              {
                title: "Event Spaces",
                text: "We help you find the perfect venue that suits your needs.",
                img: "/catering pics/pexels-rachel-claire-4577167.jpg",
              },
              {
                title: "Weddings & Showers",
                text: "Personalized planning and catering for weddings and bridal showers.",
                img: "/catering pics/pexels-daria-andrievskaya-137434684-11066891.jpg",
              },
              {
                title: "Cocktail Receptions",
                text: "Custom catering experiences for intimate parties or large celebrations.",
                img: "/catering pics/pexels-ivan-samkov-8084639.jpg",
              },
              {
                title: "Corporate Events",
                text: "From boxed lunches to full-scale buffets, we deliver excellence.",
                img: "/catering pics/pexels-change-c-c-974768353-33014400.jpg",
              },
            ].map((event, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
                <Image
                  src={event.img}
                  alt={event.title}
                  width={400}
                  height={250}
                  className="object-cover w-full h-48"
                />
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-3 text-black">{event.title}</h3>
                  <p className="text-gray-900 text-sm leading-relaxed">{event.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

       {/* Long-term Goals */}
<section className="py-10 md:py-12 bg-gradient-to-r from-red-50 to-yellow-50 rounded-2xl shadow-sm mb-16">
  <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-black">
    Our Long-term Goals
  </h2>
  
  <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 text-black text-base leading-relaxed">
    <ul className="list-disc list-inside space-y-3">
      <li>Seek new markets and opportunities while retaining loyal clients.</li>
      <li>Offer personalized service and care about every client’s needs.</li>
      <li>Become a one-stop shop for all catering and event requirements.</li>
    </ul>
    <ul className="list-disc list-inside space-y-3">
      <li>Create lasting memories and efficient functions.</li>
      <li>Build strong client relationships that last a lifetime.</li>
      <li>Be the buzz of the catering industry nationwide and beyond.</li>
    </ul>
  </div>
</section>


      </div>
    </main>
  );
}