export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For SaaS Founders &amp; Growth Teams
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Know Which Trial Users Will Convert —{" "}
          <span className="text-[#58a6ff]">Before They Decide</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Upload your trial user data, get instant behavioral cohorts, and see exactly which users are most likely to convert — with actionable steps to push them over the line.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Analyzing — $19/mo
        </a>
        <p className="text-xs text-[#484f58] mt-3">Cancel anytime. No credit card required for trial.</p>
      </section>

      {/* Feature highlights */}
      <section className="grid sm:grid-cols-3 gap-4 mb-20">
        {[
          { icon: "⚡", title: "Instant Cohorts", desc: "Behavioral clustering runs in seconds on your CSV or API data." },
          { icon: "🎯", title: "Conversion Score", desc: "Each user gets a likelihood-to-convert score with key drivers." },
          { icon: "📈", title: "Actionable Insights", desc: "Know exactly which features to highlight for each cohort." }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">{f.icon}</div>
            <div className="font-semibold text-white mb-1">{f.title}</div>
            <div className="text-sm text-[#8b949e]">{f.desc}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20" id="pricing">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$19</div>
          <div className="text-[#8b949e] text-sm mb-6">/month · billed monthly</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited trial user uploads",
              "Behavioral cohort clustering",
              "Conversion likelihood scores",
              "CSV &amp; REST API ingestion",
              "Email digest of top opportunities",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span dangerouslySetInnerHTML={{ __html: item }} />
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-sm transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does the cohort clustering work?",
              a: "We apply k-means clustering on behavioral signals like feature usage, session frequency, and time-to-value to group trial users into meaningful segments automatically."
            },
            {
              q: "What data do I need to get started?",
              a: "A CSV with user IDs, signup dates, and any behavioral events (logins, feature clicks, etc.). You can also connect via our REST API for real-time ingestion."
            },
            {
              q: "Can I cancel anytime?",
              a: "Yes. Your subscription is managed through Lemon Squeezy and you can cancel from your billing portal at any time with no penalties."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="font-semibold text-white mb-2">{item.q}</div>
              <div className="text-sm text-[#8b949e]">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58] mt-20">
        &copy; {new Date().getFullYear()} Trial Cohort Analyzer. All rights reserved.
      </footer>
    </main>
  );
}
