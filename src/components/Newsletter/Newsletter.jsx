import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
    setEmail('')
  }

  return (
    <section className="py-20 bg-brand-surface/40 ">
      <div className="section-container text-center max-w-lg mx-auto">
        <h2 className="text-3xl font-bold text-brand-text mb-3">Stay update</h2>
        <p className="text-brand-muted mb-8">Subscribe to our newsletter to receive us best daily, week and month offer.</p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 bg-white p-10">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email address"
            className="flex-1 rounded-full px-6 py-4 bg-white border  text-brand-text placeholder:text-brand-muted focus:outline-none focus:ring-2 focus:ring-brand-green"
          />
          <button
            type="submit"
            className="bg-brand-green text-white px-8 py-4 rounded-md hover:bg-brand-greenDark transition-colors"
          >
            Subscribe
          </button>
        </form>
        {submitted && <p className="text-brand-green text-sm mt-4">Thanks for subscribing!</p>}
      </div>
    </section>
  )
}
