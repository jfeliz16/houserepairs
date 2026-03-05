import React from 'react'
import ServiceList from './components/ServiceList'
import services from './data/services'

export default function App() {
  return (
    <div className="app">
      <header className="site-header">
        <h1>House Repairs</h1>
        <p>Reliable local services: roofing, bathrooms, electrical and more.</p>
      </header>
      <main>
        <ServiceList services={services} />
      </main>
      <footer className="site-footer">Call us for a quote — (555) 123-4567</footer>
    </div>
  )
}
