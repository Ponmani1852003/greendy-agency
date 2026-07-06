import { useState } from 'react'
import { X } from 'lucide-react'

export default function CheckupModal({ open, onClose }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', website: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  if (!open) return null

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-2xl sm:rounded-3xl w-full max-w-2xl p-6 sm:p-8 md:p-10 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 sm:-top-4 sm:-right-4 md:top-4 md:right-4 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white shadow-lg flex items-center justify-center text-gray-700 hover:text-brand-green transition-colors"
        >
          <X size={20} />
        </button>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 pr-8 sm:pr-0">Get Your Free Website Checkup</h2>
        <p className="text-gray-500 text-sm sm:text-base mb-6 sm:mb-8">Discover main benefits and issues of your website and how to fix them.</p>

        {submitted ? (
          <div className="py-10 text-center">
            <p className="text-brand-green font-semibold text-lg mb-2">Thanks! We've got your details.</p>
            <p className="text-gray-500 text-sm">Our team will send your free website checkup shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Full Name*"
                className="w-full rounded-xl text-sm md:text-xl px-3 py-3 md:px-5 md:py-4  border border-gray-200 text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-green"
              />
              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="Email Address*"
                className="w-full  rounded-xl border border-gray-200 text-sm md:text-xl px-3 py-3 md:px-5 md:py-4  text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-green"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                className="w-full rounded-xl border border-gray-200 text-sm md:text-xl px-3 py-3 md:px-5 md:py-4  text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-green"
              />
              <input
                type="url"
                name="website"
                value={form.website}
                onChange={handleChange}
                placeholder="Website Url"
                className="w-full rounded-xl border border-gray-200 text-sm md:text-xl px-3 py-3 md:px-5 md:py-4  text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-green"
              />
            </div>

            <textarea
              name="message"
              rows={6}
              value={form.message}
              onChange={handleChange}
              placeholder="Message..."
              className="w-full rounded-xl border border-gray-900 text-sm md:text-xl px-3 py-3 md:px-5 md:py-4  text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-green resize-none"
            />

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center bg-brand-green text-white font-semibold text-sm md:text-xl px-3 py-3 md:px-5 md:py-4  rounded-xl hover:bg-brand-greenDark transition-colors"
            >
              Get My Free Checkup
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
