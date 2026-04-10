'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

interface SiteSettings {
  tagline?: string
  introText?: string
}

interface Product {
  _id: string
  title: string
  slug: { current: string }
  price: number
  images: any[]
}

export default function HomePage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null)
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/sanity')
        const data = await response.json()
        setSettings(data.settings || {})
        setFeaturedProducts(data.featuredProducts || [])
      } catch (error) {
        console.error('Failed to fetch data:', error)
      }
    }

    fetchData()
  }, [])

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#111111]">
      {/* Hero Section */}
      <section className="h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAFAF8] to-white opacity-50" />
        <div className="relative z-10 text-center max-w-2xl mx-auto px-4">
          <h1 className="font-cormorant text-6xl md:text-7xl font-medium mb-6">
            Reflectique
          </h1>
          <p className="text-lg md:text-xl font-inter text-[#666] mb-8">
            {settings?.tagline || 'Sophisticated jewellery for the discerning individual'}
          </p>
          <Link
            href="/shop"
            className="inline-block px-8 py-3 border-2 border-[#111111] text-[#111111] font-inter font-medium hover:bg-[#111111] hover:text-[#FAFAF8] transition-all"
          >
            Explore Collection
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <h2 className="font-cormorant text-4xl md:text-5xl text-center mb-12">
          Featured Pieces
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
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
              <p className="price">£{product.price.toFixed(2)}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
