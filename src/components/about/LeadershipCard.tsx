import type { Leader } from '../../data/about'

export default function LeadershipCard({ name, role, bio, photo }: Leader) {
  return (
    <article className="about-leader">
      {photo ? (
        <img className="about-portrait" src={photo} alt={name} loading="lazy" />
      ) : (
        <div className="about-portrait" aria-hidden="true">
          <span>{name.split(' ').map(part => part[0]).join('')}</span>
        </div>
      )}
      <h3>{name}</h3>
      <p className="about-role">{role}</p>
      {bio && <p>{bio}</p>}
    </article>
  )
}
