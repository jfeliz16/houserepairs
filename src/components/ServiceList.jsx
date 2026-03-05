import React from 'react'

export default function ServiceList({ services }) {
  return (
    <section className="services">
      {services.map((s) => (
        <article className="service-card" key={s.id}>
          <h2>{s.title}</h2>
          <p className="desc">{s.description}</p>
          <p className="price">{s.price}</p>
        </article>
      ))}
    </section>
  )
}
