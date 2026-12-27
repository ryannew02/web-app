export default function Footer() {
  const footerLinks = {
    'Company': ['About Us', 'Careers', 'Press', 'Blog'],
    'Support': ['Help Center', 'Safety', 'Cancellation', 'Contact Us'],
    'Rentals': ['RV Rentals', 'Camper Vans', 'Campgrounds', 'National Parks'],
    'List Your RV': ['How It Works', 'Owner Resources', 'Community', 'Trust & Safety'],
  }

  return (
    <footer className="bg-footer text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-sm uppercase tracking-wider text-white/90 mb-4">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-white/60 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-accent text-white font-bold text-xs">
              W
            </span>
            <span className="font-serif text-lg font-bold text-white">Wanderlust</span>
          </div>
          <p className="text-sm text-white/50">
            © 2026 Wanderlust RV Rentals. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">
              Privacy
            </a>
            <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">
              Terms
            </a>
            <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
