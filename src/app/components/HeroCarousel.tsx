// src/app/components/HeroCarousel.tsx
import Image from 'next/image';

export default function HeroCarousel() {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/firm1.png"
        alt="Hero Background"
        fill
        className="object-cover object-top"
        priority
      />

      {/* Dark Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-start">
        <div className="text-white text-left">
          <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
            Beddow Chambers & Counsel gives legal advice on transformative spectrum sale and commercial agreement with Client
          </h1>
          <div className="mb-6">
            <a href="#services" className="inline-block bg-transparent border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-black transition-colors duration-200">
              Learn more
            </a>
          </div>
        </div>

        {/* Navigation Dots (Optional) */}
        <div className="flex justify-center mt-10 space-x-2">
          <span className="w-3 h-3 bg-white rounded-full"></span>
          <span className="w-3 h-3 bg-gray-500 rounded-full"></span>
          <span className="w-3 h-3 bg-gray-500 rounded-full"></span>
          <span className="w-3 h-3 bg-gray-500 rounded-full"></span>
        </div>
      </div>
    </section>
  );
}