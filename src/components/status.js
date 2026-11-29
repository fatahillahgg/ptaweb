import { CircleCheck, Clock } from 'lucide-react'

export const tabId = (status) => `tab-${status}`

export const STATUS = {
  verified: { label: 'Terverifikasi', Icon: CircleCheck },
  unverified: { label: 'Belum terverifikasi', Icon: Clock },
}
