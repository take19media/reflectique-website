import { client } from '@/sanity/lib/client'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const query = `*[_type == "product" && inStock == true] | order(title asc) {
      _id,
      title,
      slug,
      price,
      materials,
      inStock,
      images[0..0] {
        asset -> {
          url
        }
      }
    }`

    const products = await client.fetch(query)
    return NextResponse.json(products)
  } catch (error) {
    console.error('Products fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    )
  }
}
