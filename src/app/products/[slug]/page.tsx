'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'

interface Product {
  _id: string
  title: string
  slug: { current: string }
  price: number
  description: string
  images: any[]
  materials: string
  inStock: boolean
}

export default function ProductPage() {
  const params = useParams()
  const slug = params.slug as string
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`/api/product?slug=${slug}`)
        const data = await response.json()
        setProduct(data)
      } catch (error) {
        console.error('Failed to fetch product:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [slug])

  if (loading) return <p className="text-center py-12">Loading...</p>
  if (!product) return <p className="text-center py-12">Product not found</p>

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#111111] py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <Link href="/shop" className="text-sm font-inter hover:text-[#B89C7A] mb-8 inline-block">
          ← Back to Shop
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Images */}
          <div>
            {product.images && product.images[0] && (
              <img
                src={`${product.images[0].asset.url}?w=600&h=600&fit=crop`}
                alt={product.title}
                className="w-full aspect-square object-cover mb-4"
              />
            )}
            {product.images && product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((image, idx) => (
                  <img
                    key={idx}
                    src={`${image.asset.url}?w=150&h=150&fit=crop`}
                    alt={`${product.title} ${idx + 1}`}
                    className="aspect-square object-cover border border-[#111111]"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col justify-start">
            <h1 className="font-cormorant text-5xl mb-4">{product.title}</h1>
            <p className="price text-2xl mb-6">£{product.price.toFixed(2)}</p>

            <div className="mb-8">
              <p className="text-sm text-gray-600 mb-2">MATERIALS</p>
              <p className="font-inter capitalize">{product.materials.replace('-', ' ')}</p>
            </div>

            {product.description && (
              <div className="mb-8">
                <p className="text-sm text-gray-600 mb-2">DESCRIPTION</p>
                <p className="font-inter text-gray-700 leading-relaxed">
                  {product.description}
                </p>
              </div>
            )}

            <button
              disabled={!product.inStock}
              className={`py-3 px-6 border-2 border-[#111111] font-inter font-medium transition-all ${
                product.inStock
                  ? 'hover:bg-[#111111] hover:text-[#FAFAF8] cursor-pointer'
                  : 'opacity-50 cursor-not-allowed'
              }`}
            >
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
