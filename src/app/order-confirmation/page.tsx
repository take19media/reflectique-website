'use client'

import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Suspense } from 'react'

function OrderConfirmationContent() {
  const searchParams = useSearchParams()
  const reference = searchParams.get('ref')

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#111111] py-12 px-4 flex items-center justify-center">
      <div className="max-w-2xl mx-auto text-center">
        <div className="text-6xl mb-6">✓</div>
        <h1 className="font-cormorant text-5xl mb-4">Order Confirmed</h1>
        <p className="font-inter text-lg text-gray-600 mb-6">
          Thank you for your purchase. Your order has been received and is being processed.
        </p>

        {reference && (
          <p className="font-inter text-sm text-gray-500 mb-8">
            Order Reference: <span className="font-semibold">{reference}</span>
          </p>
        )}

        <p className="font-inter text-gray-600 mb-8">
          You will receive an email confirmation at your provided email address with your order details
          and tracking information.
        </p>

        <div className="space-y-4">
          <Link
            href="/shop"
            className="inline-block px-8 py-3 border-2 border-[#111111] text-[#111111] font-inter font-medium hover:bg-[#111111] hover:text-[#FAFAF8] transition-all"
          >
            Continue Shopping
          </Link>
          <p className="font-inter">
            <Link href="/" className="text-[#B89C7A] hover:underline">
              Return to home
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={<div className="text-center py-12">Loading...</div>}>
      <OrderConfirmationContent />
    </Suspense>
  )
}
