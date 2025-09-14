// src/app/components/Footer.tsx
export default function Footer() {
  const footerLinks = [
    { title: "Experience", links: ["People", "Services"] },
    { title: "Insights", links: ["Trendscape", "Publications", "Podcast"] },
    { title: "About us", links: ["Our Firm", "Locations", "Responsible Business", "Newsroom", "Awards & Rankings", "Perspective: 2024", "2024 Responsible Business Review", "Former Partners"] },
    { title: "Join Us", links: ["Careers", "Apply", "Inside Beddow Chambers & Counsel", "Alumni"] },
    { title: "Resources", links: ["M&A Explorer", "Debt Explorer", "US Administration Tracker", "CFIUS FIRRMA Tool 2.0", "Dawn Raid Analysis Quarterly", "Non-Compete Resource Center (NCRC)"] },
  ];

  return (
    <footer id="footer" className="bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* News Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {[
            { date: "09 SEPTEMBER 2025", title: "Beddow Chambers & Counsel designated 'Elite' international firm in Latin Lawyer 250" },
            { date: "01 SEPTEMBER 2025", title: "Beddow Chambers & Counsel confirmed leading US law firm for UK-listed company advisory in Q3 Corporate Advisers Rankings Guide" },
            { date: "21 AUGUST 2025", title: "Beddow Chambers & Counsel achieves Band 1 rankings in Chambers Latin America 2026" },
            { date: "18 JULY 2025", title: "Latin Lawyer ranks Beddow Chambers & Counsel the most active international law firm in Latin America in 2024" },
          ].map((item, index) => (
            <div key={index} className="text-sm">
              <div className="text-gray-400">{item.date}</div>
              <div className="text-white">{item.title}</div>
            </div>
          ))}
        </div>

        {/* Footer Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 mb-8">
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social & Cookie */}
        <div className="flex flex-wrap justify-between items-center pt-8 border-t border-gray-800">
          <div className="text-gray-400 text-sm">
            © Beddow Chambers & Counsel LLP 1996–2025<br />
            Attorney Advertising. Prior results do not guarantee a similar outcome.<br />
            Email: Barristergeraldbeddow0900@gmail.com<br />
            Phone: 6142037932<br />
            2450 Peachtree Road NE, Suite 600 Atlanta, GA 30305
          </div>
          <div className="flex space-x-6">
            <a href="mailto:Barristergeraldbeddow0900@gmail.com" className="text-gray-400 hover:text-white">Contact</a>
            <a href="#" className="text-gray-400 hover:text-white">Subscribe</a>
            <a href="#" className="text-gray-400 hover:text-white">Legal</a>
            <a href="#" className="text-gray-400 hover:text-white">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-white">Modern Slavery Statement</a>
            <a href="#" className="text-gray-400 hover:text-white">Remote Access</a>
          </div>
        </div>
      </div>
    </footer>
  );
}