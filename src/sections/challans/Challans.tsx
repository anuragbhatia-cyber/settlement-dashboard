import { useState } from 'react'
import data from '@/../product/sections/challans/data.json'
import type { Challan, ChallansProps, Coupon, PaymentResult } from '@/../product/sections/challans/types'
import { Challans } from './components/Challans'
import { usePreviewLoading } from '@/lib/usePreviewLoading'

export default function ChallansPreview() {
  const isLoading = usePreviewLoading()
  const [challans, setChallans] = useState<Challan[]>(data.challans as Challan[])
  const [freeUsed, setFreeUsed] = useState(data.freeChallanUsage.used)
  const [paymentResult, setPaymentResult] = useState<PaymentResult | null>(null)
  const [isRefreshing, setIsRefreshing] = useState(false)

  return (
    <Challans
      isLoading={isLoading}
      vehicle={data.vehicle}
      challans={challans}
      lastSyncedAt={data.lastSyncedAt}
      today="2026-12-08"
      convenienceFee={data.convenienceFee}
      freeChallanUsage={{ ...(data.freeChallanUsage as ChallansProps['freeChallanUsage']), used: freeUsed }}
      isRefreshing={isRefreshing}
      paymentResult={paymentResult}
      coupons={data.coupons as Coupon[]}
      initialCouponCode="ROADSAFETY"
      onChangeCoupon={(code) => console.log('Coupon:', code ?? 'removed')}
      onRefresh={() => {
        console.log('Refresh challans')
        setIsRefreshing(true)
        setTimeout(() => setIsRefreshing(false), 1500)
      }}
      onPay={(ids, couponCode) => {
        console.log('Pay challans:', ids, couponCode)
        // Simulate the backend: move to Submitted, use up fee-waiver challans, create a ticket
        const paid = challans.filter((c) => ids.includes(c.id))
        const freeLeft = Math.max(data.freeChallanUsage.limit - freeUsed, 0)
        const waivedCount = Math.min(paid.length, freeLeft)
        const coupon = (data.coupons as Coupon[]).find((c) => c.code === couponCode)
        const couponOff = coupon ? coupon.parts.reduce((s, p) => s + p.amount, 0) : 0
        const amount = Math.max(
          paid.reduce((s, c) => s + c.amount, 0) + (paid.length - waivedCount) * data.convenienceFee - couponOff,
          0,
        )
        setChallans((prev) => prev.map((c) => (ids.includes(c.id) ? { ...c, state: 'submitted' } : c)))
        setFreeUsed((u) => u + waivedCount)
        setPaymentResult({
          ...data.paymentResult,
          challanIds: ids,
          amountPaid: amount,
          feeWaived: waivedCount * data.convenienceFee,
        })
      }}
      onViewChallan={(id) => console.log('View challan:', id)}
      onViewTickets={() => console.log('Open My tickets')}
      onDismissPaymentResult={() => setPaymentResult(null)}
    />
  )
}
