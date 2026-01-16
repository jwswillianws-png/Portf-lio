import { useEffect, useState } from 'react'
import { supabase } from '../../services/supabase'

export default function VWStoreSystem() {
  const [products, setProducts] = useState<any[]>([])

  useEffect(() => {
    supabase.from('products').select('*').then(({ data }) => {
      setProducts(data || [])
    })
  }, [])

  return (
    <div className="space-y-4">
      {products.map(p => (
        <div key={p.id} className="border p-4 rounded-xl">
          {p.name} - R$ {p.price}
        </div>
      ))}
    </div>
  )
}