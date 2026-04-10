import { client } from '@/sanity/lib/client'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const settingsQuery = `*[_type == "siteSettings"][0]`
    const featuredQuery = `*[_type == "product" && featured == true] | order(title asc)`

    const [settings, featuredProducts] = await Promise.all([
      client.fetch(settingsQuery),
      client.fetch(featuredQuery),
    ])

    return NextResponse.json({
      settings,
      featuredProducts,
    })
  } catch (error) {
    console.error('Sanity fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch data' },
      { status: 500 }
    )
  }
}
