const items = [
  { title: 'Strategy and Research', desc: 'Based on deep researching we create the best strategy due to your needs.' },
  { title: 'Development', desc: 'We create the best solution relying on own platform, the experience of our partners and modern tendency.' },
  { title: 'Strategy & visual design', desc: 'It is possible to see the future result with the prognosticate ground plan.' },
  { title: 'Conversion optimization', desc: 'We teach your call-center team how to talk efficiently to your clients.' },
]

export default function WhatWeDo() {
  return (
    <section className="py-20 bg-brand-bg">
      <div className="section-container">
        <div className="text-center max-w-xl mx-auto mb-14">
          <h2 className="text-2xl md:text-4xl font-bold text-brand-text mb-4">What We Do</h2>
          <p className="text-brand-muted">We are flexible and cope with multiple tasks to make you a leader in the market.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <img
            src="/Group 104.png"
            alt="Design tools"
            className="rounded-3xl w-full h-auto max-h-[420px]"
          />

          <div>
            <h3 className="text-2xl font-bold text-brand-text mb-6">Good Design Increases Sales</h3>
            <div className="grid sm:grid-cols-2 gap-6 ">
              {items.map((item) => (
                <div
                  key={item.title}
                  className="p-10 hover:shadow-[0_0_18px_4px_rgba(18,209,142,0.35)] rounded-md p-4 transition-shadow"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="w-10 h-10">
                      <img src="/checkbox.png" alt="check" className="w-full h-full object-contain" />
                    </span>
                    <h4 className="font-semibold text-brand-text">{item.title}</h4>
                  </div>
                  <p className="text-sm text-brand-muted">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}