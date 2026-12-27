const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-950 border-t border-gray-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-white font-bold">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500 text-gray-950 font-extrabold text-xs">
              AP
            </span>
            ArcPulse
          </div>
          <p className="text-sm text-gray-500">
            &copy; {year} ArcPulse. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
              Privacy
            </a>
            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
              Terms
            </a>
            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
              Status
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
