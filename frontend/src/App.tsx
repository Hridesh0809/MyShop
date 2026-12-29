import {useEffect, useState } from 'react'

type Product = {id: number, name: string, description: string, pricePaise:number, stock:number}

export default function App(){
  
  const [products, setProducts] = useState<Product[]>([])
  const [error, setError] = useState('')

  useEffect(() =>
  {
    fetch('api/products')
    .then(res => {
        if (!res.ok) throw new Error()
        return res.json()
      })
      .then(setProducts)
      .catch(() => setError('Could not load products'))
  }, [])

  if (error) return <p>{error}</p>

  return (
    <ul>
      {products.map(p => (
        <li key={p.id}>{p.name}: ₹{(p.pricePaise / 100).toFixed(2)} (stock {p.stock})</li>
      ))}
    </ul>
  )

}
