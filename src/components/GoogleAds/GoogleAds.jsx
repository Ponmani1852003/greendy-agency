const items = [
  { title: 'Campaign development', desc: 'Create your unique advertisement easily without extra time or money.' },
  { title: 'Campaign launch', desc: 'Start your commerce with the social media announcement. Get more client without much effort.' },
  { title: 'Optimization', desc: 'Save your money with the simple upgrades and enjoy your profit instantly.' },
  { title: 'Measurement', desc: 'Discover the website activity with the analytics tools simply and unmistakably.' },
]

export default function GoogleAds() {
  return (
    <section className="py-16 bg-brand-bg">
      <div className="section-container grid lg:grid-cols-2 gap-12">
        <div>
          <h3 className="text-2xl font-bold text-brand-text w-64 mb-10">Get More Customers with Google Ads</h3>
          <div className="grid sm:grid-cols-2 gap-6">
            {items.map((item) => (
              <div
                key={item.title}
                className="p-10 rounded-md hover:shadow-[0_0_18px_4px_rgba(18,209,142,0.35)] p-5 transition-shadow"
              >
                <div className="flex items-center gap-3 mb-2 pb-5">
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

        <div className="relative flex justify-center">
          <img
            src="/Group 105.png"
            alt="Team working"
            className="rounded-3xl"
          />
        </div>
      </div>
    </section>
  )
}