import React from 'react'

export default function RoleSuggestions({ roles, onSelect }) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-3">Recommended roles for you</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {roles.map(r => (
          <div key={r.key} className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold">{r.title}</h3>
            <p className="text-sm text-gray-600">{r.description}</p>
            <div className="mt-2 flex gap-2">
              {r.requiredSkills.map(s => <span key={s} className="text-xs border rounded px-2 py-1">{s}</span>)}
            </div>
            <div className="mt-3 flex justify-end">
              <button onClick={()=>onSelect(r)} className="px-3 py-1 bg-blue-600 text-white rounded">Select</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
