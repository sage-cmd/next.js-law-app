import Image from 'next/image';

// src/app/components/Services.tsx
export default function Services() {
  return (
    <section id="services" className="relative py-20 bg-white">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-black mb-6">Mergers & Acquisitions</h2>
        <p className="text-black mb-8 max-w-3xl">
          M&A can elevate businesses to new heights. We help companies, financial institutions and private equity firms achieve their strategic goals on their most complex, transformative deals.
          <a href="#trendscape" className="text-blue-400 hover:underline"> Learn More</a>
        </p>

        <div className="space-y-4">
          {[
            { title: "Industries", desc: "Learn about the breadth of our industry experience" },
            { title: "Practices", desc: "Explore how we deliver results for our clients" },
            { title: "Regions", desc: "Discover where we work with our clients globally" },
          ].map((item, index) => (
            <div key={index} className="border-b border-gray-400 pb-2">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-semibold text-black">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}