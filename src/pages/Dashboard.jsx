import { CircleCheck, Clock, List, Percent } from 'lucide-react'
import BarChart from '../components/BarChart.jsx'
import LoadState from '../components/LoadState.jsx'
import PageHeader from '../components/PageHeader.jsx'
import StatCard from '../components/StatCard.jsx'
import { fetchDashboard } from '../data/mock.js'
import { formatLongDate, formatShortDay } from '../format.js'
import useDocumentTitle from '../useDocumentTitle.js'
import useResource from '../useResource.js'
import './Dashboard.css'

const DAILY_LEGEND = [
  { variant: 'solid', label: 'Terverifikasi' },
  { variant: 'tinted', label: 'Belum terverifikasi' },
]

const HOURLY_LEGEND = [
  { variant: 'solid', label: 'Menit 00–29' },
  { variant: 'tinted', label: 'Menit 30–59' },
]

function toHourlyBars(hourly) {
  return hourly.map(({ hour, firstHalf, secondHalf }) => {
    const label = String(hour).padStart(2, '0')
    const range = `Pukul ${label}.00–${label}.59 WIB`
    return {
      key: label,
      label,
      title: range,
      description: `${range}: ${firstHalf + secondHalf} pelanggar, ${firstHalf} pada menit 00–29, ${secondHalf} pada menit 30–59`,
      segments: [
        { key: 'secondHalf', value: secondHalf, variant: 'tinted' },
        { key: 'firstHalf', value: firstHalf, variant: 'solid' },
      ],
    }
  })
}

function toDailyBars(daily) {
  return daily.map(({ date, verified, unverified }) => ({
    key: date,
    label: formatShortDay(date),
    title: formatLongDate(date),
    description: `${formatLongDate(date)}: ${verified + unverified} pelanggar, ${verified} terverifikasi, ${unverified} belum terverifikasi`,
    segments: [
      { key: 'unverified', value: unverified, variant: 'tinted' },
      { key: 'verified', value: verified, variant: 'solid' },
    ],
  }))
}

export default function Dashboard() {
  useDocumentTitle('Dashboard')
  const { data, failed } = useResource(fetchDashboard)

  if (!data) {
    return (
      <>
        <PageHeader title="Dashboard" />
        <LoadState failed={failed} />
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
          legend={HOURLY_LEGEND}
          bars={toHourlyBars(data.hourly)}
          showTooltip
        />
        <BarChart
          title="Tujuh hari terakhir"
          description="Pelanggar per hari menurut status verifikasi"
          legend={DAILY_LEGEND}
          bars={toDailyBars(data.daily)}
          showTooltip
        />
      </div>
    </>
  )
}
