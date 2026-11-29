import { createContext, useContext, useMemo, useState } from 'react'

const dictionaries = {
  id: {
    dashboard:'Dasbor', borrowingLab:'Ajukan Peminjaman Lab', allBorrowing:'Semua Peminjaman',
    myBorrowing:'Peminjaman Saya', calendar:'Kalender', approvals:'Persetujuan',
    manageLabs:'Kelola Laboratorium', labs:'Daftar Laboratorium', reports:'Laporan',
    analytics:'Statistik', users:'Kelola Pengguna', auditLogs:'Riwayat Aktivitas',
    systemStatus:'Status Sistem', ipManagement:'Pengelolaan IP', logout:'Keluar',
    closeMenu:'Tutup menu', openMenu:'Buka menu', schoolLab:'Manajemen Penggunaan Laboratorium Sekolah',
    welcome:'Selamat datang,', notifications:'Notifikasi', loading:'Memuat aplikasi...',
    chooseLab:'Pilih Laboratorium', chooseLabPlaceholder:'— Pilih laboratorium —',
    class:'Kelas', major:'Jurusan', date:'Tanggal', startTime:'Jam Mulai', endTime:'Jam Selesai',
    purpose:'Tujuan Penggunaan', participants:'Jumlah Peserta', notes:'Catatan / Keperluan',
    cancel:'Batal', sending:'Mengirim...', submitBorrowing:'Ajukan Peminjaman',
    studentNotice:'Ajukan peminjaman laboratorium. Pengajuan harus disetujui guru atau admin terlebih dahulu.',
    loadingLabs:'Gagal memuat daftar laboratorium.', invalidDate:'Masukkan tanggal yang valid dengan format DD/MM/YYYY.',
    checking:'Memeriksa ketersediaan...', available:'Laboratorium tersedia pada jadwal ini',
    conflict:'Jadwal bentrok! Laboratorium sudah dipesan pada waktu ini.',
    activeBookings:'peminjaman aktif', unavailableLocation:'Lokasi tidak tersedia',
    capacity:'Kapasitas', people:'orang', exceedsCapacity:'Melebihi kapasitas laboratorium',
    tips:'Tips', autoCheck:'Sistem otomatis memeriksa bentrok jadwal pada laboratorium dan tanggal yang sama.',
    datePast:'Tanggal tidak boleh di masa lalu.'
  },
  en: {
    dashboard:'Dashboard', borrowingLab:'Borrow a Lab', allBorrowing:'All Borrowings',
    myBorrowing:'My Borrowings', calendar:'Calendar', approvals:'Approvals',
    manageLabs:'Manage Laboratories', labs:'Laboratories', reports:'Reports',
    analytics:'Analytics', users:'Manage Users', auditLogs:'Audit Logs',
    systemStatus:'System Status', ipManagement:'IP Management', logout:'Log out',
    closeMenu:'Close menu', openMenu:'Open menu', schoolLab:'School Laboratory Management',
    welcome:'Welcome,', notifications:'Notifications', loading:'Loading application...',
    chooseLab:'Choose Laboratory', chooseLabPlaceholder:'— Select a laboratory —',
    class:'Class', major:'Major', date:'Date', startTime:'Start Time', endTime:'End Time',
    purpose:'Purpose', participants:'Number of Participants', notes:'Notes / Requirements',
    cancel:'Cancel', sending:'Sending...', submitBorrowing:'Submit Borrowing',
    studentNotice:'Submit a laboratory borrowing request. A teacher or administrator must approve it first.',
    loadingLabs:'Failed to load the laboratory list.', invalidDate:'Enter a valid date in DD/MM/YYYY format.',
    checking:'Checking availability...', available:'The laboratory is available at this time',
    conflict:'Schedule conflict! The laboratory is already booked at this time.',
    activeBookings:'active borrowings', unavailableLocation:'Location unavailable',
    capacity:'Capacity', people:'people', exceedsCapacity:'Exceeds laboratory capacity',
    tips:'Tips', autoCheck:'The system automatically checks for schedule conflicts in the same laboratory and date.',
    datePast:'The date cannot be in the past.'
  }
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    try { return localStorage.getItem('sipelab-language') === 'en' ? 'en' : 'id' }
    catch { return 'id' }
  })
  const changeLanguage = (next) => {
    const value = next === 'en' ? 'en' : 'id'
    setLanguageState(value)
    try { localStorage.setItem('sipelab-language', value) } catch {}
  }
  const value = useMemo(() => ({
    language,
    changeLanguage,
    t: (key) => dictionaries[language][key] || dictionaries.id[key] || key
  }), [language])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage harus digunakan di dalam LanguageProvider')
  return context
}
