'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

interface Product {
  _id: string
  title: string
  slug: { current: string }
  price: number
  images: any[]
  materials: string
  inStock: boolean
}

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('/api/products')
        const data = await response.json()
        setProducts(data)
      } catch (error) {
        console.error('Failed to fetch products:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#111111] py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="font-cormorant text-5xl md:text-6xl text-center mb-12">
          Collection
        </h1>

        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <Link
                key={product._id}
                href={`/products/${product.slug.current}`}
                className="product-card group"
              >
                {product.images && product.images[0] && (
                  <div className="w-full aspect-square mb-4 overflow-hidden">
                    <img
                      src={`${product.images[0].asset.url}?w=400&h=400&fit=crop`}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                )}
                <h3 className="font-cormorant text-2xl mb-2">{product.title}</h3>
                <p className="text-sm text-gray-600 mb-3 capitalize">
                  {product.materials.replace('-', ' ')}
                </p>
                <p className="price">£{product.price.toFixed(2)}</p>
                {!product.inStock && (
                  <p className="text-sm text-red-500 mt-2">Out of Stock</p>
                )}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
