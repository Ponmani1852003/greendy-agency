import { TrendingUp } from 'lucide-react'

export default function Hero() {
  return (
    <section className="pt-14 pb-20 bg-brand-bg">
      <div className="section-container grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block text-brand-green font-semibold text-sm mb-4">Award winning company</span>
          <h1 className="text-xl md:text-5xl  leading-tight text-brand-text mb-6">
            Digital marketing agency and design. We grow your business online
          </h1>
          <p className="text-brand-muted mb-8 max-w-md">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris imperdiet felis egestas aug
          </p>
          <a
            href="#what-we-do"
            className="inline-flex  items-center bg-brand-green text-white  px-7 py-4  hover:bg-brand-greenDark transition-colors"
          >
            Start a project
          </a>
        </div>

        <div className="relative flex justify-center">
          <div className="absolute right-4 top-6 w-64 h-80 bg-brand-green/20 rounded-3xl -z-10 hidden md:block border border-brand-green/30" />
          <img
            src="/Group 96.png"
            // alt="Marketing professional"
            className="relative z-10 w-92 md:w-85 rounded-3xl object-cover"
          />

       
        </div>
      </div>
    </section>
  )
}
