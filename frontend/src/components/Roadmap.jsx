import React, { useEffect, useState } from 'react'
import { getRoadmap } from '../services/api'

export default function Roadmap({ roleKey }) {
  const [roadmap, setRoadmap] = useState(null)
  useEffect(()=>{
    getRoadmap(roleKey).then(res => { if (res.ok) setRoadmap(res.roadmap) })
  },[roleKey])

  if (!roadmap) return <div className="mt-4">Loading roadmap...</div>

  return (
    <div className="bg-white p-4 rounded shadow mt-3">
      <h4 className="font-semibold">Learning Roadmap</h4>
      <ol className="mt-2 list-decimal list-inside">
        {roadmap.steps.map((s,i) => <li key={i} className="py-1">{s}</li>)}
      </ol>
    </div>
  )
}
