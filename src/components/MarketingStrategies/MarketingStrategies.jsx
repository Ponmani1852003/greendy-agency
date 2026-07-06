const cards = [
  { img: '/marketing1.png' },
  { img: '/marketing2.png' },
  { img: '/marketing3.png' },
]

export default function MarketingStrategies() {
  return (
    <section className="py-20 bg-brand-bg">
      <div className="section-container">
        <div className="text-center max-w-xl mx-auto mb-14">
          <h2 className="text-2xl md:text-4xl font-bold text-brand-text mb-4">Why you need multiple marketing strategies</h2>
          <p className="text-brand-muted">Choose your best ecommerce store</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <div key={i} className="card overflow-hidden hover:border-brand-green/40 transition-colors">
              <img src={card.img} alt="Marketing" className="w-full h-48 object-cover" />
              <div className="p-6">
                <span className="text-brand-green text-xs font-semibold">Marketing</span>
                <h3 className="font-semibold text-brand-text text-lg mt-2 mb-2">Online marketing step by step</h3>
                <p className="text-sm text-brand-muted mb-4">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Adipiscing pellentesque proin cras, integer.
                </p>
                <a
                  href="#reviews"
                  className="inline-flex items-center text-sm  bg-brand-green text-white px-5 py-2.5 rounded-md hover:bg-brand-greenDark transition-colors"
                >
                  Read More 
                  <img src="/right arrow.png" alt="" className="ml-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
