export default function WhoWeAre() {
  return (
    <section className="py-20 bg-brand-bg">
      <div className="section-container grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative flex justify-center order-2 ">
          <img
            src="./Group 100.png"
            alt="Marketing expert"
            className=" w-92 md:w-85 rounded-3xl object-cover " 
          />
        </div>

        <div className="order-1">
          <span className="inline-block text-brand-green font-semibold text-sm mb-4">Who we are</span>
          <h2 className="text-xl md:text-4xl  text-brand-text mb-6 leading-snug ">
            Top #1 marketing agency in the world
          </h2>
          <p className="text-brand-muted mb-8 max-w-md">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris imperdiet felis egestas augue.Lorem
            ipsum dolor sit amet, consectetur adipiscing elit. Mauris imperdiet felis egestas augue.
          </p>
          <a
            href="#reviews"
            className="inline-flex text-black items-center rounded-md bg-white border border-brand-border  font-medium px-7 py-4  hover:border-brand-green  transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  )
}
