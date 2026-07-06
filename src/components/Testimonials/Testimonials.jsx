const testimonials = [
  { name: 'Client name', role: 'Post', quote: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam urna, tempor in penatibus ullamcorper. In quis purus pharetra scelerisque sed id eleifend erat. Integer imperdiet nullam eget lectus. Fames urna, ut lacus, et eu nunc integer consequat.' },
  { name: 'Client name', role: 'Post', quote: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam urna, tempor in penatibus ullamcorper. In quis purus pharetra scelerisque sed id eleifend erat. Integer imperdiet nullam eget lectus. Fames urna, ut lacus, et eu nunc integer consequat.' },
  { name: 'Client name', role: 'Post', quote: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam urna, tempor in penatibus ullamcorper. In quis purus pharetra scelerisque sed id eleifend erat. Integer imperdiet nullam eget lectus. Fames urna, ut lacus, et eu nunc integer consequat.' },
]

export default function Testimonials() {
  return (
    <section className="py-20 bg-brand-bg overflow-hidden">
      <div className="section-container">
        <div className="text-center max-w-xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-text mb-4">What our client say</h2>
          <p className="text-brand-muted">We are flexible and cope with multiple tasks to make you a leader in the market.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="relative bg-brand-surface  rounded-2xl p-8 pt-12 hover:shadow-[0_0_25px_rgba(18,209,142,0.15)]"
            >
              <img
                src="/quote.png"
                alt="quote"
                className="absolute -top-4 -left-2 w-14 h-14 opacity-80 select-none pointer-events-none"
              />
              <p className="text-brand-text/90 text-sm italic leading-relaxed mb-8">{t.quote}</p>
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-brand-text/90 inline-block" />
                <div className="text-left">
                  <p className="font-semibold text-brand-text text-sm">{t.name}</p>
                  <p className="text-xs text-brand-muted">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}