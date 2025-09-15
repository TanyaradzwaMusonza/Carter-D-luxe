import React from "react";
import Image from "next/image";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";

export default function Hero() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 -z-10">
          <Image
            src="/catering pics/Grilled Kebabs with Assorted Sides Platter.png"
            alt="Hero Background"
            fill
            priority
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-3xl px-6">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4
          ">
            
            Cater D&apos;Luxe Events
          </h1>
          <p className="text-lg md:text-xl text-white mb-6">
            Elevating Every Occasion with Exceptional Culinary Experiences
          </p>
          <p className="text-md md:text-lg text-white mb-8">
            From intimate gatherings to grand celebrations, we craft unforgettable
            dining experiences that bring people together and create lasting memories.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="/contact"
              className="bg-[#d4af37] hover:bg-yellow-500 text-black font-semibold py-3 px-6 rounded shadow transition"
            >
              Book Your Event
            </a>
            <a
              href="/services"
              className="bg-transparent border border-white text-white hover:bg-white hover:text-black font-semibold py-3 px-6 rounded shadow transition"
            >
              View Our Services
            </a>
          </div>
        </div>
      </section>

      <Services />
      <Gallery />
      <Testimonials />
    </>
  );
}
