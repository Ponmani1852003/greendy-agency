const brands = [
  { name: 'Bitbucket', logo: '/bitbucket.png' },
  { name: 'Watch', logo: '/apple-watch.png' },
  { name: 'facebook', logo: '/facebook.png' },
  { name: 'Atlassian', logo: '/atlassian.png' },
  { name: 'Audi', logo: '/audi.png' },
]

export default function Brands() {
  return (
    <section className="py-10">
      <div className="section-container flex flex-wrap items-center justify-between gap-8">
        {brands.map((brand) => (
          <img
            key={brand.name}
            src={brand.logo}
            alt={brand.name}
            className="h-6 md:h-7 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity"
          />
        ))}
      </div>
    </section>
  )
}