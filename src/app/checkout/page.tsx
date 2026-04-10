'use client'

import Link from 'next/link'
import { FormEvent, useState } from 'react'

export default function CheckoutPage() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const formData = new FormData(e.currentTarget)
      const response = await fetch('/api/checkout', {
        method: 'POST',
        body: JSON.stringify(Object.fromEntries(formData)),
      })

      const data = await response.json()

      if (data.redirectUrl) {
        window.location.href = data.redirectUrl
      }
    } catch (err) {
      setError('Failed to process checkout')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#111111] py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="font-cormorant text-5xl mb-8">Checkout</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Customer Details */}
          <div className="bg-white p-6 border border-[#111111]">
            <h2 className="font-cormorant text-2xl mb-4">Your Details</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-inter mb-2">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full p-2 border border-[#111111] font-inter focus:outline-none focus:border-[#B89C7A]"
                />
              </div>

              <div>
                <label className="block text-sm font-inter mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full p-2 border border-[#111111] font-inter focus:outline-none focus:border-[#B89C7A]"
                />
              </div>

              <div>
                <label className="block text-sm font-inter mb-2">Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  className="w-full p-2 border border-[#111111] font-inter focus:outline-none focus:border-[#B89C7A]"
                />
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="bg-white p-6 border border-[#111111]">
            <h2 className="font-cormorant text-2xl mb-4">Shipping Address</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-inter mb-2">Address Line 1 *</label>
                <input
                  type="text"
                  name="address1"
                  required
                  className="w-full p-2 border border-[#111111] font-inter focus:outline-none focus:border-[#B89C7A]"
                />
              </div>

              <div>
                <label className="block text-sm font-inter mb-2">Address Line 2</label>
                <input
                  type="text"
                  name="address2"
                  className="w-full p-2 border border-[#111111] font-inter focus:outline-none focus:border-[#B89C7A]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-inter mb-2">City *</label>
                  <input
                    type="text"
                    name="city"
                    required
                    className="w-full p-2 border border-[#111111] font-inter focus:outline-none focus:border-[#B89C7A]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-inter mb-2">Postal Code *</label>
                  <input
                    type="text"
                    name="postalCode"
                    required
                    className="w-full p-2 border border-[#111111] font-inter focus:outline-none focus:border-[#B89C7A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-inter mb-2">Country *</label>
                <input
                  type="text"
                  name="country"
                  required
                  className="w-full p-2 border border-[#111111] font-inter focus:outline-none focus:border-[#B89C7A]"
                />
              </div>
            </div>
          </div>

          {error && (
            <p className="text-red-500 font-inter">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 border-2 border-[#111111] text-[#111111] font-inter font-medium hover:bg-[#111111] hover:text-[#FAFAF8] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Processing...' : 'Proceed to Payment'}
          </button>

          <Link
            href="/cart"
            className="block text-center text-sm font-inter hover:text-[#B89C7A]"
          >
            Return to Cart
          </Link>
        </form>
      </div>
    </div>
  )
}
