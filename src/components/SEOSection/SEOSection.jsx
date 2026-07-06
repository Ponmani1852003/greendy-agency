const items = [
  { title: 'SEO audit', desc: 'Analyze your next steps and in which way it will have impact on the selling results.' },
  { title: 'On-page SEO', desc: 'Optimize every word on your page for increasing the sales and reach the top of Google searching.' },
  { title: 'Targeted content', desc: 'The targeting content helps you to push ahead less popular categories of goods.' },
  { title: 'Off-page SEO', desc: 'This strategy helps you to increase the trust level to your online store.' },
]

export default function SEOSection() {
  return (
    <section className="py-16 bg-brand-bg">
      <div className="section-container grid lg:grid-cols-2 gap-12">
        <div className="relative flex justify-center order-2 lg:order-1">
          <img src="/Group 106.png" alt="SEO visual" className="rounded-3xl w-92" />
        </div>

        <div className="order-1 lg:order-2">
          <h3 className="text-2xl font-bold text-brand-text mb-10 w-80">Show Up when People Search for What You Sell</h3>
          <div className="grid sm:grid-cols-2 gap-6">
            {items.map((item) => (
              <div
                key={item.title}
                className="p-10  hover:shadow-[0_0_18px_4px_rgba(18,209,142,0.35)] rounded-md p-4 transition-shadow"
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
    </section>
  )
}