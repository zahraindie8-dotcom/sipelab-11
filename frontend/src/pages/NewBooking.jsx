import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import client, { extractError } from '../api/client'
import { useToast } from '../context/ToastContext'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import { IconCalendar, IconFlask, IconPlus, IconUsers, IconCheckCircle, IconX } from '../components/icons'

export default function NewBooking() {
  const { toast } = useToast()
  const { user } = useAuth()
  const { language, t } = useLanguage()
  const navigate = useNavigate()
  
  const isSiswa = user?.role === 'siswa'
  
  const [labs, setLabs] = useState([])
  const [form, setForm] = useState({
    lab_id: '',
    kelas: '',
    jurusan: '',
    date: '',
    date_display: '',
    start_time: '08:00',
    end_time: '10:00',
    purpose: '',
    participant_count: '',
    notes: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  // Availability check state
  const [checking, setChecking] = useState(false)
  const [availability, setAvailability] = useState(null)
  const [selectedLab, setSelectedLab] = useState(null)

  useEffect(() => {
    client
      .get('/labs', { params: { per_page: 50, status: 'active' } })
      .then((res) => setLabs(res.data.data))
      .catch(() => toast(t('loadingLabs'), 'error'))
  }, [toast, t])

  // Update selectedLab when lab_id changes
  useEffect(() => {
    if (form.lab_id) {
      const lab = labs.find((l) => l.id === Number(form.lab_id))
      setSelectedLab(lab)
    } else {
      setSelectedLab(null)
    }
  }, [form.lab_id, labs])

  // Check availability when date, time, or lab changes
  useEffect(() => {
    if (!form.lab_id || !form.date || !form.start_time || !form.end_time) {
      setAvailability(null)
      return
    }

    const timer = setTimeout(() => {
      setChecking(true)
      client
        .get(`/labs/${form.lab_id}/availability`, {
          params: { date: form.date, start_time: form.start_time, end_time: form.end_time },
        })
        .then((res) => setAvailability(res.data))
        .catch(() => setAvailability(null))
        .finally(() => setChecking(false))
    }, 500)

    return () => clearTimeout(timer)
  }, [form.lab_id, form.date, form.start_time, form.end_time])

  const formatDateDisplay = (value) => {
    if (!value) return ''
    const [year, month, day] = value.split('-')
    return `${day}/${month}/${year}`
  }

    const handleDateChange = (value) => {
      if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        const [year, month, day] = value.split('-').map(Number)
        const iso = new Date(year, month - 1, day)
        if (iso.getFullYear() === year && iso.getMonth() === month - 1 && iso.getDate() === day) {
          setForm({ ...form, date: value, date_display: `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year}` })
          return
        }
      }
      const digits = value.replace(/\D/g, '').slice(0, 8)

      let display = digits
      if (digits.length > 2) {
        display = `${digits.slice(0, 2)}/${digits.slice(2)}`
      }
      if (digits.length > 4) {
        display = `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`
      }

      let isoDate = ''

      if (digits.length === 8) {
        const day = digits.slice(0, 2)
        const month = digits.slice(2, 4)
        const year = digits.slice(4, 8)

        const date = new Date(Number(year), Number(month) - 1, Number(day))

        if (
          date.getFullYear() === Number(year) &&
          date.getMonth() === Number(month) - 1 &&
          date.getDate() === Number(day)
        ) {
          isoDate = `${year}-${month}-${day}`
        }
      }

      setForm({
        ...form,
        date: isoDate,
        date_display: display,
      })
    }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    if (!form.date) {
      setError(t('invalidDate'))
      return
    }
    const today = new Date()
    const todayLocal = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
    if (form.date < todayLocal) {
      setError(t('datePast'))
      return
    }
    if (form.end_time <= form.start_time) {
      setError(t('invalidTime'))
      return
    }
    if (selectedLab && Number(form.participant_count || 0) > Number(selectedLab.capacity)) {
      setError(t('exceedsCapacity'))
      return
    }
    setSubmitting(true)
    try {
      const payload = { ...form }
      delete payload.date_display
      payload.kelas = payload.kelas.trim() || null
      payload.jurusan = payload.jurusan.trim() || null
      payload.purpose = payload.purpose.trim() || null
      payload.notes = payload.notes.trim() || null
      if (payload.participant_count) {
        payload.participant_count = parseInt(payload.participant_count, 10)
      } else {
        delete payload.participant_count
      }
      const res = await client.post('/bookings', payload)
      toast(language === 'en' ? 'Borrowing request submitted successfully and is awaiting teacher/administrator approval.' : 'Pengajuan peminjaman berhasil dikirim dan sedang menunggu persetujuan guru/admin.')
      navigate('/bookings', { state: { highlight: res.data.data?.id } })
    } catch (err) {
      setError(extractError(err))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-800">{t('borrowingLab')}</h1>
          {user?.role === 'siswa' && (
            <p className="text-sm text-slate-500">
              {t('studentNotice')}
            </p>
          )}
      </div>

      <div className="card p-6">
        {error && (
          <div className="mb-5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Pilih Lab */}
          <div>
            <label className="label" htmlFor="bk-lab">
              {t('chooseLab')}
            </label>
            <div className="relative">
              <IconFlask className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <select
                id="bk-lab"
                className="input !pl-10"
                value={form.lab_id}
                onChange={(e) => setForm({ ...form, lab_id: e.target.value })}
                required
              >
                <option value="">{t('chooseLabPlaceholder')}</option>
                {labs.map((lab) => (
                  <option key={lab.id} value={lab.id}>
                    {lab.code} — {lab.name} ({lab.capacity} {t('people')})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Kelas & Jurusan */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="bk-kelas">
                {t('class')}
              </label>
              <input
                id="bk-kelas"
                type="text"
                className="input"
                placeholder={language === 'en' ? 'e.g. Grade XI Software Engineering 2' : 'cth: XI RPL 2'}
                value={form.kelas}
                onChange={(e) => setForm({ ...form, kelas: e.target.value })}
                maxLength={100}
                required={isSiswa}
              />
            </div>

            <div>
              <label className="label" htmlFor="bk-jurusan">
                {t('major')}
              </label>
              <input
                id="bk-jurusan"
                type="text"
                className="input"
                placeholder={language === 'en' ? 'e.g. Software Engineering' : 'cth: Rekayasa Perangkat Lunak'}
                value={form.jurusan}
                onChange={(e) => setForm({ ...form, jurusan: e.target.value })}
                maxLength={150}
                required={isSiswa}
              />
            </div>
          </div>

          {/* Info Lab Terpilih */}
          {selectedLab && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-700">{selectedLab.name}</p>
                  <p className="text-xs text-slate-500">
                    {selectedLab.location || t('unavailableLocation')} · {t('capacity')}: {selectedLab.capacity} {t('people')}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                  <IconCheckCircle className="h-3 w-3" />
                  {selectedLab.status_label}
                </span>
              </div>
            </div>
          )}

          {/* Tanggal & Jam */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="label" htmlFor="bk-date">
                {t('date')}
              </label>
              <div className="relative">
                <IconCalendar className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="bk-date"
                    type="text"
                    className="input !pl-10"
                    placeholder={language === 'en' ? 'DD/MM/YYYY' : 'TT/BB/TTTT'}
                    value={form.date_display ?? formatDateDisplay(form.date)}
                    onChange={(e) => handleDateChange(e.target.value)}
                    maxLength={10}
                    inputMode="numeric"
                    required
                  />
              </div>
            </div>
            <div>
              <label className="label" htmlFor="bk-start">
                {t('startTime')}
              </label>
              <input
                id="bk-start"
                type="time"
                className="input"
                value={form.start_time}
                onChange={(e) => setForm({ ...form, start_time: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="label" htmlFor="bk-end">
                {t('endTime')}
              </label>
              <input
                id="bk-end"
                type="time"
                className="input"
                value={form.end_time}
                onChange={(e) => setForm({ ...form, end_time: e.target.value })}
                required
              />
            </div>
          </div>

          {/* Cek Ketersediaan */}
          {checking && (
            <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-brand-200 border-t-brand-600" />
              {t('checking')}
            </div>
          )}
          {availability && !checking && (
            <div
              className={`rounded-lg border px-4 py-3 text-sm font-medium ${
                availability.available
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                  : 'border-rose-200 bg-rose-50 text-rose-700'
              }`}
            >
              {availability.available ? (
                <span className="flex items-center gap-2">
                  <IconCheckCircle className="h-4 w-4" />
                  {t('available')}
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <IconX className="h-4 w-4" />
                  {t('conflict')}
                  {availability.conflicts?.length > 0 && (
                    <span className="text-xs font-normal">
                      ({availability.conflicts.length} {t('activeBookings')})
                    </span>
                  )}
                </span>
              )}
            </div>
          )}

          {/* Tujuan & Jumlah Peserta */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="bk-purpose">
                {t('purpose')}
              </label>
              <input
                id="bk-purpose"
                className="input"
                placeholder={language === 'en' ? 'e.g. Computer networking practice' : 'cth: Praktikum jaringan komputer'}
                value={form.purpose}
                onChange={(e) => setForm({ ...form, purpose: e.target.value })}
              />
            </div>
            <div>
              <label className="label" htmlFor="bk-participants">
                {t('participants')}
              </label>
              <div className="relative">
                <IconUsers className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="bk-participants"
                  type="number"
                  min="1"
                  max={selectedLab?.capacity || 500}
                  className="input !pl-10"
                  placeholder={selectedLab ? `${t('capacity')} ${selectedLab.capacity}` : t('participants')}
                  value={form.participant_count}
                  onChange={(e) => setForm({ ...form, participant_count: e.target.value })}
                />
              </div>
              {selectedLab && form.participant_count && parseInt(form.participant_count) > selectedLab.capacity && (
                <p className="mt-1 text-xs text-rose-500">
                  {t('exceedsCapacity')} ({selectedLab.capacity} {t('people')})
                </p>
              )}
            </div>
          </div>

          {/* Catatan */}
          <div>
            <label className="label" htmlFor="bk-notes">
              {t('notes')}
            </label>
            <textarea
              id="bk-notes"
              rows="3"
              className="input"
              placeholder={language === 'en' ? 'e.g. Basic programming practice...' : 'cth: Praktikum pemrograman dasar, kelas X IPA 1...'}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-slate-100 pt-5">
            <button type="button" onClick={() => navigate(-1)} className="btn-secondary">
              {t('cancel')}
            </button>
            <button
              type="submit"
              disabled={submitting || (availability && !availability.available)}
              className="btn-primary"
            >
              <IconPlus className="h-4 w-4" />
              {submitting ? t('sending') : t('submitBorrowing')}
            </button>
          </div>
        </form>
      </div>

      <div className="rounded-xl border border-sky-200 bg-sky-50 px-3 py-2.5 text-xs text-sky-700 sm:px-4 sm:py-3 sm:text-sm">
        💡 <span className="font-semibold">{t('tips')}:</span> {t('autoCheck')}
      </div>
    </div>
  )
}
