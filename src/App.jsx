import React, { useState, useCallback, useMemo } from 'react'
import ProductTable from './components/ProductTable'
import ProductForm  from './components/ProductForm'
import Modal        from './components/Modal'
import StatCard     from './components/StatCard'
import ToastContainer from './components/Toast'
import { useToasts } from './hooks/useToasts'
import { formatRWF, EXPENSIVE_THRESHOLD } from './utils/formatCurrency'

const CATEGORIES = [
  'All',
  'Electronics',
  'Clothing',
  'Books',
  'Home & Garden',
  'Sports',
  'Toys',
  'Food',
  'Beauty',
]

const SEED_PRODUCTS = [
  { id: 1,  title: 'Wireless Headphones',  category: 'Electronics',  price: 280000  },
  { id: 2,  title: 'Road Bike',            category: 'Sports',        price: 1450000 },
  { id: 3,  title: 'Coffee Maker',         category: 'Food',          price: 95000   },
  { id: 4,  title: 'Running Shoes',        category: 'Sports',        price: 120000  },
  { id: 5,  title: 'Laptop Stand',         category: 'Electronics',   price: 45000   },
  { id: 6,  title: 'Yoga Mat',             category: 'Sports',        price: 35000   },
  { id: 7,  title: 'Blender',              category: 'Food',          price: 75000   },
  { id: 8,  title: 'Mechanical Keyboard',  category: 'Electronics',   price: 185000  },
  { id: 9,  title: 'Water Bottle',         category: 'Sports',        price: 18000   },
  { id: 10, title: 'Air Fryer',            category: 'Food',          price: 130000  },
  { id: 11, title: 'Novel: The Alchemist', category: 'Books',         price: 12000   },
  { id: 12, title: 'Face Moisturiser',     category: 'Beauty',        price: 28000   },
]

// ── Icons ──────────────────────────────────────────────────────────────
const IconBox = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"/>
  </svg>
)
const IconCash = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
  </svg>
)
const IconStar = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/>
  </svg>
)
const IconFilter = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/>
  </svg>
)

let nextId = SEED_PRODUCTS.length + 1

export default function App() {
  const [products, setProducts] = useState(SEED_PRODUCTS)
  const [modal,    setModal]    = useState(null)   // null | 'add' | { type:'edit', product }
  const [saving,   setSaving]   = useState(false)
  const [search,   setSearch]   = useState('')
  const [category, setCategory] = useState('All')

  const { toasts, toast, remove } = useToasts()

  // ── Derived state ────────────────────────────────────────────────────
  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchSearch   = p.title.toLowerCase().includes(search.toLowerCase())
      const matchCategory = category === 'All' || p.category === category
      return matchSearch && matchCategory
    })
  }, [products, search, category])

  const avgPrice = useMemo(() => {
    if (!products.length) return 0
    return products.reduce((s, p) => s + p.price, 0) / products.length
  }, [products])

  const premiumCount = useMemo(
    () => products.filter((p) => p.price > EXPENSIVE_THRESHOLD).length,
    [products],
  )

  // ── CRUD (local state — no backend needed) ───────────────────────────
  const handleAdd = useCallback((form) => {
    setSaving(true)
    // Simulate a brief async save so the loading state is visible
    setTimeout(() => {
      const created = { ...form, id: nextId++, price: Number(form.price) }
      setProducts((prev) => [...prev, created])
      setModal(null)
      toast(`"${created.title}" added successfully`, 'success')
      setSaving(false)
    }, 300)
  }, [toast])

  const handleEdit = useCallback((form) => {
    const id = modal.product.id
    setSaving(true)
    setTimeout(() => {
      const updated = { ...form, id, price: Number(form.price) }
      setProducts((prev) => prev.map((p) => (p.id === id ? updated : p)))
      setModal(null)
      toast(`"${updated.title}" updated`, 'info')
      setSaving(false)
    }, 300)
  }, [modal, toast])

  const handleDelete = useCallback((product) => {
    setProducts((prev) => prev.filter((p) => p.id !== product.id))
    toast(`"${product.title}" deleted`, 'error')
  }, [toast])

  // ── Render ───────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-green-50">
      {/* Header */}
      <header className="bg-white border-b border-green-100 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
              </svg>
            </div>
            <div>
              <h1 className="text-base font-bold text-gray-900 leading-none">Product Catalog</h1>
              <p className="text-xs text-gray-400 leading-none mt-0.5">Prices in RWF</p>
            </div>
          </div>
          <button className="btn-primary" onClick={() => setModal('add')}>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"/>
            </svg>
            Add product
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <StatCard label="Total products"   value={products.length}     icon={<IconBox />} />
          <StatCard label="Average price"    value={formatRWF(avgPrice)} icon={<IconCash />} accent />
          <StatCard label="Premium products" value={premiumCount}        icon={<IconStar />} />
          <StatCard label="Filtered results" value={filtered.length}     icon={<IconFilter />} />
        </div>

        {/* Search & Filter toolbar */}
        <div className="card p-4">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z"/>
              </svg>
              <input
                className="input pl-9"
                placeholder="Search products by title…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
                  </svg>
                </button>
              )}
            </div>

            {/* Category filter */}
            <div className="relative sm:w-52">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/>
              </svg>
              <select
                className="input pl-9 appearance-none"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            {/* Reset */}
            {(search || category !== 'All') && (
              <button
                className="btn-secondary whitespace-nowrap"
                onClick={() => { setSearch(''); setCategory('All') }}
              >
                Clear filters
              </button>
            )}
          </div>

          {/* Active filter chips */}
          {(search || category !== 'All') && (
            <div className="flex items-center gap-2 mt-3 flex-wrap">
              <span className="text-xs text-gray-400">Active:</span>
              {search && (
                <span className="badge bg-green-100 text-green-700 gap-1">
                  "{search}"
                  <button onClick={() => setSearch('')} className="ml-0.5 hover:text-green-900">×</button>
                </span>
              )}
              {category !== 'All' && (
                <span className="badge bg-green-100 text-green-700 gap-1">
                  {category}
                  <button onClick={() => setCategory('All')} className="ml-0.5 hover:text-green-900">×</button>
                </span>
              )}
            </div>
          )}
        </div>

        {/* Table */}
        <ProductTable
          products={filtered}
          onEdit={(p) => setModal({ type: 'edit', product: p })}
          onDelete={handleDelete}
          loading={false}
        />

        {/* Legend */}
        <p className="text-xs text-gray-400 flex items-center gap-1.5">
          <span className="inline-block w-3 h-3 rounded bg-amber-100 border border-amber-200" />
          Highlighted rows are premium products (above RWF {EXPENSIVE_THRESHOLD.toLocaleString()})
        </p>
      </main>

      {/* Add modal */}
      {modal === 'add' && (
        <Modal title="Add new product" onClose={() => !saving && setModal(null)}>
          <ProductForm onSave={handleAdd} onCancel={() => setModal(null)} loading={saving} />
        </Modal>
      )}

      {/* Edit modal */}
      {modal?.type === 'edit' && (
        <Modal title="Edit product" onClose={() => !saving && setModal(null)}>
          <ProductForm
            initial={modal.product}
            onSave={handleEdit}
            onCancel={() => setModal(null)}
            loading={saving}
          />
        </Modal>
      )}

      {/* Toasts */}
      <ToastContainer toasts={toasts} onRemove={remove} />
    </div>
  )
}
