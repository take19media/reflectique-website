'use client'

import Link from 'next/link'

export default function CartPage() {
  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#111111] py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="font-cormorant text-5xl mb-8">Shopping Cart</h1>

        <div className="bg-white p-8 border border-[#111111] text-center">
          <p className="font-inter text-gray-600 mb-6">
            Cart functionality coming soon. For now, please proceed to checkout.
          </p>
          <Link
            href="/checkout"
            className="inline-block px-8 py-3 border-2 border-[#111111] text-[#111111] font-inter font-medium hover:bg-[#111111] hover:text-[#FAFAF8] transition-all"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  )
}
