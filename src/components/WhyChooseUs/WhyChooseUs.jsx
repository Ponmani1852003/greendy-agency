const points = [
  { icon: '/043-window.png', title: 'We are commerce first', desc: 'We are improving businesses based on our vast experience.' },
  { icon: '/019-laptop.png', title: 'Our focus is on growth', desc: 'Our main goal is to make your online store better every day.' },
  { icon: '/050-shopping bag.png', title: 'Transparency', desc: 'You can follow all our steps due to strategy and be a part of changes.' },
  { icon: '/008-open 24 hours.png', title: "We're experts", desc: 'The team of experts includes business owners and advisers.' },
]

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-brand-surface/40">
      <div className="section-container grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block text-brand-green font-semibold text-sm mb-4">Why us</span>
          <h2 className="text-xl md:text-4xl text-brand-text mb-8 leading-snug">
            Why top Ecommerce and startup companies choose us :
          </h2>

          <div className="grid sm:grid-cols-2 gap-6 mb-8 ">
            {points.map(({ icon, title, desc }) => (
              <div key={title} className="card p-5 hover:shadow-[0_0_18px_4px_rgba(18,209,142,0.35)]">
                <div className="w-10 h-10    flex items-center justify-center overflow-hidden mb-3">
                  <img src={icon} alt={title} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-semibold text-brand-text mb-1">{title}</h3>
                <p className="text-sm text-brand-muted">{desc}</p>
              </div>
            ))}
          </div>

          <a
            href="#reviews"
            className="inline-flex items-center bg-brand-green text-brand-bg  px-7 py-4 rounded-md text-white hover:bg-brand-greenDark transition-colors"
          >
            Let's Chat &rarr;
          </a>
        </div>

        <img
          src="/Mask Group.png"
          alt="Working professional"
          className="rounded-3xl object-cover w-full h-full max-h-[520px]"
        />
      </div>
    </section>
  )
}