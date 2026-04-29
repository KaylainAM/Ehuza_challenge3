import React, { useState } from 'react'

const CATEGORIES = [
  'Electronics',
  'Clothing',
  'Books',
  'Home & Garden',
  'Sports',
  'Toys',
  'Food',
  'Beauty',
]

export default function ProductForm({ initial = {}, onSave, onCancel, loading = false }) {
  const [form, setForm] = useState({
    title:    initial.title    ?? '',
    category: initial.category ?? '',
    price:    initial.price    ?? '',
  })
  const [errors, setErrors] = useState({})

  const set = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.title.trim())
      e.title = 'Product title is required.'
    if (!form.category)
      e.category = 'Please select a category.'
    const price = Number(form.price)
    if (!form.price || isNaN(price) || price <= 0)
      e.price = 'Price must be a positive number.'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }
    onSave({
      title:    form.title.trim(),
      category: form.category,
      price:    Math.round(Number(form.price)),
    })
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="space-y-5">

        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Product title <span className="text-red-500">*</span>
          </label>
          <input
            className={`input ${errors.title ? 'border-red-400 focus:ring-red-300' : ''}`}
            value={form.title}
            onChange={(e) => set('title', e.target.value)}
            placeholder="e.g. Wireless Headphones"
            autoFocus
          />
          {errors.title && (
            <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10A8 8 0 11 2 10a8 8 0 0116 0zM9 9a1 1 0 012 0v4a1 1 0 11-2 0V9zm1-3a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd"/>
              </svg>
              {errors.title}
            </p>
          )}
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Category <span className="text-red-500">*</span>
          </label>
          <select
            className={`input ${errors.category ? 'border-red-400 focus:ring-red-300' : ''}`}
            value={form.category}
            onChange={(e) => set('category', e.target.value)}
          >
            <option value="">Select a category…</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          {errors.category && (
            <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10A8 8 0 11 2 10a8 8 0 0116 0zM9 9a1 1 0 012 0v4a1 1 0 11-2 0V9zm1-3a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd"/>
              </svg>
              {errors.category}
            </p>
          )}
        </div>

        {/* Price */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Price (RWF) <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 font-medium select-none">
              RWF
            </span>
            <input
              type="number"
              min="1"
              step="1"
              className={`input pl-12 ${errors.price ? 'border-red-400 focus:ring-red-300' : ''}`}
              value={form.price}
              onChange={(e) => set('price', e.target.value)}
              placeholder="e.g. 45000"
            />
          </div>
          {errors.price && (
            <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10A8 8 0 11 2 10a8 8 0 0116 0zM9 9a1 1 0 012 0v4a1 1 0 11-2 0V9zm1-3a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd"/>
              </svg>
              {errors.price}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-1">
          <button type="button" className="btn-secondary" onClick={onCancel} disabled={loading}>
            Cancel
          </button>
          <button type="submit" className="btn-primary min-w-[110px]" disabled={loading}>
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="spinner w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" d="M12 2a10 10 0 0110 10" />
                </svg>
                Saving…
              </span>
            ) : initial.id ? 'Save changes' : 'Add product'}
          </button>
        </div>
      </div>
    </form>
  )
}
