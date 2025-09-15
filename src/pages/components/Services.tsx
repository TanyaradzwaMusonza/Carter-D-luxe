// app/components/Services.tsx
import Image from "next/image";

const services = [
  {
    title: "Weddings ",
    description: "Exquisite catering for weddings, parties, and intimate gatherings tailored to your taste.",
    image: "/catering pics/pexels-mat-brown-150387-1395964.jpg",
    
  },
  {
    title: "Conferences ",
    description: "Professional catering solutions for business meetings, conferences, and corporate events.",
    image: "/catering pics/pexels-pixabay-50675.jpg",
    
  },
  {
    title: "Outside Catering",
    description: "Fresh and vibrant outdoor catering perfect for festivals, picnics, and open-air events.",
    image: "/catering pics/Cozy Outdoor Bakery Display.png",
    
  },
  {
    title: " Private Functions",
    description: "Luxurious buffet spreads and banquet-style dining for grand celebrations.",
    image: "/catering pics/pexels-angel-ayala-321556-28976235.jpg",
    
  },
  {
    title: "Food Processing",
    description: "Stylish food and drinks tailored for cocktail evenings and social mixers.",
    image: "/catering pics/pexels-tom-davis-2148511154-30146091.jpg",
    
  },
  {
    title: "Canteen Management",
    description: "Personalized menus crafted to suit your unique preferences and dietary needs.",
    image: "/catering pics/pexels-naimbic-2291367 (1).jpg",
    
  },
];

export default function Services() {
  return (
  
  
    <section className="text-white py-20">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl text-black font-bold mb-4" style={{ fontFamily: "Playfair Display, serif" }}>Our Services</h2>
        <p className="text-lg text-black mb-12">
          From intimate gatherings to grand celebrations, we offer a comprehensive range of catering and event services tailored to your needs.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 top-10"> {/* Move cards up */}
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white text-gray-900 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-3" // slightly bigger hover lift
            >
              <div className="relative h-48 w-full">
                <Image
                  src={service.image}
                  alt={service.title}
                  layout="fill"
                  objectFit="cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-xl font-semibold mt-3 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

  