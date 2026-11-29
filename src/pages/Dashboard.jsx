import { CircleCheck, Clock, List, Percent } from 'lucide-react'
import { useEffect, useState } from 'react'
import BarChart from '../components/BarChart.jsx'
import Notice from '../components/Notice.jsx'
import PageHeader from '../components/PageHeader.jsx'
import StatCard from '../components/StatCard.jsx'
import { fetchDashboard } from '../data/mock.js'
import { formatLongDate, formatShortDay } from '../format.js'
import useDocumentTitle from '../useDocumentTitle.js'
import './Dashboard.css'

const DAILY_LEGEND = [
  { variant: 'solid', label: 'Terverifikasi' },
  { variant: 'tinted', label: 'Belum terverifikasi' },
]

function toHourlyBars(hourly) {
  return hourly.map(({ hour, count }) => {
    const label = String(hour).padStart(2, '0')
    return {
      key: label,
      label,
      description: `Pukul ${label}.00 WIB: ${count} pelanggar`,
      segments: [{ key: 'count', value: count, variant: 'solid' }],
    }
  })
}

function toDailyBars(daily) {
  return daily.map(({ date, verified, unverified }) => ({
    key: date,
    label: formatShortDay(date),
    description: `${formatLongDate(date)}: ${verified + unverified} pelanggar, ${verified} terverifikasi, ${unverified} belum terverifikasi`,
    segments: [
      { key: 'unverified', value: unverified, variant: 'tinted' },
      { key: 'verified', value: verified, variant: 'solid' },
    ],
  }))
}

export default function Dashboard() {
  useDocumentTitle('Dashboard')
  const [data, setData] = useState(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let active = true
    fetchDashboard().then(
      (result) => active && setData(result),
      () => active && setFailed(true),
    )
    return () => {
      active = false
    }
  }, [])

  if (!data) {
    return (
      <>
        <PageHeader title="Dashboard" />
        {failed ? (
          <Notice variant="error">Gagal memuat data. Muat ulang halaman ini.</Notice>
        ) : (
          <p className="text-muted" role="status">
            Memuat data…
          </p>
        )}
      </>
    )
  }

  const { verified, unverified } = data.today
  const total = verified + unverified
  const rate = total === 0 ? 0 : Math.round((verified / total) * 100)

  return (
    <>
      <PageHeader
        title="Dashboard"
        description={`Analisis pelanggar ETLE, ${formatLongDate(data.date)}`}
      />

      <div className="dashboard__row">
        <StatCard label="Pelanggar hari ini" value={total} tone="primary" Icon={List} />
        <StatCard label="Terverifikasi" value={verified} tone="success" Icon={CircleCheck} />
        <StatCard label="Belum terverifikasi" value={unverified} tone="warning" Icon={Clock} />
        <StatCard label="Tingkat verifikasi" value={`${rate}%`} tone="primary" Icon={Percent}>
          {/* Angka persen sudah tertulis di atas, jadi bar ini hanya hiasan. */}
          <div className="dashboard__meter" aria-hidden="true">
            <div style={{ width: `${rate}%` }} />
          </div>
        </StatCard>
      </div>

      <div className="dashboard__row">
        <BarChart
          title="Pelanggar per jam, hari ini"
          description="Jumlah pelanggar terdeteksi tiap jam (WIB)"
          bars={toHourlyBars(data.hourly)}
        />
        <BarChart
          title="Tujuh hari terakhir"
          description="Pelanggar per hari menurut status verifikasi"
          legend={DAILY_LEGEND}
          bars={toDailyBars(data.daily)}
        />
      </div>
    </>
  )
}
