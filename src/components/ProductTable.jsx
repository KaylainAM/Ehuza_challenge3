import React, { useState } from 'react'
import { formatRWF, EXPENSIVE_THRESHOLD } from '../utils/formatCurrency'

const PAGE_SIZE = 8

function SortIcon({ field, sort }) {
  if (sort.field !== field)
    return (
      <svg className="w-3.5 h-3.5 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4" />
      </svg>
    )
  return sort.dir === 'asc' ? (
    <svg className="w-3.5 h-3.5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
    </svg>
  ) : (
    <svg className="w-3.5 h-3.5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  )
}

function Th({ label, field, sort, onSort, className = '' }) {
  const active = sort.field === field
  return (
    <th
      scope="col"
      className={`px-4 py-3 text-left text-xs font-semibold tracking-wider cursor-pointer select-none
        transition-colors group ${active ? 'text-green-700' : 'text-gray-500 hover:text-gray-700'} ${className}`}
      onClick={() => onSort(field)}
    >
      <span className="flex items-center gap-1.5">
        {label}
        <SortIcon field={field} sort={sort} />
      </span>
    </th>
  )
}

function CategoryBadge({ category }) {
  const colors = {
    Electronics:    'bg-blue-100 text-blue-700',
    Clothing:       'bg-purple-100 text-purple-700',
    Books:          'bg-amber-100 text-amber-700',
    'Home & Garden':'bg-green-100 text-green-700',
    Sports:         'bg-orange-100 text-orange-700',
    Toys:           'bg-pink-100 text-pink-700',
    Food:           'bg-lime-100 text-lime-700',
    Beauty:         'bg-rose-100 text-rose-700',
  }
  return (
    <span className={`badge ${colors[category] || 'bg-gray-100 text-gray-600'}`}>
      {category}
    </span>
  )
}

export default function ProductTable({ products, onEdit, onDelete, loading }) {
  const [sort, setSort] = useState({ field: 'id', dir: 'asc' })
  const [page, setPage] = useState(1)
  const [confirmDelete, setConfirmDelete] = useState(null)

  const handleSort = (field) => {
    setSort((s) => ({ field, dir: s.field === field && s.dir === 'asc' ? 'desc' : 'asc' }))
    setPage(1)
  }

  const sorted = [...products].sort((a, b) => {
    let diff = 0
    if      (sort.field === 'price') diff = a.price - b.price
    else if (sort.field === 'title') diff = a.title.localeCompare(b.title)
    else                             diff = a.id - b.id
    return sort.dir === 'asc' ? diff : -diff
  })

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE))
  const safePage   = Math.min(page, totalPages)
  const pageItems  = sorted.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (n) => n === 1 || n === totalPages || Math.abs(n - safePage) <= 1,
  )

  const handleDeleteConfirm = () => {
    onDelete(confirmDelete)
    setConfirmDelete(null)
  }

  return (
    <div>
      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <Th label="ID"    field="id"    sort={sort} onSort={handleSort} className="w-16" />
                <Th label="Title" field="title" sort={sort} onSort={handleSort} />
                <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-500 tracking-wider w-36">
                  Category
                </th>
                <Th label="Price" field="price" sort={sort} onSort={handleSort} className="w-44" />
                <th scope="col" className="px-4 py-3 text-right text-xs font-semibold text-gray-500 tracking-wider w-36">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-16 text-center">
                    <div className="flex flex-col items-center gap-3 text-gray-400">
                      <svg className="spinner w-8 h-8 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" d="M12 2a10 10 0 0110 10" />
                      </svg>
                      <span className="text-sm">Loading products…</span>
                    </div>
                  </td>
                </tr>
              ) : pageItems.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-16 text-center text-gray-400">
                    <div className="flex flex-col items-center gap-2">
                      <svg className="w-10 h-10 text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                          d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"/>
                      </svg>
                      <p className="text-sm font-medium">No products found</p>
                      <p className="text-xs">Try adjusting your search or filters</p>
                    </div>
                  </td>
                </tr>
              ) : (
                pageItems.map((product) => {
                  const isPremium = product.price > EXPENSIVE_THRESHOLD
                  return (
                    <tr
                      key={product.id}
                      className={`transition-colors ${
                        isPremium
                          ? 'bg-amber-50 hover:bg-amber-100/70'
                          : 'hover:bg-green-50/60'
                      }`}
                    >
                      <td className="px-4 py-3 text-gray-400 text-xs font-mono">{product.id}</td>
                      <td className="px-4 py-3 font-medium text-gray-800">
                        <div className="flex items-center gap-2">
                          <span className="truncate max-w-xs">{product.title}</span>
                          {isPremium && (
                            <span className="badge bg-amber-100 text-amber-700 flex-shrink-0">
                              Premium
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <CategoryBadge category={product.category} />
                      </td>
                      <td className="px-4 py-3 font-semibold text-gray-700 tabular-nums">
                        {formatRWF(product.price)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            className="btn-ghost text-xs px-2.5 py-1.5"
                            onClick={() => onEdit(product)}
                          >
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round"
                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                            </svg>
                            Edit
                          </button>
                          <button
                            className="btn-danger text-xs px-2.5 py-1.5"
                            onClick={() => setConfirmDelete(product)}
                          >
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round"
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                            </svg>
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {!loading && sorted.length > PAGE_SIZE && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100 bg-gray-50/50">
            <p className="text-xs text-gray-500">
              Showing{' '}
              <span className="font-medium text-gray-700">
                {(safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, sorted.length)}
              </span>{' '}
              of <span className="font-medium text-gray-700">{sorted.length}</span> products
            </p>
            <div className="flex items-center gap-1">
              <button
                className="btn-secondary text-xs px-2.5 py-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={safePage === 1}
              >
                ‹ Prev
              </button>
              {pages.reduce((acc, n, i, arr) => {
                if (i > 0 && n - arr[i - 1] > 1)
                  acc.push(
                    <span key={`ellipsis-${n}`} className="px-1 text-gray-400 text-xs">…</span>,
                  )
                acc.push(
                  <button
                    key={n}
                    onClick={() => setPage(n)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      safePage === n
                        ? 'bg-green-600 text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {n}
                  </button>,
                )
                return acc
              }, [])}
              <button
                className="btn-secondary text-xs px-2.5 py-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={safePage === totalPages}
              >
                Next ›
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Delete confirmation dialog */}
      {confirmDelete && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && setConfirmDelete(null)}
        >
          <div className="card w-full max-w-sm p-6 shadow-2xl" style={{ animation: 'fadeInScale 0.18s ease' }}>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-gray-900 mb-1">Delete product?</h3>
                <p className="text-sm text-gray-500">
                  <span className="font-medium text-gray-700">"{confirmDelete.title}"</span> will be
                  permanently removed. This action cannot be undone.
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-5">
              <button className="btn-secondary" onClick={() => setConfirmDelete(null)}>Cancel</button>
              <button
                className="btn bg-red-600 text-white hover:bg-red-700 focus:ring-red-400"
                onClick={handleDeleteConfirm}
              >
                Delete
              </button>
            </div>
          </div>
          <style>{`
            @keyframes fadeInScale {
              from { opacity: 0; transform: scale(0.96) translateY(4px); }
              to   { opacity: 1; transform: scale(1)    translateY(0);   }
            }
          `}</style>
        </div>
      )}
    </div>
  )
}
