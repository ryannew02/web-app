const features = [
  {
    icon: '⚡',
    title: 'Real-Time Alerts',
    description:
      'Get instant notifications via Slack, email, or SMS when anomalies are detected across your infrastructure.',
  },
  {
    icon: '🧠',
    title: 'AI Anomaly Detection',
    description:
      'Our ML models learn your traffic patterns and flag deviations automatically — no manual threshold tuning required.',
  },
  {
    icon: '📊',
    title: 'Unified Dashboards',
    description:
      'Bring metrics from every service into a single, customizable dashboard with drill-down capability.',
  },
  {
    icon: '🔗',
    title: 'Integrations',
    description:
      'Connect with Prometheus, Datadog, CloudWatch, and 50+ other tools out of the box.',
  },
  {
    icon: '🛡️',
    title: 'Incident Playbooks',
    description:
      'Automate response workflows with AI-suggested runbooks that reduce mean-time-to-resolution.',
  },
  {
    icon: '🌍',
    title: 'Global Uptime Checks',
    description:
      'Verify your endpoints from 30+ regions worldwide with sub-minute check intervals.',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-20 sm:py-28 bg-gray-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Everything You Need to Stay Ahead
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Powerful monitoring features packaged in a tool that your developers and ops teams will actually enjoy using.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-xl border border-gray-800 bg-gray-900/40 p-6 transition-all hover:border-emerald-500/40 hover:bg-gray-900/70"
            >
              <span className="text-3xl mb-4 block">{f.icon}</span>
              <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
