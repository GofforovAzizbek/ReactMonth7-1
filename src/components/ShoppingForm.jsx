import { useState } from 'react'
import { Button, HelperText, TextInput } from 'flowbite-react'

const initialForm = { name: '', quantity: '' }

function ShoppingForm({ onSubmit }) {
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))

    if (name === 'name' && value.trim()) {
      setError('')
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!form.name.trim()) {
      setError("Mahsulot nomini kiriting.")
      return
    }

    onSubmit(form)
    setForm(initialForm)
    setError('')
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-[0_25px_80px_-50px_rgba(15,23,42,0.2)]">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">
        Yangi mahsulot
      </p>

      <div className="grid gap-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.75fr)_auto] md:items-start">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700">
            Nima olish kerak?
          </label>
          <TextInput
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Masalan: Olma, non, guruch"
            color={error ? 'failure' : 'gray'}
            className="shopping-input"
          />
          {error ? <HelperText color="failure">{error}</HelperText> : null}
        </div>

        <div>
          <label htmlFor="quantity" className="mb-2 block text-sm font-medium text-slate-700">
            Miqdor
          </label>
          <TextInput
            id="quantity"
            name="quantity"
            value={form.quantity}
            onChange={handleChange}
            placeholder="Masalan: 2 kg"
            className="shopping-input"
          />
        </div>

        <Button type="submit" className="h-[46px] self-end rounded-xl bg-emerald-600 px-6 text-sm font-semibold text-white transition hover:bg-emerald-500 focus:ring-emerald-300">
          Qo'shish
        </Button>
      </div>
    </form>
  )
}

export default ShoppingForm
