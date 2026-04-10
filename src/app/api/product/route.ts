import { client } from '@/sanity/lib/client'
import { NextResponse } from 'next/server'
import { NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get('slug')

  if (!slug) {
    return NextResponse.json(
      { error: 'Slug required' },
      { status: 400 }
    )
  }

  try {
    const query = `*[_type == "product" && slug.current == $slug][0] {
      _id,
      title,
      slug,
      price,
      description,
      materials,
      inStock,
      images[] {
        asset -> {
          url
        }
      }
    }`

    const product = await client.fetch(query, { slug })
    return NextResponse.json(product)
  } catch (error) {
    console.error('Product fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch product' },
      { status: 500 }
    )
  }
}
