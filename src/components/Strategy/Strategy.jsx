export default function Strategy() {
  return (
    <section className="py-20  bg-black dark:bg-brand-surface/40 ">
      <div className="section-container grid lg:grid-cols-2 gap-12 items-center">
        <img
          src="/sales.jpg"
          alt="Signing documents"
          className="rounded-3xl object-cover w-full max-h-[360px]"
        />
        <div>
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-6 leading-snug">
            Our Proven Strategy for Growing Your Sales
          </h2>
          <p className="text-brand-muted max-w-md">
            We are carrying your business based on the adapted marketing plan with the main market trends. Always
            relevant and competitive.
          </p>
        </div>
      </div>
    </section>
  )
}
