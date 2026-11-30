import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const dictionaries = {
  id: {
    dashboard:'Dashboard', borrowingLab:'Borrowing Lab', allBorrowing:'Semua Booking',
    myBorrowing:'Booking Saya', calendar:'Kalender', approvals:'Persetujuan',
    manageLabs:'Kelola Lab', labs:'Daftar Lab', reports:'Laporan',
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
    datePast:'Tanggal tidak boleh di masa lalu.', invalidTime:'Jam selesai harus setelah jam mulai.'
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
    datePast:'The date cannot be in the past.', invalidTime:'End time must be later than start time.'
  }
}

const LanguageContext = createContext(null)

const originalTextNodes = new WeakMap()

const uiTranslations = {
'Kelas':'Class','Jurusan':'Major','Tanggal':'Date','Jam Mulai':'Start Time','Jam Selesai':'End Time','Tujuan Penggunaan':'Purpose','Jumlah Peserta':'Number of Participants','Catatan / Keperluan':'Notes / Requirements','Ajukan Borrowing':'Submit Borrowing','Ajukan Peminjaman':'Submit Borrowing','Borrowing Lab':'Lab Borrowing','Semua Borrowing':'All Borrowings','Borrowing Saya':'My Borrowings','Riwayat Borrowing Lab Anda':'Your Lab Borrowing History','Semua Lab':'All Laboratories','Pilih laboratorium':'Select a laboratory','Pilih lab':'Select a lab','Beranda':'Home','Tentang':'About','Fitur':'Features','Cara Kerja':'How It Works','Laboratorium':'Laboratories','Daftar':'Register','Masuk':'Sign In','Buat akun':'Create account',
'Masuk ke sistem':'Sign in to the system','Selamat datang kembali':'Welcome back','Masuk ke SIPELAB-11':'Sign in to SIPELAB-11','Masuk ke akun Anda':'Sign in to your account','Belum punya akun?':'Don’t have an account?','Daftar sekarang':'Register now','Ingat saya':'Remember me','Lupa password?':'Forgot password?','Memproses...':'Processing...','Tampilkan password':'Show password','Sembunyikan password':'Hide password',
'Pengajuan Peminjaman':'Borrowing Request','Riwayat Peminjaman Lab Anda':'Your Lab Borrowing History','Semua Peminjaman':'All Borrowings','Peminjaman Saya':'My Borrowings','Kalender Peminjaman':'Borrowing Calendar',
'Menunggu':'Pending','Disetujui':'Approved','Ditolak':'Rejected','Dibatalkan':'Cancelled','Selesai':'Completed','Daftar Lab':'Laboratories','Tambah Lab':'Add Laboratory','Tambah Lab Baru':'Add New Laboratory','Nama Lab':'Laboratory Name','Cari':'Search','Cari...':'Search...','Tidak ada data':'No data available','Tidak ada data ditemukan':'No data found','Belum ada laporan':'No reports yet','Belum ada peminjaman':'No borrowings yet','Memuat...':'Loading...','Memuat data...':'Loading data...','Gagal memuat data':'Failed to load data','Peminjaman':'Borrowing','Pengajuan':'Request','Unggah':'Upload','Cetak':'Print','Cari laboratorium...':'Search laboratories...','Cari nama atau email...':'Search name or email...','Pilih tanggal':'Choose a date','Lokasi':'Location','Kategori':'Category','Tersedia':'Available','Tidak tersedia':'Unavailable','Jumlah':'Quantity','Nama':'Name','Belum ada data':'No data yet',
'Laporan Penggunaan Lab':'Laboratory Usage Reports','Cetak Laporan':'Print Report','Unggah Laporan':'Upload Report','Total Laporan':'Total Reports','Laporan terunggah':'Uploaded Reports','Statistik':'Analytics','Persetujuan':'Approvals','Kelola User':'Manage Users','Riwayat Aktivitas':'Activity Log','Status Sistem':'System Status','Notifikasi':'Notifications','Keluar':'Log out','Simpan':'Save','Batal':'Cancel','Hapus':'Delete','Edit':'Edit','Detail':'Details','Aksi':'Actions','Status':'Status','Pilih Laboratorium':'Choose Laboratory','Dashboard Guru':'Teacher Dashboard','Dashboard Siswa':'Student Dashboard','Dashboard Admin':'Admin Dashboard',
'Pantau antrian persetujuan & jadwal penggunaan lab':'Monitor approval queue and laboratory schedules','Perlu persetujuan Anda':'Awaiting your approval','Jadwal terkonfirmasi':'Confirmed schedules','Semua status':'All statuses','Tolak Peminjaman':'Reject Borrowing','Alasan Penolakan':'Rejection Reason','Belum ada data penggunaan.':'No usage data yet.','oleh':'by',
'Email':'Email','Password':'Password','Nama Lengkap':'Full Name','Konfirmasi Password':'Confirm Password','Daftar Akun':'Create Account','Lupa Password':'Forgot Password','Kirim':'Submit','Kembali':'Back','Verifikasi Email':'Verify Email','Kirim Ulang':'Resend','Semua':'All','Filter':'Filter','Ekspor':'Export','Unduh':'Download','Kapasitas':'Capacity','orang':'people'
}


Object.assign(uiTranslations, {
  'Semua Booking':'All Borrowings','Booking Saya':'My Borrowings','Riwayat Booking Lab Anda':'Your Lab Borrowing History',
  'Borrowing Lab':'Lab Borrowing','Pengajuan Borrowing':'Borrowing Request','Buat Pengajuan':'Create Request',
  'Jadwal Peminjaman Lab':'Lab Borrowing Schedule','Kalender Booking':'Booking Calendar','Detail Booking':'Booking Details',
  'Semua status':'All statuses','Semua Status':'All Statuses','Semua Lab':'All Laboratories','Pilih Lab':'Select Laboratory',
  'Menunggu Persetujuan':'Awaiting Approval','Dalam Proses':'In Progress','Belum Disetujui':'Not Approved',
  'Disetujui':'Approved','Menunggu':'Pending','Ditolak':'Rejected','Dibatalkan':'Cancelled','Selesai':'Completed',
  'Ajukan Peminjaman':'Submit Borrowing','Ajukan Borrowing':'Submit Borrowing','Buat Peminjaman':'Create Borrowing',
  'Tanggal Pengajuan':'Request Date','Tanggal Penggunaan':'Usage Date','Waktu Penggunaan':'Usage Time',
  'Jam Mulai':'Start Time','Jam Selesai':'End Time','Jumlah Peserta':'Number of Participants',
  'Tujuan Penggunaan':'Purpose of Use','Catatan Tambahan':'Additional Notes','Catatan / Keperluan':'Notes / Requirements',
  'Kelas':'Class','Jurusan':'Major','Nama Lab':'Laboratory Name','Laboratorium':'Laboratory',
  'Cari booking...':'Search bookings...','Cari peminjaman...':'Search borrowings...','Cari nama atau email...':'Search name or email...',
  'Cari laboratorium...':'Search laboratories...','Cari...':'Search...','Tidak ada data':'No data available',
  'Tidak ada data ditemukan':'No data found','Belum ada data':'No data yet','Belum ada notifikasi':'No notifications yet',
  'Belum ada laporan':'No reports yet','Belum ada peminjaman':'No borrowings yet','Memuat data...':'Loading data...',
  'Memuat...':'Loading...','Gagal memuat data':'Failed to load data','Gagal memuat peminjaman':'Failed to load borrowings',
  'Gagal memuat notifikasi':'Failed to load notifications','Gagal memuat laporan':'Failed to load reports',
  'Refresh':'Refresh','Filter':'Filter','Reset Filter':'Reset Filter','Export':'Export','Export CSV':'Export CSV',
  'Unduh':'Download','Cetak':'Print','Cetak Laporan':'Print Report','Simpan':'Save','Simpan Perubahan':'Save Changes',
  'Batal':'Cancel','Tutup':'Close','Hapus':'Delete','Edit':'Edit','Detail':'Details','Aksi':'Actions',
  'Lihat Detail':'View Details','Lihat':'View','Kembali':'Back','Kirim':'Submit','Kirim Ulang':'Resend',
  'Setujui':'Approve','Tolak':'Reject','Batalkan':'Cancel','Alasan Penolakan':'Rejection Reason',
  'Masukkan alasan penolakan...':'Enter a rejection reason...','Proses':'Process','Memproses...':'Processing...',
  'Dashboard Admin':'Admin Dashboard','Dashboard Guru':'Teacher Dashboard','Dashboard Siswa':'Student Dashboard',
  'Selamat datang':'Welcome','Ringkasan':'Summary','Total Peminjaman':'Total Borrowings',
  'Total Booking':'Total Bookings','Peminjaman Menunggu':'Pending Borrowings','Peminjaman Disetujui':'Approved Borrowings',
  'Peminjaman Ditolak':'Rejected Borrowings','Peminjaman Hari Ini':'Today’s Borrowings',
  'Menunggu Persetujuan Anda':'Awaiting Your Approval','Perlu persetujuan Anda':'Awaiting your approval',
  'Jadwal terkonfirmasi':'Confirmed schedules','Semua status':'All statuses',
  'Pantau antrian persetujuan & jadwal penggunaan lab':'Monitor approval queue and laboratory schedules',
  'Persetujuan Peminjaman':'Borrowing Approvals','Antrian Persetujuan':'Approval Queue',
  'Tidak ada pengajuan yang menunggu persetujuan':'There are no requests awaiting approval',
  'Setujui Peminjaman':'Approve Borrowing','Tolak Peminjaman':'Reject Borrowing',
  'Laporan Penggunaan Lab':'Laboratory Usage Reports','Unggah Laporan':'Upload Report','Upload Laporan':'Upload Report',
  'Total Laporan':'Total Reports','Laporan terunggah':'Uploaded Reports','Borrowing Disetujui':'Approved Borrowings',
  'Tingkat Pelaporan':'Reporting Rate','Top Pelapor':'Top Report Submitters','Tren Bulanan Laporan':'Monthly Report Trend',
  'Laporan per Bulan':'Reports per Month','Laporan per Lab':'Reports per Laboratory',
  'Deskripsi Aktivitas':'Activity Description','Foto Sebelum':'Before Photo','Foto Sesudah':'After Photo',
  'Pilih foto':'Choose photo','Pilih file':'Choose file','Unggah':'Upload','Unggah Bukti':'Upload Evidence',
  'Notifikasi':'Notifications','Tandai Semua Dibaca':'Mark All as Read','Tandai Dibaca':'Mark as Read',
  'Tidak ada notifikasi baru':'No new notifications','Pengaturan':'Settings','Keluar':'Log out',
  'Daftar Lab':'Laboratories','Tambah Lab':'Add Laboratory','Tambah Lab Baru':'Add New Laboratory',
  'Edit Lab':'Edit Laboratory','Nama Laboratorium':'Laboratory Name','Lokasi':'Location','Kapasitas':'Capacity',
  'Fasilitas':'Facilities','Deskripsi':'Description','Status':'Status','Aktif':'Active','Nonaktif':'Inactive',
  'Kelola Pengguna':'Manage Users','Kelola User':'Manage Users','Tambah Pengguna':'Add User','Tambah User':'Add User',
  'Nama Lengkap':'Full Name','Email':'Email','Password':'Password','Konfirmasi Password':'Confirm Password',
  'Role':'Role','Peran':'Role','Siswa':'Student','Guru':'Teacher','Admin':'Administrator',
  'Cari pengguna...':'Search users...','Belum ada pengguna':'No users yet',
  'Riwayat Aktivitas Sistem':'System Activity Log','Riwayat aktivitas sistem':'System activity log',
  'Waktu':'Time','Pengguna':'User','Aksi':'Action','Entitas':'Entity','Alamat IP':'IP Address',
  'Sebelumnya':'Previous','Selanjutnya':'Next','Menampilkan':'Showing','dari':'of','data':'records',
  'Status Sistem':'System Status','Semua Sistem Normal':'All Systems Operational',
  'Ada Masalah pada Sistem':'System Issues Detected','Semua komponen berjalan dengan baik':'All components are running normally',
  'Beberapa komponen mengalami masalah':'Some components are experiencing issues',
  'Pengelolaan IP':'IP Management','Daftar IP':'IP List','Alamat IP':'IP Address',
  'Izinkan':'Allow','Blokir':'Block','Tambah IP':'Add IP Address','Hapus IP':'Remove IP Address',
  'Tentang SIPELAB-11':'About SIPELAB-11','Tentang Kami':'About Us','Cara Kerja':'How It Works',
  'Fitur Utama':'Key Features','Mulai Sekarang':'Get Started','Buat Akun':'Create Account',
  'Masuk ke sistem':'Sign in to the system','Selamat datang kembali':'Welcome back',
  'Masuk ke SIPELAB-11':'Sign in to SIPELAB-11','Masuk ke akun Anda':'Sign in to your account',
  'Belum punya akun?':'Don’t have an account?','Daftar sekarang':'Register now','Ingat saya':'Remember me',
  'Lupa password?':'Forgot password?','Daftar Akun':'Create Account','Lupa Password':'Forgot Password',
  'Verifikasi Email':'Verify Email','Verifikasi alamat email Anda':'Verify your email address',
  'Periksa email Anda':'Check your email','Kirim tautan reset password':'Send password reset link',
  'Password baru':'New Password','Ulangi Password':'Confirm Password','Buat password baru':'Create a new password',
  'Berhasil':'Success','Gagal':'Failed','Berhasil disimpan':'Saved successfully',
  'Data berhasil dihapus':'Data deleted successfully','Terjadi kesalahan. Silakan coba lagi.':'An error occurred. Please try again.',
  'Terjadi kesalahan jaringan. Periksa koneksi Anda.':'Network error. Please check your connection.',
  'Pilih tanggal':'Choose a date','Tanggal mulai':'Start date','Tanggal akhir':'End date',
  'Dari tanggal':'From date','Sampai tanggal':'To date','Semua Action':'All Actions','Semua Entity':'All Entities',
  'Reset':'Reset','Bersihkan':'Clear','Pencarian':'Search','Cari berdasarkan nama':'Search by name',
  'Pilih laboratorium':'Select a laboratory','— Pilih laboratorium —':'— Select a laboratory —',
  'Laboratorium tersedia pada jadwal ini':'The laboratory is available at this time',
  'Jadwal bentrok! Laboratorium sudah dipesan pada waktu ini.':'Schedule conflict! The laboratory is already booked at this time.',
  'Tanggal tidak boleh di masa lalu.':'The date cannot be in the past.',
  'Masukkan tanggal yang valid dengan format DD/MM/YYYY.':'Enter a valid date in DD/MM/YYYY format.',
  'Kapasitas laboratorium':'Laboratory capacity','Melebihi kapasitas laboratorium':'Exceeds laboratory capacity',
  'Lokasi tidak tersedia':'Location unavailable','Tips':'Tips',
  'Sistem otomatis memeriksa bentrok jadwal pada laboratorium dan tanggal yang sama.':'The system automatically checks for schedule conflicts in the same laboratory and date.',
})


Object.assign(uiTranslations, {
  'Kalender Borrowing':'Borrowing Calendar',
  'Lihat jadwal borrowing lab dalam bentuk kalender':'View laboratory borrowing schedules in calendar format',
  'Hari Ini':'Today','Legenda:':'Legend:','Minggu':'Sunday','Senin':'Monday','Selasa':'Tuesday','Rabu':'Wednesday','Kamis':'Thursday','Jumat':'Friday','Sabtu':'Saturday',
  'Persetujuan Borrowing':'Borrowing Approvals','Pemberitahuan terkait borrowing lab Anda':'Notifications about your laboratory borrowings',
  'Tandai Semua Dibaca':'Mark All as Read','Baca Semua':'Read All',
  'Semua notifikasi ditandai sudah dibaca.':'All notifications marked as read.',
  'Gagal menandai notifikasi.':'Failed to mark notifications as read.',
  'Manajemen akun admin, guru, dan siswa':'Manage administrator, teacher, and student accounts',
  'Tambah User':'Add User','Terdaftar':'Registered','Cari nama user/lab...':'Search user/laboratory name...',
  'Peminjaman Lab':'Laboratory Borrowing','Riwayat peminjaman lab Anda':'Your laboratory borrowing history',
  'Lihat dan kelola seluruh pengajuan peminjaman laboratorium':'View and manage all laboratory borrowing requests',
  'Tidak ada borrowing ditemukan':'No borrowings found','Belum ada borrowing':'No borrowings yet',
  'Borrowing berhasil dibatalkan.':'Borrowing cancelled successfully.',
  'Borrowing berhasil disetujui.':'Borrowing approved successfully.',
  'Borrowing berhasil ditolak.':'Borrowing rejected successfully.',
  'Semua Lab':'All Laboratories','Laboratorium':'Laboratory',
  'Bulan Ini':'This Month','Bulan Lalu':'Last Month','Perubahan Total':'Total Change',
  'Perubahan Disetujui':'Approval Change','vs bulan lalu':'vs last month',
  'Tren Bulanan':'Monthly Trend','total borrowing':'total borrowings',
  'Borrowing per Bulan (12 Bulan Terakhir)':'Borrowings per Month (Last 12 Months)',
  'Peminjaman per Bulan':'Borrowings per Month','Peminjaman per Lab':'Borrowings per Laboratory',
  'Total Peminjaman':'Total Borrowings','Total Pengguna':'Total Users','Total Laboratorium':'Total Laboratories',
  'Tingkat Persetujuan':'Approval Rate','Rata-rata Penggunaan':'Average Usage',
  'Manajemen Penggunaan Laboratorium':'Laboratory Usage Management',
  'Nama':'Name','Email':'Email','Role':'Role','Terdaftar':'Registered','Aksi':'Actions',
  'Membuat':'Created','Mengubah':'Updated','Menghapus':'Deleted','Menyetujui':'Approved','Menolak':'Rejected','Membatalkan':'Cancelled',
  'Riwayat aktivitas sistem':'System activity history','Menampilkan':'Showing','Sebelumnya':'Previous','Selanjutnya':'Next',
  'Tidak ada data audit log':'No audit log data available','Semua Action':'All Actions','Semua Entity':'All Entities',
  'Action':'Action','Entity':'Entity','Waktu':'Time','User':'User','IP Address':'IP Address',
  'Manajemen IP Address':'IP Address Management','Daftar alamat IP':'IP address list',
  'Tambah alamat IP':'Add IP Address','Alamat IP berhasil ditambahkan':'IP address added successfully',
  'Semua Sistem Normal':'All Systems Operational','Ada Masalah pada Sistem':'System Issues Detected',
  'Semua komponen berjalan dengan baik':'All components are running normally',
  'Beberapa komponen mengalami masalah':'Some components are experiencing issues',
  'Gagal memuat status sistem':'Failed to load system status',
  'Application':'Application','Database':'Database','Cache':'Cache','Storage':'Storage','Queue':'Queue','Mail':'Mail','Server':'Server',
  'Name':'Name','Version':'Version','Environment':'Environment','Debug':'Debug','Enabled':'Enabled','Disabled':'Disabled',
  'Driver':'Driver','Response Time':'Response Time','Error':'Error','rows':'rows','Writable':'Writable','Not Writable':'Not Writable',
  'PHP Version':'PHP Version','Memory Limit':'Memory Limit','Max Execution Time':'Max Execution Time',
  'Upload Max Filesize':'Maximum Upload File Size','Post Max Size':'Maximum POST Size',
  'Disk Free Space':'Free Disk Space','Disk Total Space':'Total Disk Space',
  'Daftar laboratorium':'Laboratory list','Tambah Laboratorium':'Add Laboratory','Edit Laboratorium':'Edit Laboratory',
  'Tidak ada laboratorium':'No laboratories available','Laboratorium berhasil ditambahkan':'Laboratory added successfully',
  'Laboratorium berhasil diperbarui':'Laboratory updated successfully','Laboratorium berhasil dihapus':'Laboratory deleted successfully',
  'Nama Laboratorium':'Laboratory Name','Kode Lab':'Laboratory Code','Lokasi':'Location','Kapasitas':'Capacity',
  'Fasilitas':'Facilities','Deskripsi':'Description','Status':'Status','Aktif':'Active','Tidak Aktif':'Inactive',
  'Laporan Penggunaan Laboratorium':'Laboratory Usage Reports','Upload Laporan':'Upload Report',
  'Foto Before':'Before Photo','Foto After':'After Photo','Before':'Before','After':'After',
  'Deskripsi Aktivitas':'Activity Description','Pilih foto sebelum':'Choose before photo','Pilih foto sesudah':'Choose after photo',
  'Minimal 1 file Before wajib diunggah.':'At least one Before photo is required.',
  'Minimal 1 file After wajib diunggah.':'At least one After photo is required.',
  'Deskripsi aktivitas wajib diisi.':'Activity description is required.',
  'Pilih borrowing':'Select a borrowing','Pilih peminjaman':'Select a borrowing',
  'Laporan berhasil diunggah':'Report uploaded successfully','Gagal mengunggah laporan':'Failed to upload report',
  'Lihat foto asli':'View original photo','Hapus laporan':'Delete report',
  'Login':'Sign in','Daftar':'Register','Daftar akun':'Create account',
  'Lupa kata sandi?':'Forgot password?','Lupa Password?':'Forgot Password?',
  'Masukkan email terdaftar':'Enter your registered email','Kirim Link Reset':'Send Reset Link',
  'Tautan reset password telah dikirim':'Password reset link has been sent',
  'Email berhasil diverifikasi':'Email verified successfully','Verifikasi email':'Email verification',
  'Kirim ulang email verifikasi':'Resend verification email','Periksa kotak masuk email Anda':'Check your email inbox',
  'Kembali ke Login':'Back to Sign In','Kembali ke Masuk':'Back to Sign In',
  'Halaman tidak ditemukan':'Page not found','Halaman yang Anda cari tidak tersedia.':'The page you are looking for is unavailable.',
  'Kembali ke Dashboard':'Back to Dashboard','Kembali ke Beranda':'Back to Home',
})


Object.assign(uiTranslations, {
  'cth: XI RPL 2':'e.g. Grade XI Software Engineering 2',
  'cth: Rekayasa Perangkat Lunak':'e.g. Software Engineering',
  'DD/MM/YYYY':'DD/MM/YYYY',
  'cth: Praktikum jaringan komputer':'e.g. Computer networking practice',
  'cth: Praktikum pemrograman dasar, kelas X IPA 1...':'e.g. Basic programming practice...',
  'Sistem otomatis memeriksa bentrok jadwal di lab yang sama pada tanggal yang sama.':'The system automatically checks for schedule conflicts in the same laboratory and date.',
  'Jam selesai harus setelah jam mulai.':'End time must be later than start time.',
})


Object.assign(uiTranslations, {
  'Tujuan:':'Purpose:',
  'Search':'Search',
  'Create':'Create',
  'Update':'Update',
  'Delete':'Delete',
  'Approve':'Approve',
  'Reject':'Reject',
  'Report':'Report',
  'Borrowing':'Borrowing',
  'Tidak ada data audit log':'No audit log data available',
  'Kelola IP yang diblokir':'Manage blocked IP addresses',
  'Tentang IP Blocking':'About IP Blocking',
  'Tidak ada IP yang diblokir':'No blocked IP addresses',
  'Semua IP diperbolehkan mengakses sistem':'All IP addresses are allowed to access the system',
  'Block IP Address':'Block IP Address',
  'Alasan (opsional)':'Reason (optional)',
  'Status komponen sistem':'System component status',
  '(kosongkan jika tidak ubah)':'(leave blank to keep unchanged)',
  'Email Terverifikasi!':'Email Verified!',
  'Manajemen Laboratorium':'Laboratory Management',
  'Penjadwalan & Borrowing':'Scheduling & Borrowing',
  'Persetujuan Penggunaan':'Usage Approval',
  'Monitoring Aktivitas':'Activity Monitoring',
  'Smart Lab Management':'Smart Lab Management',
  'Pilih status':'Select status',
  'Pilih role':'Select role',
  'Pilih pengguna':'Select user',
  'Tidak ada hasil':'No results found',
  'Coba ubah kata kunci pencarian':'Try changing your search keywords',
  'Konfirmasi':'Confirm',
  'Yakin ingin menghapus data ini?':'Are you sure you want to delete this item?',
  'Yakin ingin menghapus pengguna ini?':'Are you sure you want to delete this user?',
  'Yakin ingin menghapus laboratorium ini?':'Are you sure you want to delete this laboratory?',
  'Alasan penolakan wajib diisi.':'A rejection reason is required.',
  'Borrowing berhasil disetujui.':'Borrowing approved successfully.',
  'Borrowing berhasil ditolak.':'Borrowing rejected successfully.',
  'Gagal menyetujui borrowing.':'Failed to approve borrowing.',
  'Gagal menolak borrowing.':'Failed to reject borrowing.',
  'Gagal membatalkan borrowing.':'Failed to cancel borrowing.',
  'Notifikasi berhasil ditandai sudah dibaca.':'Notification marked as read.',
  'Semua notifikasi berhasil ditandai sudah dibaca.':'All notifications marked as read.',
  'Tidak ada notifikasi':'No notifications',
  'Tidak ada laporan':'No reports',
  'Tidak ada pengguna':'No users',
  'Tidak ada laboratorium':'No laboratories',
  'Pilih file laporan':'Choose report file',
  'File terlalu besar':'File is too large',
  'Format file tidak didukung':'File format is not supported',
  'Unggah Foto':'Upload Photo',
  'Hapus Foto':'Remove Photo',
  'Alasan':'Reason',
  'Aktivitas':'Activity',
  'Terakhir diperbarui':'Last updated',
  'Periksa kembali koneksi internet Anda.':'Please check your internet connection.',
})


Object.assign(uiTranslations, {
  'Jam':'Time',
  'Tanggal':'Date',
  'Waktu':'Time',
  'Keterangan':'Description',
  'Nama Lab':'Laboratory Name',
  'Kapasitas':'Capacity',
  'Jumlah Peserta':'Number of Participants',
  'Tujuan Penggunaan':'Purpose of Use',
  'Catatan':'Notes',
  'Catatan / Keperluan':'Notes / Requirements',
  'Cari nama atau email...':'Search name or email...',
  'Cari nama user/lab...':'Search user/laboratory name...',
  'Cari borrowing...':'Search borrowings...',
  'Cari laporan...':'Search reports...',
  'Pilih Lab':'Select Laboratory',
  'Pilih laboratorium':'Select a laboratory',
  'Semua':'All',
  'Semua Status':'All Statuses',
  'Semua Lab':'All Laboratories',
  'Belum ada data':'No data yet',
  'Belum ada data penggunaan':'No usage data yet',
  'Tidak ada data penggunaan.':'No usage data available.',
  'Gagal memuat data.':'Failed to load data.',
  'Gagal memuat borrowing.':'Failed to load borrowings.',
  'Gagal memuat laporan.':'Failed to load reports.',
  'Gagal memuat daftar laboratorium.':'Failed to load the laboratory list.',
  'Gagal memuat pengguna.':'Failed to load users.',
  'Data berhasil disimpan.':'Data saved successfully.',
  'Data berhasil diperbarui.':'Data updated successfully.',
  'Data berhasil dihapus.':'Data deleted successfully.',
  'Berhasil disimpan.':'Saved successfully.',
  'Berhasil diperbarui.':'Updated successfully.',
  'Berhasil dihapus.':'Deleted successfully.',
  'Terjadi kesalahan.':'An error occurred.',
  'Terjadi kesalahan saat memuat data.':'An error occurred while loading data.',
  'Tidak dapat menghubungi server.':'Unable to reach the server.',
  'Kembali':'Back',
  'Lanjut':'Next',
  'Sebelumnya':'Previous',
  'Selanjutnya':'Next',
  'Menampilkan':'Showing',
  'dari':'of',
  'data':'records',
  'Pilih tanggal':'Choose a date',
  'Tanggal mulai':'Start date',
  'Tanggal akhir':'End date',
  'Dari tanggal':'From date',
  'Sampai tanggal':'To date',
  'Cari':'Search',
  'Cari...':'Search...',
  'Cari berdasarkan nama':'Search by name',
  'Filter':'Filter',
  'Reset Filter':'Reset Filter',
  'Terapkan':'Apply',
  'Bersihkan':'Clear',
  'Unduh':'Download',
  'Ekspor':'Export',
  'Cetak':'Print',
  'Tutup':'Close',
  'Simpan':'Save',
  'Simpan Perubahan':'Save Changes',
  'Batal':'Cancel',
  'Hapus':'Delete',
  'Edit':'Edit',
  'Detail':'Details',
  'Aksi':'Actions',
  'Status':'Status',
  'Nama':'Name',
  'Email':'Email',
  'Role':'Role',
  'Pengguna':'User',
  'Admin':'Administrator',
  'Guru':'Teacher',
  'Siswa':'Student',
  'Kelas':'Class',
  'Jurusan':'Major',
  'Lokasi':'Location',
  'Deskripsi':'Description',
  'Fasilitas':'Facilities',
  'Aktif':'Active',
  'Tidak Aktif':'Inactive',
  'Tersedia':'Available',
  'Tidak tersedia':'Unavailable',
  'Menunggu':'Pending',
  'Disetujui':'Approved',
  'Ditolak':'Rejected',
  'Dibatalkan':'Cancelled',
  'Selesai':'Completed',
  'Peminjaman':'Borrowing',
  'Booking':'Booking',
  'Laboratorium':'Laboratory',
  'Laporan':'Report',
  'Notifikasi':'Notifications',
  'Beranda':'Home',
  'Tentang':'About',
  'Masuk':'Sign In',
  'Daftar':'Register',
  'Keluar':'Log out',
})

function LanguageDomTranslator({ language }) {
  useEffect(() => {
    if (typeof document === 'undefined' || import.meta.env.MODE === 'test' || import.meta.env.VITEST) return
    const translate = (root) => {
      if (!root || language !== 'en') return
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
      let node
      while ((node = walker.nextNode())) {
        if (!node.nodeValue.trim()) continue
        const current = node.nodeValue
        const previous = originalTextNodes.get(node)
        const original = previous && current === previous.translated ? previous.source : current
        const key = original.trim()
        if (uiTranslations[key]) {
          const translated = original.replace(key, uiTranslations[key])
          originalTextNodes.set(node, { source: original, translated })
          if (current !== translated) node.nodeValue = translated
        } else if (previous && current !== previous.translated) {
          originalTextNodes.set(node, { source: current, translated: current })
        }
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
      while ((node = walker.nextNode())) { const previous = originalTextNodes.get(node); if (previous && node.nodeValue === previous.translated) node.nodeValue = previous.source }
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
