import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import Image from 'next/image';

const Contact = () => {
  const phrases = ['Luxury Catering', 'Exquisite Dining', 'Unforgettable Events'];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % phrases.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    guestCount: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
    setFormData({
      name: '',
      email: '',
      phone: '',
      eventType: '',
      eventDate: '',
      guestCount: '',
      message: '',
    });
  };

  const contactInfo = [
    {
      icon: <Phone className="h-6 w-6" />,
      title: 'Surrey Marondera',
      details: ['Contact: Wise', 'Cell: +263 712 887 163'],
      action: 'tel:+263712887163',
    },
    {
      icon: <Mail className="h-6 w-6" />,
      title: 'Mercy',
      details: ['+263 772 623 944'],
      action: 'mailto:info@caterdluxe.com',
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: ['Esk Bank FarmShop', 'Arundel Village'],
      details: ['Patricia', '+263 774 989 101'],
      action: 'https://maps.google.com',
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: 'Pick n Pay Borrowdale and Westgate',
      details: ['Ally', '+263 779 424 188'],
      action: null,
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: 'Food Lovers Honey Dew Greendale',
      details: ['Evans', '+263 779 424 188'],
      action: null,
    },
  ];

  const faqs = [
    {
      question: "How far in advance should I book?",
      answer: "We recommend booking 3-6 months in advance for weddings and large events, 2-4 weeks for corporate events, and 1 week for smaller gatherings."
    },
    {
      question: "Do you accommodate dietary restrictions?",
      answer: "Absolutely! We specialize in creating custom menus for all dietary needs including vegetarian, vegan, gluten-free, kosher, and halal options."
    },
    {
      question: "What's included in your service?",
      answer: "Our full-service packages include menu planning, food preparation, professional staff, setup, service, and cleanup. We handle every detail so you can enjoy your event."
    },
    {
      question: "Do you provide equipment and linens?",
      answer: "Yes, we provide all necessary serving equipment, elegant linens, and can arrange for specialty items like custom lighting, floral arrangements, and entertainment."
    }
  ];

  return (
    <div className="pt-0 font-['Playfair Display, serif']">

    {/* Hero Section */}
<section className="relative min-h-[70vh] w-full overflow-hidden flex flex-col justify-center items-center text-center text-white px-4 sm:px-6 lg:px-8">
  {/* Background Image */}
  <div className="absolute inset-0 -z-10">
    <Image
      src="/catering pics/pexels-daniela-elena-tentis-118658-262959.jpg" // <-- replace with your hero image
      alt="Contact hero background"
      fill
      style={{ objectFit: "cover", objectPosition: "center" }}
      priority
    />
    {/* Optional overlay for text readability */}
    <div className="absolute inset-0 bg-black/40"></div>
  </div>

  {/* Animated floating shapes */}
  <div className="absolute top-10 left-10 w-20 h-20 bg-cyan-400/20 rounded-full blur-3xl animate-pulse-slow"></div>
  <div className="absolute bottom-10 right-10 w-28 h-28 bg-white/10 rounded-full blur-3xl animate-pulse-slow"></div>

  <motion.p
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1, delay: 0.3 }}
    className="text-4xl md:text-5xl lg:text-6xl max-w-3xl mt-15 font-serif"
    style={{ fontFamily: "Playfair Display, serif" }}
  >
    Let’s Plan Your Perfect Event
  </motion.p>

  <motion.p
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
    className="text-xl md:text-2xl font-semibold mt-6 font-serif"
  >
    We’re here to bring your vision to life with{" "}
    <span className="text-yellow-300 transition-opacity duration-500" key={currentIndex}>
      {phrases[currentIndex]}
    </span>
  </motion.p>

  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.8, delay: 0.5 }}
    className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4 mt-15"
  >
    <div className="flex flex-col sm:flex-row justify-center gap-4">
      <a
        href="/contact"
        className="bg-[#d4af37] hover:bg-yellow-500 text-black font-semibold py-3 px-6 rounded shadow transition"
      >
        Start your Inquiry
      </a>
      <a
        href="/menu"
        className="bg-transparent border border-white text-white hover:bg-white hover:text-black font-semibold py-3 px-6 rounded shadow transition"
      >
        Explore Our Menu
      </a>
    </div>
  </motion.div>
</section>


{/* Colors #7b2d26 #d4af37 */}
      {/* Contact Form & Info */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="bg-white p-8 h-full rounded-2xl shadow-lg"
                id="contact-form"
              >
                <h2 className="text-3xl font-bold mb-6 text-black">
                  Plan Your Event
                </h2>

                {isSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 bg-green-100 border border-green-300 rounded-lg flex items-center space-x-2"
                  >
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-green-800">Thank you! We'll contact you within 24 hours.</span>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-gray-800 mb-2">Full Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-burgundy focus:border-burgundy transition-colors duration-300"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-800 mb-2">Email Address *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-burgundy focus:border-burgundy transition-colors duration-300"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-gray-800 mb-2">Phone Number</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-burgundy focus:border-burgundy transition-colors duration-300"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                    <div>
                      <label htmlFor="eventType" className="block text-sm font-semibold text-gray-800 mb-2">Event Type *</label>
                      <select
                        id="eventType"
                        name="eventType"
                        value={formData.eventType}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-burgundy focus:border-burgundy transition-colors duration-300"
                      >
                        <option value="">Select event type</option>
                        <option value="wedding">Wedding</option>
                        <option value="corporate">Corporate Event</option>
                        <option value="private">Private Function</option>
                        <option value="canteen">Canteen Management</option>
                        <option value="catering">Outside Catering</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="eventDate" className="block text-sm font-semibold text-gray-700 mb-2">Event Date</label>
                      <input
                        type="date"
                        id="eventDate"
                        name="eventDate"
                        value={formData.eventDate}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-burgundy focus:border-burgundy transition-colors duration-300"
                      />
                    </div>
                    <div>
                      <label htmlFor="guestCount" className="block text-sm font-semibold text-gray-700 mb-2">Guest Count</label>
                      <select
                        id="guestCount"
                        name="guestCount"
                        value={formData.guestCount}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-burgundy focus:border-burgundy transition-colors duration-300"
                      >
                        <option value="">Select guest count</option>
                        <option value="1-25">1-25 guests</option>
                        <option value="26-50">26-50 guests</option>
                        <option value="51-100">51-100 guests</option>
                        <option value="101-200">101-200 guests</option>
                        <option value="201-500">201-500 guests</option>
                        <option value="500+">500+ guests</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={12} // Increased rows for larger textarea
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-burgundy focus:border-burgundy transition-colors duration-300 resize-none"
                      placeholder="Tell us about your event vision, dietary requirements, or any special requests..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-burgundy text-black px-8 py-4 rounded-full font-semibold hover:bg-[#d4af37] hover:text-black transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                  >
                    <Send size={20} />
                    <span>Send Message</span>
                  </button>
                </form>
              </motion.div>
            </div>

            {/* Contact Info Cards */}
            <div className="space-y-8 lg:mt-0 mt-8">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="flex items-start space-x-4">
                    <div className="text-gray-900 group-hover:text-gold transition-colors duration-300">
                      {info.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 text-black font-serif">{info.title}</h3>
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-gray-700 mb-1">
                          {info.action && idx === 0 ? (
                            <a href={info.action} className="hover:text-burgundy transition-colors duration-300">
                              {detail}
                            </a>
                          ) : detail}
                        </p>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-black font-['Roboto']">Find Us</h2>
            <p className="text-xl text-gray-800 max-w-3xl mx-auto">
              Visit our headquarters or we'll come to your venue. We serve the entire metropolitan area and beyond.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative h-96 bg-gray-200 rounded-2xl overflow-hidden shadow-lg"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.682!2d-73.98785!3d40.75773!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1635181216000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            ></iframe>

            <div className="absolute top-6 left-6 bg-white bg-opacity-95 backdrop-blur-sm p-4 rounded-lg shadow-lg">
              <div className="flex items-center space-x-2">
                <MapPin className="h-5 w-5 text-burgundy" />
                <div>
                  <p className="font-semibold text-charcoal">Cater D'Luxe Events</p>
                  <p className="text-sm text-gray-600">123 Luxury Lane</p>
                  <p className="text-sm text-gray-600">Gourmet City, GC 12345</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-black font-['Roboto']">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-800">
              Quick answers to common questions about our catering and event services.
            </p>
          </motion.div>

          <div className="space-y-6 text-black">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-lg"
              >
                <h3 className="text-lg font-bold mb-2 text-charcoal font-['Roboto']">
                  {faq.question}
                </h3>
                <p className="text-gray-800">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default Contact;
