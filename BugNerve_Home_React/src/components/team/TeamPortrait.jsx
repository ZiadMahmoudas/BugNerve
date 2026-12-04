import { useState } from 'react'

export default function TeamPortrait({ member, priority = false }) {
  const [failedPhoto, setFailedPhoto] = useState(null)

  if (member.photo && failedPhoto !== member.photo) {
    return <img
      className="team-photo"
      src={member.photo}
      alt={`Portrait of ${member.name}`}
      style={{ objectPosition: member.position || '50% 35%' }}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      onError={() => setFailedPhoto(member.photo)}
    />
  }
  return <div className="team-pending-art" aria-hidden="true">
    <svg viewBox="0 0 200 200" fill="none" stroke="currentColor">
      <g opacity=".37"><circle cx="100" cy="91" r="75" strokeDasharray="2 5"/><circle cx="100" cy="91" r="59"/><path d="M100 5V177M15 91H185" strokeDasharray="3 6"/><path d="M25 37V18H44M156 18H175V37M25 145V164H44M156 164H175V145" strokeWidth="1.5"/></g>
      <g strokeWidth="1.7"><circle cx="100" cy="76" r="25"/><path d="M48 151v-9a52 40 0 0 1 104 0v9"/><path d="M89 110l11 13 11-13" opacity=".45"/></g>
    </svg>
  </div>
}
