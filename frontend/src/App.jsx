import React, { useState } from 'react'
import ProfileWizard from './components/ProfileWizard'
import RoleSuggestions from './components/RoleSuggestions'
import Roadmap from './components/Roadmap'
import JobCard from './components/JobCard'

export default function App() {
  const [profile, setProfile] = useState(null)
  const [roles, setRoles] = useState([])
  const [selectedRole, setSelectedRole] = useState(null)

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Seeker-Focused Job Discovery & Guidance</h1>

      {!profile && (
        <ProfileWizard onComplete={(p, r) => { setProfile(p); setRoles(r); }} />
      )}

      {profile && !selectedRole && (
        <RoleSuggestions roles={roles} onSelect={(role) => setSelectedRole(role)} profile={profile} />
      )}

      {selectedRole && (
        <div>
          <button className="mb-4 text-sm text-blue-600" onClick={() => setSelectedRole(null)}>← Back to roles</button>
          <h2 className="text-2xl font-semibold mb-2">{selectedRole.title}</h2>
          <Roadmap roleKey={selectedRole.key} />
          <h3 className="mt-6 text-xl font-semibold">Jobs</h3>
          <JobCard roleKey={selectedRole.key} profile={profile} />
        </div>
      )}
    </div>
  )
}
