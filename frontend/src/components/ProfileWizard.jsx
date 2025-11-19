import React, { useState } from 'react'
import { getRoleRecommendations } from '../services/api'

export default function ProfileWizard({ onComplete }) {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    name: '',
    skills: [],
    interests: [],
    experience: '',
    education: 'none',
    personality: [],
    location: '',
    salaryExpectation: ''
  })

  const skillOptions = ['driving','navigation','customer service','lifting','inventory','communication','sales','cooking','hygiene']
  const interestOptions = ['people interaction','machines','cooking','logistics','retail']
  const personalityOptions = ['outgoing','independent','team-player','organized']

  function toggleArray(field, value) {
    setForm(prev => ({ ...prev, [field]: prev[field].includes(value) ? prev[field].filter(x => x!==value) : [...prev[field], value] }))
  }

  async function submit() {
    try {
      const res = await getRoleRecommendations(form)
      if (res.ok) onComplete(form, res.roles)
    } catch (err) { console.error(err) }
  }

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Create your profile (simple & conversational)</h2>
      {step === 0 && (
        <div>
          <label className="block mb-2">Name</label>
          <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="border p-2 w-full" />
          <div className="flex justify-between mt-4">
            <button className="text-sm text-gray-600" onClick={()=>setStep(1)}>Next →</button>
          </div>
        </div>
      )}

      {step === 1 && (
        <div>
          <label className="block mb-2">Skills (pick any)</label>
          <div className="flex flex-wrap gap-2">
            {skillOptions.map(s => (
              <button key={s} type="button" onClick={()=>toggleArray('skills',s)} className={`px-3 py-1 rounded border ${form.skills.includes(s)?'bg-blue-600 text-white':'bg-white'}`}>{s}</button>
            ))}
          </div>
          <div className="flex justify-between mt-4">
            <button className="text-sm text-gray-600" onClick={()=>setStep(0)}>← Back</button>
            <button className="text-sm text-gray-600" onClick={()=>setStep(2)}>Next →</button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <label className="block mb-2">Interests (optional)</label>
          <div className="flex flex-wrap gap-2">
            {interestOptions.map(s => (
              <button key={s} type="button" onClick={()=>toggleArray('interests',s)} className={`px-3 py-1 rounded border ${form.interests.includes(s)?'bg-blue-600 text-white':'bg-white'}`}>{s}</button>
            ))}
          </div>
          <div className="flex justify-between mt-4">
            <button className="text-sm text-gray-600" onClick={()=>setStep(1)}>← Back</button>
            <button className="text-sm text-gray-600" onClick={()=>setStep(3)}>Next →</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div>
          <label className="block mb-2">Education</label>
          <select value={form.education} onChange={e=>setForm({...form,education:e.target.value})} className="border p-2 w-full">
            <option value="none">None / Not specified</option>
            <option value="10th">10th</option>
            <option value="12th">12th</option>
            <option value="grad">Graduate</option>
          </select>
          <div className="flex justify-between mt-4">
            <button className="text-sm text-gray-600" onClick={()=>setStep(2)}>← Back</button>
            <button className="text-sm text-gray-600" onClick={()=>setStep(4)}>Next →</button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div>
          <label className="block mb-2">Personality (optional)</label>
          <div className="flex flex-wrap gap-2">
            {personalityOptions.map(s => (
              <button key={s} type="button" onClick={()=>toggleArray('personality',s)} className={`px-3 py-1 rounded border ${form.personality.includes(s)?'bg-blue-600 text-white':'bg-white'}`}>{s}</button>
            ))}
          </div>
          <div className="flex justify-between mt-4">
            <button className="text-sm text-gray-600" onClick={()=>setStep(3)}>← Back</button>
            <button className="text-sm text-gray-600" onClick={()=>setStep(5)}>Next →</button>
          </div>
        </div>
      )}

      {step === 5 && (
        <div>
          <label className="block mb-2">Location</label>
          <input value={form.location} onChange={e=>setForm({...form,location:e.target.value})} className="border p-2 w-full" />
          <label className="block mt-3 mb-2">Salary expectation (e.g. 10k-15k)</label>
          <input value={form.salaryExpectation} onChange={e=>setForm({...form,salaryExpectation:e.target.value})} className="border p-2 w-full" />

          <div className="flex justify-between mt-4">
            <button className="text-sm text-gray-600" onClick={()=>setStep(4)}>← Back</button>
            <button className="text-sm bg-blue-600 text-white px-4 py-2 rounded" onClick={submit}>Find roles →</button>
          </div>
        </div>
      )}
    </div>
  )
}
