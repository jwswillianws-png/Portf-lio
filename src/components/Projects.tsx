import { useState } from 'react'
import VWStoreSystem from './projects/VWStoreSystem'

export default function Projects() {
  const [open, setOpen] = useState(false)

  return (
    <section id="projects" className="py-24 px-6 text-center">
      <h2 className="text-3xl font-bold mb-8">Projetos</h2>
      <button onClick={() => setOpen(true)}
        className="border p-6 rounded-xl">
        Plataforma de Vendas (Demo)
      </button>

      {open && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center">
          <div className="bg-[#0b1220] p-8 rounded-xl max-w-3xl w-full">
            <button onClick={() => setOpen(false)}>✕</button>
            <VWStoreSystem />
          </div>
        </div>
      )}
    </section>
  )
}