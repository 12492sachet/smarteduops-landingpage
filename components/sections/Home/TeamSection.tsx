'use client'

import { useState, useEffect } from 'react'

type TeamMember = {
  id: number
  name: string
  role: string
  bio?: string
  image: string
  social?: {
    instagram?: string
    twitter?: string
    linkedin?: string
  }
}

export default function TeamSection() {
  const [team, setTeam] = useState<TeamMember[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/data/team.json')
      .then((res) => res.json())
      .then((data) => {
        setTeam(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <section id="team" className="team section">
        <h2>Meet Our Team</h2>
        <div className="container team__container">
          <p className="text-center text-muted py-5">Loading team...</p>
        </div>
      </section>
    )
  }

  return (
    <section id="team" className="team section">
      <h2>Meet Our Team</h2>
      <div className="container team__container">
        {team.map((member) => (
          <article key={member.id} className="team__member">
            <div className="team__member-image-wrapper">
              <div className="team__member-image">
                <img src={member.image} alt={member.name} />
              </div>
              {member.social && (
                <div className="team__member-socials">
                  {member.social.instagram && (
                    <a href={member.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                      <i className="bi bi-instagram"></i>
                    </a>
                  )}
                  {member.social.twitter && (
                    <a href={member.social.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                      <i className="bi bi-twitter-x"></i>
                    </a>
                  )}
                  {member.social.linkedin && (
                    <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                      <i className="bi bi-linkedin"></i>
                    </a>
                  )}
                </div>
              )}
            </div>
            <div className="team__member-info">
              <h4>{member.name}</h4>
              <p className="team__member-role">{member.role}</p>
              {member.bio && <p className="team__member-bio">{member.bio}</p>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
