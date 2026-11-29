import { createContext, useContext, useEffect, useMemo, useState } from 'react'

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

const originalTextNodes = new WeakMap()

const uiTranslations = {
'Kelas':'Class','Jurusan':'Major','Tanggal':'Date','Jam Mulai':'Start Time','Jam Selesai':'End Time','Tujuan Penggunaan':'Purpose','Jumlah Peserta':'Number of Participants','Catatan / Keperluan':'Notes / Requirements','Ajukan Borrowing':'Submit Borrowing','Ajukan Peminjaman':'Submit Borrowing','Borrowing Lab':'Lab Borrowing','Semua Borrowing':'All Borrowings','Borrowing Saya':'My Borrowings','Riwayat Borrowing Lab Anda':'Your Lab Borrowing History','Semua Lab':'All Laboratories','Pilih laboratorium':'Select a laboratory','Pilih lab':'Select a lab','Beranda':'Home','Tentang':'About','Fitur':'Features','Cara Kerja':'How It Works','Laboratorium':'Laboratories','Daftar':'Register','Masuk':'Sign In','Buat akun':'Create account',
'Masuk ke sistem':'Sign in to the system','Selamat datang kembali':'Welcome back','Masuk ke SIPELAB-11':'Sign in to SIPELAB-11','Masuk ke akun Anda':'Sign in to your account','Belum punya akun?':'Don’t have an account?','Daftar sekarang':'Register now','Ingat saya':'Remember me','Lupa password?':'Forgot password?','Memproses...':'Processing...','Tampilkan password':'Show password','Sembunyikan password':'Hide password',
'Pengajuan Peminjaman':'Borrowing Request','Riwayat Peminjaman Lab Anda':'Your Lab Borrowing History','Semua Peminjaman':'All Borrowings','Peminjaman Saya':'My Borrowings','Kalender Peminjaman':'Borrowing Calendar','Semua Lab':'All Laboratories',
'Menunggu':'Pending','Disetujui':'Approved','Ditolak':'Rejected','Dibatalkan':'Cancelled','Selesai':'Completed','Daftar Lab':'Laboratories','Tambah Lab':'Add Laboratory','Tambah Lab Baru':'Add New Laboratory','Nama Lab':'Laboratory Name','Cari':'Search','Cari...':'Search...','Tidak ada data':'No data available','Tidak ada data ditemukan':'No data found','Belum ada laporan':'No reports yet','Belum ada peminjaman':'No borrowings yet','Memuat...':'Loading...','Memuat data...':'Loading data...','Gagal memuat data':'Failed to load data','Peminjaman':'Borrowing','Pengajuan':'Request','Unggah':'Upload','Cetak':'Print','Cari laboratorium...':'Search laboratories...','Cari nama atau email...':'Search name or email...','Pilih tanggal':'Choose a date','Lokasi':'Location','Kategori':'Category','Tersedia':'Available','Tidak tersedia':'Unavailable','Jumlah':'Quantity','Nama':'Name','Kelas':'Class','Jurusan':'Major','Belum ada data':'No data yet',
'Laporan Penggunaan Lab':'Laboratory Usage Reports','Cetak Laporan':'Print Report','Unggah Laporan':'Upload Report','Total Laporan':'Total Reports','Laporan terunggah':'Uploaded Reports','Statistik':'Analytics','Persetujuan':'Approvals','Kelola User':'Manage Users','Riwayat Aktivitas':'Activity Log','Status Sistem':'System Status','Notifikasi':'Notifications','Keluar':'Log out','Simpan':'Save','Batal':'Cancel','Hapus':'Delete','Edit':'Edit','Detail':'Details','Aksi':'Actions','Status':'Status',
'Tanggal':'Date','Jam Mulai':'Start Time','Jam Selesai':'End Time','Tujuan Penggunaan':'Purpose','Jumlah Peserta':'Number of Participants','Catatan / Keperluan':'Notes / Requirements','Pilih Laboratorium':'Choose Laboratory','Dashboard Guru':'Teacher Dashboard','Dashboard Siswa':'Student Dashboard','Dashboard Admin':'Admin Dashboard',
'Pantau antrian persetujuan & jadwal penggunaan lab':'Monitor approval queue and laboratory schedules','Perlu persetujuan Anda':'Awaiting your approval','Jadwal terkonfirmasi':'Confirmed schedules','Semua status':'All statuses','Tolak Peminjaman':'Reject Borrowing','Alasan Penolakan':'Rejection Reason','Belum ada data penggunaan.':'No usage data yet.','oleh':'by',
'Email':'Email','Password':'Password','Nama Lengkap':'Full Name','Konfirmasi Password':'Confirm Password','Daftar Akun':'Create Account','Lupa Password':'Forgot Password','Kirim':'Submit','Kembali':'Back','Verifikasi Email':'Verify Email','Kirim Ulang':'Resend','Semua':'All','Filter':'Filter','Ekspor':'Export','Unduh':'Download','Kapasitas':'Capacity','orang':'people'
}

function LanguageDomTranslator({ language }) {
  useEffect(() => {
    if (typeof document === 'undefined') return
    const translate = (root) => {
      if (!root || language !== 'en') return
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
      let node
      while ((node = walker.nextNode())) {
        if (!node.nodeValue.trim()) continue
        if (!originalTextNodes.has(node)) originalTextNodes.set(node, node.nodeValue)
        const original = originalTextNodes.get(node), key = original.trim()
        if (uiTranslations[key]) node.nodeValue = original.replace(key, uiTranslations[key])
      }
      if (root.querySelectorAll) root.querySelectorAll('input[placeholder],textarea[placeholder],[aria-label],[title]').forEach(el => {
        ['placeholder','aria-label','title'].forEach(attr => {
          const value = el.getAttribute(attr)
          if (!value) return
          if (!el.hasAttribute('data-id-' + attr)) el.setAttribute('data-id-' + attr, value)
          const source = el.getAttribute('data-id-' + attr)
          if (uiTranslations[source]) el.setAttribute(attr, uiTranslations[source])
        })
      })
    }
    if (language === 'id') {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
      let node
      while ((node = walker.nextNode())) if (originalTextNodes.has(node)) node.nodeValue = originalTextNodes.get(node)
      document.querySelectorAll('[data-id-placeholder],[data-id-aria-label],[data-id-title]').forEach(el => {
        ['placeholder','aria-label','title'].forEach(attr => {
          const source = el.getAttribute('data-id-' + attr)
          if (source) el.setAttribute(attr, source)
        })
      })
    } else translate(document.body)
    const observer = new MutationObserver(records => records.forEach(record => {
      if (record.type === 'childList') record.addedNodes.forEach(node => { if (node.nodeType === Node.ELEMENT_NODE) translate(node) })
      if (record.type === 'characterData' && record.target.parentElement) translate(record.target.parentElement)
    }))
    observer.observe(document.body, { childList: true, subtree: true, characterData: true })
    return () => observer.disconnect()
  }, [language])
  return null
}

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
  return <LanguageContext.Provider value={value}>
    {children}
    <LanguageDomTranslator language={language} />
    <div className="fixed bottom-4 right-4 z-[100] flex items-center gap-1 rounded-xl border border-slate-300 bg-white p-1 text-xs font-bold text-slate-800 shadow-xl dark:border-slate-700 dark:bg-slate-900 dark:text-white" aria-label="Language">
      <button type="button" onClick={() => changeLanguage('id')} aria-pressed={language === 'id'} className={language === 'id' ? 'rounded-lg bg-slate-800 px-3 py-2 text-white dark:bg-white dark:text-slate-900' : 'rounded-lg px-3 py-2'}>ID</button>
      <button type="button" onClick={() => changeLanguage('en')} aria-pressed={language === 'en'} className={language === 'en' ? 'rounded-lg bg-slate-800 px-3 py-2 text-white dark:bg-white dark:text-slate-900' : 'rounded-lg px-3 py-2'}>EN</button>
    </div>
  </LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage harus digunakan di dalam LanguageProvider')
  return context
}
