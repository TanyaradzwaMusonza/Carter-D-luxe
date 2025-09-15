import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Users, Award, Heart, Target, Shield } from "lucide-react";
import Image from "next/image";
import AOS from "aos";
import "aos/dist/aos.css";

const About = () => {
  const phrases = ["Luxury Catering", "Exquisite Dining", "Unforgettable Events"];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: true,
    });

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % phrases.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const values = [
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Passion for Excellence",
      description:
        "Every dish, every detail, every moment is crafted with unwavering dedication to perfection.",
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Trust & Reliability",
      description:
        "We honor our commitments and deliver consistent, exceptional service you can depend on.",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Client-Centric Approach",
      description:
        "Your vision guides our creativity as we work together to exceed your expectations.",
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Uncompromising Quality",
      description:
        "From ingredients to presentation, we maintain the highest standards in everything we do.",
    },
  ];

  const stats = [
    { number: "15+", label: "Years of Excellence" },
    { number: "2,500+", label: "Events Catered" },
    { number: "50+", label: "Expert Team Members" },
    { number: "98%", label: "Client Satisfaction" },
  ];

  return (
   <div className="pt-0">
  {/* Hero Section */}
 {/* Hero Section */}
<section className="relative min-h-[80vh] w-full overflow-hidden flex flex-col justify-center items-center text-center text-white">
  {/* Background Image */}
  <div className="absolute inset-0 -z-10">
    <Image
      src="/catering pics/pexels-ag-inspirations-294197814-13227399.jpg" // <-- replace with your hero image
      alt="Culinary excellence"
      fill
      style={{ objectFit: "cover", objectPosition: "center" }}
      priority
    />
    {/* Optional overlay for better text contrast */}
    <div className="absolute inset-0 bg-black/40"></div>
  </div>

  <motion.p
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1, delay: 0.3 }}
    className="text-4xl md:text-5xl max-w-3xl mt-10"
    style={{ fontFamily: "Playfair Display, serif" }}
  >
    Crafting Culinary Excellence
  </motion.p>
  <motion.p
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
    className="text-xl md:text-2xl font-bold mt-6"
    style={{ fontFamily: "Montserrat" }}
  >
    We specialize in{" "}
    <span className="text-yellow-300 transition-opacity duration-500" key={currentIndex}>
      {phrases[currentIndex]}
    </span>
  </motion.p>

  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.8, delay: 0.5 }}
    className="flex space-x-4 mt-10"
  >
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
  </motion.div>
</section>


      {/* Company Story */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2
                className="text-4xl md:text-5xl font-bold mb-6 text-charcoal text-black"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Our Story
              </h2>
              <p className="text-lg text-gray-900 mb-6">
                Founded in 2009 by Chef Isabella Moreau and Event Specialist
                Marcus Thompson, Cater D'Luxe Events began as a shared vision to
                elevate the catering industry through exceptional cuisine and
                unparalleled service.
              </p>
              <p className="text-lg text-gray-900 mb-6">
                What started as a boutique catering service has grown into a
                full-service event management company, serving discerning
                clients across the region. Our reputation is built on three
                pillars: culinary excellence, meticulous attention to detail,
                and genuine care for our clients' vision.
              </p>
              <p className="text-lg text-gray-900">
                Today, we're proud to be the preferred choice for luxury
                weddings, corporate galas, intimate gatherings, and grand
                celebrations. Every event we cater is a testament to our
                commitment to creating moments.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <Image
                src="/cater/IMG-20250822-WA0046.jpg"
                alt="Elegant dining setup"
                className="rounded-2xl shadow-2xl object-fill max-h-[400px] "
                height={450}
                width={600}
                
              />
            </motion.div>
          </div>
        </div>
      </section>

    {/* Mission & Vision */}
<section className="py-20 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="bg-burgundy text-gray-900 p-8 rounded-2xl shadow-lg"
      >
        <Target className="h-12 w-12 text-gold mb-6" />
        <h3
          className="text-3xl font-bold mb-4 text-black"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          Mission
        </h3>
        <p className="text-lg text-gray-900">
          We believe the key to success is to never settle for mediocrity.
          We also acknowledge that our reputation relies on our client's
          satisfaction. We care about getting to know you and offering
          personalized service.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
        className="bg-charcoal text-gray-900 p-8 rounded-2xl shadow-lg"
      >
        <Award className="h-12 w-12 text-gold mb-6" />
        <h3
          className="text-3xl font-bold mb-4"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          Vision
        </h3>
        <p className="text-lg text-gray-900">
          Our vision is to be a household name in this country and abroad
          at affordable prices.
        </p>
      </motion.div>
    </div>
  </div>
</section>

      {/* Values */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2
              className="text-4xl md:text-5xl font-bold mb-4 text-black"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Our Values
            </h2>
            <p className="text-xl text-gray-900 max-w-3xl mx-auto">
              We are firm believers of good attitude.We also believe in
              excellent service equals the longetivity of your business, hence
              we are driven by these attributes.
            </p>
            s
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 group text-center"
              >
                <div className="text-gray-900 group-hover:text-gold transition-colors duration-300 mb-4 flex justify-center">
                  {value.icon}
                </div>
                <h3
                  className="text-xl font-semibold mb-3 text-black"
                  style={{ fontFamily: "Playfair Display, serif" }}
                >
                  {value.title}
                </h3>
                <p className="text-gray-900 text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2
              className="text-4xl md:text-5xl font-bold mb-4 text-black"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Meet Our Leadership
            </h2>
            <p className="text-xl text-gray-900 max-w-3xl mx-auto">
              The passionate professionals behind every exceptional event and
              culinary experience.
            </p>
          </motion.div>
<div className="flex space-x-8 overflow-x-auto px-4 py-6 no-scrollbar">
  {[
    {
      name: "Chiedza.R.Kapfunde",
      role: "Director",
      img: "/IMAGES/androgynous-avatar-non-binary-queer-person.jpg"
    },
    {
      name: "Patience Kapfunde",
      role: "Director",
      img: "/cater/IMG-20250822-WA0044.jpg"
    },
    {
      name: "Linda Tabvuma",
      role: "Canteen Supervisor",
      img: "/IMAGES/androgynous-avatar-non-binary-queer-person.jpg"
    },
    {
      name: "Ronia Tsatsa",
      role: "Assistant Chef",
      img: "/IMAGES/androgynous-avatar-non-binary-queer-person.jpg"
    },
    {
      name: "John Dzinzi",
      role: "Assistant Chef",
      img: "/IMAGES/androgynous-avatar-non-binary-queer-person.jpg"
    },
    {
      name: "Mairess Mawoma",
      role: "Kitchen Reporter",
      img: "/IMAGES/androgynous-avatar-non-binary-queer-person.jpg"
    },
    {
      name: "Sophia Takawira",
      role: "Kitchen Reporter",
      img: "/IMAGES/androgynous-avatar-non-binary-queer-person.jpg"
    },
    {
      name: "Tambudzai Chinyika",
      role: "Kitchen Reporter",
      img: "/IMAGES/androgynous-avatar-non-binary-queer-person.jpg"
    }
  ].map((member, index) => (
    <motion.div
      key={index}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="flex-shrink-0 w-56 text-center"
    >
      <img
        src={member.img}
        alt={member.name}
        className="w-48 h-48 rounded-full mx-auto mb-6 object-cover shadow-lg"
      />
      <h3
        className="text-2xl font-bold mb-2 text-black"
        style={{ fontFamily: "Playfair Display, serif" }}
      >
        {member.name}
      </h3>
      <p className="text-gold font-semibold mb-3 text-black">{member.role}</p>
    </motion.div>
  ))}
</div>

        </div>
      </section>
    </div>
  );
};

export default About;
