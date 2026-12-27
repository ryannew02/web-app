import { useState } from 'react'

interface FAQItem {
  question: string
  answer: string
}

const faqs: FAQItem[] = [
  {
    question: 'How does ArcPulse detect anomalies?',
    answer:
      'ArcPulse uses unsupervised machine learning models trained on your historical metrics. The system continuously adapts to seasonal patterns and normal traffic, flagging deviations that are statistically significant.',
  },
  {
    question: 'Can I use ArcPulse with my existing monitoring stack?',
    answer:
      'Absolutely. ArcPulse integrates with Prometheus, Datadog, CloudWatch, New Relic, Grafana, and many more. You can also ingest data via our open HTTP API or supported agents.',
  },
  {
    question: 'What alerting channels are supported?',
    answer:
      'We support Slack, Microsoft Teams, PagerDuty, email, SMS, and webhooks. You can configure multi-channel escalation policies to ensure the right people are notified.',
  },
  {
    question: 'Is there a free plan?',
    answer:
      'Yes — our Starter plan covers up to 25 endpoints with 5-minute check intervals and 7-day metric retention. No credit card required to sign up.',
  },
  {
    question: 'How quickly can I set up ArcPulse?',
    answer:
      'Most teams are up and running in under 10 minutes. Install the agent, point it at your services, and let our AI handle the rest. We also offer guided onboarding for enterprise customers.',
  },
  {
    question: 'Where is my data stored?',
    answer:
      'All metrics are stored in encrypted form (AES-256) in your chosen region (US, EU, or APAC). We are SOC 2 Type II certified and GDPR compliant.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i)

  return (
    <section id="faq" className="py-20 sm:py-28 bg-gray-900/50">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-gray-400">
            Quick answers to the questions we hear most often.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-xl border border-gray-800 bg-gray-900/40 overflow-hidden transition-colors hover:border-gray-700"
            >
              <button
                type="button"
                aria-expanded={openIndex === i}
                onClick={() => toggle(i)}
                className="flex w-full items-center justify-between px-6 py-5 text-left"
              >
                <span className="text-sm sm:text-base font-medium text-white pr-4">
                  {faq.question}
                </span>
                <span
                  className={`shrink-0 text-gray-400 transition-transform duration-300 ${
                    openIndex === i ? 'rotate-180' : ''
                  }`}
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === i ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <p className="px-6 pb-5 text-sm text-gray-400 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
