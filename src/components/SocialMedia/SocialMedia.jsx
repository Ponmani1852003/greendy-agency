const items = [
  { title: 'Authentic storytelling', desc: 'Tell your clients where were your first steps and failures in this business.' },
  { title: 'Optimized ads', desc: 'Optimize every word on your page for increasing the sales and reach the top of Google searching.' },
  { title: 'Community Engagement', desc: 'Develop business with similar companies or partners.' },
  { title: 'Fostering Growth', desc: 'The accent on social media activities increases the number of your clients.' },
]

export default function SocialMedia() {
  return (
    <section className="py-16 bg-brand-bg">
      <div className="section-container grid lg:grid-cols-2 gap-12">
        <div>
          <h3 className="text-2xl font-bold text-brand-text mb-12">Grow Your Business with Social Media</h3>
          <div className="grid sm:grid-cols-2 gap-6">
            {items.map((item) => (
              <div
                key={item.title}
                className=" p-10 hover:shadow-[0_0_18px_4px_rgba(18,209,142,0.35)] rounded-md p-4 transition-shadow"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-10 h-10">
                    <img src="/checkbox.png" alt="check" className="w-full h-full object-contain" />
                  </span>
                  <h4 className="font-semibold text-brand-text ">{item.title}</h4>
                </div>
                <p className="text-sm text-brand-muted pt-6">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <img
          src="/socialmedia.png"
          alt="Social media work"
          className="rounded-3xl w-92"
        />
      </div>
    </section>
  )
}