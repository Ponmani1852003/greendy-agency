import { ArrowUpRight } from 'lucide-react'

const stats = [
  { value: '+534%', label: 'People Reached' },
  { value: '+215%', label: 'Client Boost' },
  { value: '+801%', label: 'Company Expansion' },
  { value: '+379', label: 'Website Launch' },
]

export default function Stats() {
  return (
    <section className="section-container -mt-10 relative z-10 mt-10 -8 bg-black dark:bg-brand-surface/40">
      <div className="rounded-xl py-14 px-8 ">
        <h2 className="text-white text-center text-2xl md:text-3xl  mb-10">
          The proofs is in the numbers
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 md:grid-cols-4 gap-8 text-center ">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="flex text-white items-center justify-center gap-1 text-brand-text text-2xl md:text-4xl  mb-2">
                {s.value} <ArrowUpRight className="text-brand-green " size={30} />
              </div>
              <p className="text-brand-muted text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
