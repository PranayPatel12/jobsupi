import React, { useEffect, useState } from 'react'
import { getJobs } from '../services/api'

export default function JobCard({ roleKey, profile }) {
  const [jobs, setJobs] = useState([])
  useEffect(()=>{
    const filters = { location: profile.location, salary: profile.salaryExpectation }
    getJobs(roleKey, filters).then(res => { if (res.ok) setJobs(res.jobs) })
  },[roleKey])

  return (
    <div className="mt-3 grid grid-cols-1 gap-3">
      {jobs.map((j, idx) => (
        <div key={idx} className="bg-white p-3 rounded shadow">
          <div className="flex justify-between">
            <div>
              <h5 className="font-semibold">{j.title} <span className="text-sm text-gray-500">@ {j.company}</span></h5>
              <p className="text-sm text-gray-600">{j.location} • {j.salary}</p>
            </div>
            <div className="text-right">
              <button className="px-3 py-1 border rounded text-sm">Apply</button>
            </div>
          </div>
          <p className="mt-2 text-sm text-gray-700">{j.description}</p>
        </div>
      ))}
    </div>
  )
}
