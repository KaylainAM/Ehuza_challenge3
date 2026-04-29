import React from 'react'

export default function StatCard({ label, value, icon, accent = false }) {
  return (
    <div className={`card px-5 py-4 flex items-center gap-4 ${accent ? 'border-green-200 bg-green-50' : ''}`}>
      {icon && (
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0
          ${accent ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'}`}>
          {icon}
        </div>
      )}
      <div>
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-0.5">{label}</p>
        <p className={`text-2xl font-semibold leading-none ${accent ? 'text-green-700' : 'text-gray-800'}`}>
          {value}
        </p>
      </div>
    </div>
  )
}
