export default function Hero() {
  const metrics = [
    { label: 'Monitored Services', value: '128', icon: '🖥' },
    { label: 'Uptime (30d)', value: '99.97%', icon: '📈' },
    { label: 'Alerts Resolved', value: '1,247', icon: '🔔' },
  ]

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 pt-16 overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[600px] w-[600px] rounded-full bg-emerald-500/10 blur-[120px]" />
        <div className="absolute top-1/3 left-1/4 h-[400px] w-[400px] rounded-full bg-cyan-500/5 blur-[100px]" />
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-400 mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          Live Monitoring — Always On
        </span>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight tracking-tight">
          AI-Powered Monitoring
          <br />
          <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            That Never Sleeps
          </span>
        </h1>

        <p className="mt-6 text-base sm:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
          ArcPulse gives your team real-time insight into every service, endpoint,
          and pipeline. Detect anomalies before they become outages.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#get-started"
            className="inline-flex items-center rounded-lg bg-emerald-500 px-8 py-3 text-base font-semibold text-gray-950 hover:bg-emerald-400 transition-colors shadow-lg shadow-emerald-500/25"
          >
            Start Monitoring Free
            <svg className="ml-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
          <a
            href="#features"
            className="inline-flex items-center rounded-lg border border-gray-700 px-8 py-3 text-base font-semibold text-gray-300 hover:text-white hover:border-gray-500 transition-colors"
          >
            Learn More
          </a>
        </div>

        {/* 3-Metric Status Strip */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-gray-800 bg-gray-900/60 backdrop-blur px-6 py-5 text-center transition-transform hover:scale-[1.03]"
            >
              <span className="text-2xl mb-2 block">{m.icon}</span>
              <p className="text-2xl sm:text-3xl font-bold text-white">{m.value}</p>
              <p className="text-xs text-gray-500 mt-1 font-medium uppercase tracking-wider">
                {m.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
