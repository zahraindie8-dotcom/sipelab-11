import { useState } from 'react'
import StatCard from '../../components/StatCard'
import { IconCalendar, IconCheckCircle, IconClock, IconX, IconChart } from '../../components/icons'
import { BookNowButton } from './parts'

const periods = [
  { value: '30d', label: '30 hari terakhir' },
  { value: '3m', label: '3 bulan' },
  { value: '6m', label: '6 bulan' },
  { value: '1y', label: '1 tahun' },
  { value: 'all', label: 'Semua waktu' },
]

function TrendChart({ data = [] }) {
  const width = 680, height = 220
  const pad = { top: 18, right: 18, bottom: 34, left: 18 }
  const max = Math.max(...data.map((item) => Number(item.total) || 0), 1)
  const points = data.map((item, i) => ({
    x: pad.left + (data.length < 2 ? 0 : i * (width - pad.left - pad.right) / (data.length - 1)),
    y: height - pad.bottom - ((Number(item.total) || 0) / max) * (height - pad.top - pad.bottom),
    ...item,
  }))
  const line = points.map((p) => `${p.x},${p.y}`).join(' ')
  const area = points.length ? `${pad.left},${height-pad.bottom} ${line} ${points[points.length-1].x},${height-pad.bottom}` : ''
  if (!data.length) return <div className="flex h-52 items-center justify-center text-sm text-slate-400">Belum ada data pada periode ini.</div>
  return <div className="w-full">
    <svg viewBox={`0 0 ${width} ${height}`} className="h-52 w-full overflow-visible" role="img" aria-label="Grafik tren borrowing">
      {[0,1,2,3].map((n) => { const y=pad.top+n*(height-pad.top-pad.bottom)/3; return <line key={n} x1={pad.left} x2={width-pad.right} y1={y} y2={y} stroke="currentColor" className="text-slate-100 dark:text-slate-700" strokeDasharray="4 5" /> })}
      <defs><linearGradient id="guruTrendFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#818cf8" stopOpacity=".28"/><stop offset="100%" stopColor="#818cf8" stopOpacity="0"/></linearGradient></defs>
      <polygon points={area} fill="url(#guruTrendFill)"/>
      <polyline points={line} fill="none" stroke="#6366f1" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
      {points.map((p,i)=><g key={p.label+i}><circle cx={p.x} cy={p.y} r="5" fill="#6366f1" stroke="white" strokeWidth="2.5"/><text x={p.x} y={height-9} textAnchor="middle" fontSize="11" fill="currentColor" className="fill-slate-400">{p.label}</text></g>)}
    </svg>
    <div className="mt-1 flex items-center gap-2 text-xs text-slate-400"><span className="h-2 w-2 rounded-full bg-indigo-500"/>Jumlah pengajuan borrowing</div>
  </div>
}

function LabUsage({ items = [] }) {
  const max = Math.max(...items.map((x)=>Number(x.approved_count)||0),1)
  if (!items.length) return <p className="py-8 text-center text-sm text-slate-400">Belum ada data laboratorium.</p>
  const colors = ['#6366f1','#06b6d4','#10b981','#f59e0b','#f472b6']
  return <div className="space-y-4">{items.map((lab,i)=>{
    const count=Number(lab.approved_count)||0
    return <div key={lab.id}>
      <div className="mb-1.5 flex items-center justify-between gap-3"><span className="truncate text-sm font-medium text-slate-700 dark:text-slate-200">{lab.name}</span><span className="shrink-0 text-xs font-semibold text-slate-500">{count} kali</span></div>
      <div className="h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700"><div className="h-full rounded-full transition-all duration-700" style={{width:`${count?Math.max(count/max*100,3):0}%`,background:colors[i%colors.length]}}/></div>
    </div>
  })}</div>
}

export default function GuruDashboard({ data = {}, refresh }) {
  const [period,setPeriod]=useState(data.period||'6m')
  const {stats={},lab_usage:labUsage=[],trend=[]}=data
  const roles=stats.by_role||{guru:0,siswa:0}
  const guruCount=Number(roles.guru)||0, siswaCount=Number(roles.siswa)||0
  const roleTotal=guruCount+siswaCount
  const guruPercent=roleTotal?guruCount/roleTotal*100:0
  const periodLabel=periods.find((x)=>x.value===period)?.label||'6 bulan'
  const changePeriod=(value)=>{setPeriod(value);refresh?.({period:value})}

  return <div className="space-y-6">
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-sky-600 p-5 text-white shadow-lg shadow-indigo-900/10 sm:p-7">
      <div className="pointer-events-none absolute -right-10 -top-16 h-56 w-56 rounded-full border-[30px] border-white/10"/>
      <div className="pointer-events-none absolute -bottom-20 right-1/3 h-44 w-44 rounded-full bg-white/5 blur-2xl"/>
      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="mb-2 text-xs font-semibold uppercase tracking-[.18em] text-indigo-100">Smart Lab Management</p><h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Dashboard Guru</h1><p className="mt-1 max-w-xl text-sm text-indigo-100">Pantau statistik peminjaman dan aktivitas penggunaan laboratorium sekolah.</p></div>
        <BookNowButton className="inline-flex w-fit items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/25 transition hover:bg-white/25"/>
      </div>
    </div>

    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div><h2 className="text-base font-bold text-slate-800 dark:text-white">Ringkasan aktivitas</h2><p className="text-xs text-slate-500">Data mengikuti transaksi borrowing terbaru</p></div>
      <label className="flex items-center gap-2 text-xs font-medium text-slate-500">Periode
        <select value={period} onChange={(e)=>changePeriod(e.target.value)} className="input min-w-40 py-2 text-sm">{periods.map((x)=><option key={x.value} value={x.value}>{x.label}</option>)}</select>
      </label>
    </div>

    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
      <StatCard icon={IconCalendar} label="Total Borrowing" value={stats.total_bookings??0} accent="brand" sub={periodLabel}/>
      <StatCard icon={IconClock} label="Menunggu" value={stats.pending??0} accent="amber" sub="Menanti persetujuan"/>
      <StatCard icon={IconCheckCircle} label="Disetujui" value={stats.approved??0} accent="emerald" sub="Jadwal terkonfirmasi"/>
      <StatCard icon={IconCheckCircle} label="Selesai" value={stats.completed??0} accent="sky" sub="Penggunaan terlaksana"/>
      <StatCard icon={IconX} label="Ditolak" value={stats.rejected??0} accent="rose" sub="Pengajuan ditolak"/>
    </div>

    <div className="grid grid-cols-1 gap-5 xl:grid-cols-5">
      <section className="card overflow-hidden xl:col-span-3">
        <div className="flex items-start justify-between border-b border-slate-100 px-5 py-4 dark:border-slate-700"><div><h2 className="font-bold text-slate-800 dark:text-white">Tren Borrowing</h2><p className="mt-1 text-xs text-slate-500">Jumlah pengajuan berdasarkan waktu dibuat</p></div><span className="rounded-xl bg-indigo-50 p-2 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300"><IconChart className="h-5 w-5"/></span></div>
        <div className="p-4 sm:p-5"><TrendChart data={trend}/></div>
      </section>
      <section className="card overflow-hidden xl:col-span-2">
        <div className="border-b border-slate-100 px-5 py-4 dark:border-slate-700"><h2 className="font-bold text-slate-800 dark:text-white">Penggunaan Laboratorium</h2><p className="mt-1 text-xs text-slate-500">Borrowing disetujui atau selesai</p></div>
        <div className="p-5"><LabUsage items={labUsage}/></div>
      </section>
    </div>

    <section className="card overflow-hidden">
      <div className="border-b border-slate-100 px-5 py-4 dark:border-slate-700"><h2 className="font-bold text-slate-800 dark:text-white">Asal Peminjam</h2><p className="mt-1 text-xs text-slate-500">Perbandingan pengajuan dari Guru dan Siswa/Siswi</p></div>
      <div className="grid gap-5 p-5 sm:grid-cols-2 sm:items-center">
        <div>
          <div className="mb-2 flex justify-between text-sm"><span className="font-medium text-slate-600 dark:text-slate-300">Guru</span><strong className="text-slate-800 dark:text-white">{guruCount}</strong></div>
          <div className="h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700"><div className="h-full rounded-full bg-violet-500 transition-all" style={{width:`${guruPercent}%`}}/></div>
          <div className="mb-2 mt-4 flex justify-between text-sm"><span className="font-medium text-slate-600 dark:text-slate-300">Siswa / Siswi</span><strong className="text-slate-800 dark:text-white">{siswaCount}</strong></div>
          <div className="h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700"><div className="h-full rounded-full bg-cyan-500 transition-all" style={{width:`${roleTotal?100-guruPercent:0}%`}}/></div>
        </div>
        <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/60"><p className="text-xs text-slate-500">Total peminjam pada periode ini</p><p className="mt-1 text-3xl font-bold tracking-tight text-slate-800 dark:text-white">{roleTotal}</p><p className="mt-1 text-xs text-slate-400">Berdasarkan akun pembuat borrowing</p></div>
      </div>
    </section>
    <p className="text-center text-xs text-slate-400">Statistik dihitung dari data borrowing SIPELAB dan berubah saat data diperbarui.</p>
  </div>
}
