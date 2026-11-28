/* ==========================================================================
   HRIS Enterprise Core Logic (/app.js)
   ========================================================================== */

// ==================== MASTER DATA & CORE STATE ====================
let roleDisplayNames = {
    hr_admin: 'Admin HR',
    employee: 'Karyawan'
};

let employeeStatusesData = [
    { id: 'stat-probation', name: 'Probation', color: 'amber' },
    { id: 'stat-pkwt', name: 'PKWT', color: 'blue' },
    { id: 'stat-pkwtt', name: 'PKWTT', color: 'emerald' },
    { id: 'stat-daily', name: 'Daily Worker', color: 'slate' },
    { id: 'stat-magang', name: 'Magang', color: 'indigo' },
    { id: 'stat-freelance', name: 'Freelance', color: 'rose' }
];

let salaryRangesData = [
    { id: 'sal-staff', level: 'Staff', min: 5500000, max: 8500000 },
    { id: 'sal-spv', level: 'Supervisor', min: 8500000, max: 12500000 },
    { id: 'sal-mgr', level: 'Manager', min: 12500000, max: 22000000 },
    { id: 'sal-head', level: 'Head / Director', min: 22000000, max: 45000000 }
];

let employeesData = [
    {
        nik: 'EMP-2026-001',
        name: 'Eliana',
        email: 'eliana@hris.co.id',
        phone: '0812-8800-1001',
        address: 'Jakarta Selatan',
        joinDate: '2023-03-01',
        role: 'Admin HR',
        division: 'Human Resources',
        appRole: 'hr_admin',
        password: '12345',
        employmentStatus: 'PKWTT',
        jobLevel: 'Manager',
        salary: 16750000,
        photo: null,
        shiftId: 'shift-regular',
        leaveBalance: 12,
        todayStatus: 'Belum Absen',
        todayCheckIn: '-'
    },
    {
        nik: 'EMP-2026-002',
        name: 'Riyanti',
        email: 'riyanti@hris.co.id',
        phone: '0812-8800-1002',
        address: 'Jakarta Pusat',
        joinDate: '2024-01-15',
        role: 'Admin HR',
        division: 'Human Resources',
        appRole: 'hr_admin',
        password: '12345',
        employmentStatus: 'PKWTT',
        jobLevel: 'Supervisor',
        salary: 11000000,
        photo: null,
        shiftId: 'shift-regular',
        leaveBalance: 12,
        todayStatus: 'Belum Absen',
        todayCheckIn: '-'
    },
    {
        nik: 'EMP-2026-003',
        name: 'Taufik',
        email: 'taufik@hris.co.id',
        phone: '0813-7700-2003',
        address: 'Bekasi Barat',
        joinDate: '2026-06-01',
        role: 'Staff Operasional',
        division: 'Operasional',
        appRole: 'employee',
        password: '12345',
        employmentStatus: 'PKWT',
        jobLevel: 'Staff',
        salary: 7000000,
        photo: null,
        shiftId: 'shift-morning',
        leaveBalance: 12,
        todayStatus: 'Belum Absen',
        todayCheckIn: '-'
    }
];

let shiftsData = [
    { id: 'shift-regular', name: 'Office Regular', start: '09:00', end: '18:00', breakMinutes: 60, lateTolerance: 10 },
    { id: 'shift-morning', name: 'Morning Shift', start: '08:00', end: '17:00', breakMinutes: 60, lateTolerance: 10 },
    { id: 'shift-oncall', name: 'On-call shift', start: '09:00', end: '13:00', breakMinutes: 30, lateTolerance: 15 }
];

// Workdays & Indonesian National Holidays (SKB 2026)
let workdaysConfig = [
    { day: 1, label: 'Senin', active: true },
    { day: 2, label: 'Selasa', active: true },
    { day: 3, label: 'Rabu', active: true },
    { day: 4, label: 'Kamis', active: true },
    { day: 5, label: 'Jumat', active: true },
    { day: 6, label: 'Sabtu', active: false },
    { day: 0, label: 'Minggu', active: false }
];

let autoGovHoliday = true;

const GOVERNMENT_HOLIDAYS_2026 = [
    { id: 'hol-1', date: '2026-01-01', name: 'Tahun Baru 2026 Masehi', type: 'Libur Nasional', source: 'Pemerintah RI' },
    { id: 'hol-2', date: '2026-01-16', name: 'Isra Mikraj Nabi Muhammad SAW', type: 'Libur Nasional', source: 'Pemerintah RI' },
    { id: 'hol-3', date: '2026-02-17', name: 'Tahun Baru Imlek 2577 Kongzili', type: 'Libur Nasional', source: 'Pemerintah RI' },
    { id: 'hol-4', date: '2026-03-19', name: 'Hari Suci Nyepi (Tahun Baru Saka 1948)', type: 'Libur Nasional', source: 'Pemerintah RI' },
    { id: 'hol-5', date: '2026-03-20', name: 'Cuti Bersama Idul Fitri 1447 H', type: 'Cuti Bersama', source: 'Pemerintah RI' },
    { id: 'hol-6', date: '2026-03-21', name: 'Hari Raya Idul Fitri 1447 Hijriah', type: 'Libur Nasional', source: 'Pemerintah RI' },
    { id: 'hol-7', date: '2026-03-22', name: 'Hari Raya Idul Fitri 1447 Hijriah', type: 'Libur Nasional', source: 'Pemerintah RI' },
    { id: 'hol-8', date: '2026-03-23', name: 'Cuti Bersama Idul Fitri 1447 H', type: 'Cuti Bersama', source: 'Pemerintah RI' },
    { id: 'hol-9', date: '2026-04-03', name: 'Wafat Yesus Kristus', type: 'Libur Nasional', source: 'Pemerintah RI' },
    { id: 'hol-10', date: '2026-05-01', name: 'Hari Buruh Internasional', type: 'Libur Nasional', source: 'Pemerintah RI' },
    { id: 'hol-11', date: '2026-05-14', name: 'Kenaikan Yesus Kristus', type: 'Libur Nasional', source: 'Pemerintah RI' },
    { id: 'hol-12', date: '2026-05-27', name: 'Hari Raya Idul Adha 1447 Hijriah', type: 'Libur Nasional', source: 'Pemerintah RI' },
    { id: 'hol-13', date: '2026-05-31', name: 'Hari Raya Waisak 2570 BE', type: 'Libur Nasional', source: 'Pemerintah RI' },
    { id: 'hol-14', date: '2026-06-01', name: 'Hari Lahir Pancasila', type: 'Libur Nasional', source: 'Pemerintah RI' },
    { id: 'hol-15', date: '2026-06-16', name: '1 Muharam Tahun Baru Islam 1448 H', type: 'Libur Nasional', source: 'Pemerintah RI' },
    { id: 'hol-16', date: '2026-08-17', name: 'Hari Kemerdekaan Republik Indonesia', type: 'Libur Nasional', source: 'Pemerintah RI' },
    { id: 'hol-17', date: '2026-08-25', name: 'Maulid Nabi Muhammad SAW', type: 'Libur Nasional', source: 'Pemerintah RI' },
    { id: 'hol-18', date: '2026-12-25', name: 'Hari Raya Natal', type: 'Libur Nasional', source: 'Pemerintah RI' }
];

let holidaysData = [...GOVERNMENT_HOLIDAYS_2026];

// Government Statutory Leave Policies (UU Ketenagakerjaan / UU Cipta Kerja / UU KIA)
const GOVERNMENT_LEAVE_TYPES = [
    { name: 'Cuti Tahunan', defaultDays: 1, deductsQuota: true, rule: 'Hak cuti tahunan 12 hari kerja/tahun (UU Ketenagakerjaan Pasal 79).' },
    { name: 'Cuti Sakit', defaultDays: 1, deductsQuota: false, rule: 'Istirahat sakit dengan keterangan dokter tetap dibayar penuh (Pasal 93).' },
    { name: 'Cuti Haid', defaultDays: 2, deductsQuota: false, rule: 'Hak pekerja wanita tidak bekerja pada hari ke-1 & ke-2 masa haid (Pasal 81).' },
    { name: 'Cuti Melahirkan', defaultDays: 90, deductsQuota: false, rule: 'Istirahat 3 bulan sebelum & sesudah melahirkan (UU KIA & Pasal 82).' },
    { name: 'Cuti Keguguran', defaultDays: 45, deductsQuota: false, rule: 'Istirahat 1,5 bulan / sesuai surat keterangan dokter kandungan (Pasal 82).' },
    { name: 'Cuti Menikah', defaultDays: 3, deductsQuota: false, rule: 'Cuti penting karyawan menikah dibayar 3 hari (Pasal 93 ayat 4).' },
    { name: 'Cuti Menikahkan Anak', defaultDays: 2, deductsQuota: false, rule: 'Hak cuti penting menikahkan anak dibayar 2 hari (Pasal 93 ayat 4).' },
    { name: 'Cuti Mengkhitankan / Membaptis Anak', defaultDays: 2, deductsQuota: false, rule: 'Hak cuti penting mengkhitankan/membaptis anak 2 hari (Pasal 93 ayat 4).' },
    { name: 'Cuti Istri Melahirkan / Keguguran', defaultDays: 2, deductsQuota: false, rule: 'Hak cuti pendampingan istri melahirkan/keguguran 2 hari (Pasal 93 ayat 4).' },
    { name: 'Cuti Keluarga Inti Meninggal', defaultDays: 2, deductsQuota: false, rule: 'Suami/istri, orang tua/mertua, anak/menantu meninggal 2 hari (Pasal 93 ayat 4).' },
    { name: 'Cuti Keluarga Serumah Meninggal', defaultDays: 1, deductsQuota: false, rule: 'Anggota keluarga dalam satu rumah meninggal dunia 1 hari (Pasal 93 ayat 4).' },
    { name: 'Cuti Ibadah Keagamaan', defaultDays: 30, deductsQuota: false, rule: 'Menunaikan kewajiban ibadah agama (1 kali selama bekerja).' }
];

// Configurable Custom Permission Types (Add / Edit / Delete)
let permissionTypesData = [
    { id: 'perm-1', name: 'Izin Terlambat', maxDays: 1, needDoc: false },
    { id: 'perm-2', name: 'Izin Pulang Cepat', maxDays: 1, needDoc: false },
    { id: 'perm-3', name: 'Izin Keperluan Mendesak', maxDays: 2, needDoc: false },
    { id: 'perm-4', name: 'Izin Dinas Luar / Client Visit', maxDays: 5, needDoc: true }
];

// Recruitment Candidates Pipeline
const RECRUITMENT_STAGES = ['Screening', 'HR Interview', 'User Interview', 'Offering', 'Approval', 'Hired', 'Rejected'];
let recruitmentCandidatesData = [
    {
        id: 'CND-001',
        name: 'Nadia Kusuma',
        email: 'nadia.kusuma@mail.com',
        position: 'HR Generalist',
        division: 'Human Resources',
        jobLevel: 'Supervisor',
        expectedSalary: 10500000,
        stage: 'Approval',
        notes: 'Pengalaman 4 tahun di HR Ops & Recruitment, lolos User Interview dengan nilai 90/100.',
        currentLevel: 1,
        totalLevels: 2,
        chain: [
            { level: 1, approverName: 'Riyanti', status: 'Pending', time: '-' },
            { level: 2, approverName: 'Eliana', status: 'Waiting', time: '-' }
        ],
        convertedToEmployee: false
    },
    {
        id: 'CND-002',
        name: 'Dimas Pratama',
        email: 'dimas.pratama@mail.com',
        position: 'Operations Coordinator',
        division: 'Operasional',
        jobLevel: 'Staff',
        expectedSalary: 7200000,
        stage: 'HR Interview',
        notes: 'Kandidat kuat untuk jadwal shift pagi, komunikasi sangat baik.',
        currentLevel: 1,
        totalLevels: 2,
        chain: [],
        convertedToEmployee: false
    }
];

// Onboarding & Offboarding Processes + Document Templates
const DOCUMENT_TEMPLATES = {
    onboarding: [
        {
            id: 'tpl-pkwt',
            title: 'Perjanjian Kerja Karyawan (PKWT / PKWTT)',
            body: 'PIHAK PERTAMA (Perusahaan) dan PIHAK KEDUA (Karyawan) sepakat melaksanakan hubungan kerja sesuai jabatan, hak gaji, jadwal shift, dan peraturan perusahaan yang berlaku serta mematuhi kode etik kerja.'
        },
        {
            id: 'tpl-nda',
            title: 'Pakta Integritas & Perjanjian Kerahasiaan (NDA)',
            body: 'Karyawan menyatakan kesediaan menjaga kerahasiaan data perusahaan, informasi pelanggan, sistem HRIS, serta tidak menyalahgunakan aset maupun akses internal selama dan setelah masa kerja.'
        },
        {
            id: 'tpl-asset-in',
            title: 'Berita Acara Serah Terima Aset Kerja',
            body: 'Menyatakan bahwa karyawan telah menerima perlengkapan kerja berupa ID Card, akses akun email perusahaan, serta perangkat kerja dalam kondisi baik untuk menunjang operasional harian.'
        }
    ],
    offboarding: [
        {
            id: 'tpl-handover',
            title: 'Berita Acara Serah Terima Pekerjaan & Pengembalian Aset',
            body: 'Karyawan menyatakan telah menyelesaikan serah terima seluruh tanggung jawab pekerjaan kepada tim terkait dan mengembalikan seluruh inventaris perusahaan (Laptop, ID Card, Kunci Akses) dalam kondisi lengkap.'
        },
        {
            id: 'tpl-exit',
            title: 'Formulir Exit Interview & Clearance Akhir',
            body: 'Menyatakan bahwa proses exit interview telah dilaksanakan bersama Tim HR, seluruh kewajiban administrasi telah diselesaikan, dan hak penyelesaian kompensasi akhir telah diverifikasi.'
        }
    ]
};

let lifecycleViewType = 'onboarding';
let lifecycleProcessesData = [
    {
        id: 'LC-001',
        type: 'onboarding',
        employeeName: 'Taufik',
        employeeNik: 'EMP-2026-003',
        role: 'Staff Operasional',
        effectiveDate: '2026-06-01',
        pic: 'Eliana',
        checklist: [
            { label: 'Verifikasi dokumen KTP, NPWP, Ijazah & Rekening Bank', done: true },
            { label: 'Penandatanganan Kontrak Kerja & NDA', done: false },
            { label: 'Pembuatan akun Email & HRIS Live Attendance', done: true },
            { label: 'Serah terima ID Card & perlengkapan kerja', done: true },
            { label: 'Orientasi budaya perusahaan & pengenalan shift', done: false }
        ],
        signedDocs: []
    },
    {
        id: 'LC-002',
        type: 'offboarding',
        employeeName: 'Bima Wijaya (Alumni)',
        employeeNik: 'EMP-2024-019',
        role: 'Operasional',
        effectiveDate: '2026-11-30',
        pic: 'Riyanti',
        checklist: [
            { label: 'Penerimaan surat pengunduran diri / persetujuan akhir', done: true },
            { label: 'Serah terima tugas & dokumentasi pekerjaan (Handover)', done: true },
            { label: 'Pengembalian laptop, akses pintu & ID Card', done: false },
            { label: 'Penonaktifan akun email & akses sistem', done: false },
            { label: 'Exit Interview & penandatanganan form clearance', done: false }
        ],
        signedDocs: []
    }
];

let liveAttendanceConfig = {
    selfieRequired: true,
    noteMandatory: false,
    faceRecognition: true,
    strictFace: true,
    maskFace: false,
    livenessDetection: true,
    unusualGps: true,
    breakAlert: false
};

let approvalHierarchies = {
    timeoff: [
        { level: 1, approverName: 'Riyanti', approverTitle: 'Admin HR (Level 1 Review)' },
        { level: 2, approverName: 'Eliana', approverTitle: 'Admin HR (Final Approval)' }
    ],
    reimbursement: [
        { level: 1, approverName: 'Riyanti', approverTitle: 'Review Klaim (Level 1)' },
        { level: 2, approverName: 'Eliana', approverTitle: 'Final Approval HR & Finance' }
    ],
    recruitment: [
        { level: 1, approverName: 'Riyanti', approverTitle: 'HR Review (Level 1)' },
        { level: 2, approverName: 'Eliana', approverTitle: 'Final Hiring Approval' }
    ],
    attendance_correction: [
        { level: 1, approverName: 'Eliana', approverTitle: 'Admin HR (Final Approval)' }
    ]
};

let announcementsData = [
    {
        id: 'ANN-001',
        title: 'Kebijakan Live Attendance & Istirahat Terjadwal',
        content: 'Seluruh karyawan wajib melakukan Clock In/Out melalui Live Attendance disertai foto selfie dan mencatat jam istirahat menggunakan fitur Slide to start break / Slide to end break.',
        category: 'HR Policy',
        targetType: 'all',
        targetCriteria: 'Semua Karyawan',
        formLink: 'live_attendance',
        attachmentName: 'Panduan_Live_Attendance_2026.pdf',
        authorName: 'Eliana',
        authorRole: 'Admin HR',
        createdAt: '27 Nov 2026, 08:30'
    },
    {
        id: 'ANN-002',
        title: 'Periode Klaim Benefit Reimbursement November',
        content: 'Pengajuan klaim Medical, Transport, dan Operational untuk periode November dapat diajukan melalui menu Benefit Reimbursement sebelum tanggal 30.',
        category: 'Payroll',
        targetType: 'all',
        targetCriteria: 'Semua Karyawan',
        formLink: 'reimbursement',
        attachmentName: '',
        authorName: 'Riyanti',
        authorRole: 'Admin HR',
        createdAt: '25 Nov 2026, 10:15'
    }
];

let reimbursementBalances = [
    { id: 'medical', name: 'Medical Claim', available: 10000000, limit: 10000000, primary: true },
    { id: 'transport', name: 'Transport & Meal', available: 1500000, limit: 1500000, primary: true },
    { id: 'operational', name: 'Operational & Internet', available: 750000, limit: 750000, primary: true },
    { id: 'dental', name: 'Dental & Optical', available: 2500000, limit: 2500000, primary: false }
];

let reimbursementRequests = [
    {
        id: 'RMB-2026-01',
        employeeName: 'Taufik',
        employeeNik: 'EMP-2026-003',
        category: 'Medical Claim',
        amount: 350000,
        date: '2026-11-24',
        submittedAt: '24 Nov 2026, 18:42',
        desc: 'Konsultasi dokter umum & vitamin',
        receiptName: 'struk_klinik.jpg',
        status: 'Approved',
        currentLevel: 2,
        totalLevels: 2,
        chain: [
            { level: 1, approverName: 'Riyanti', status: 'Approved', time: '24 Nov 2026, 19:00' },
            { level: 2, approverName: 'Eliana', status: 'Approved', time: '25 Nov 2026, 09:10' }
        ]
    },
    {
        id: 'RMB-2026-02',
        employeeName: 'Taufik',
        employeeNik: 'EMP-2026-003',
        category: 'Transport & Meal',
        amount: 150000,
        date: '2026-11-26',
        submittedAt: '26 Nov 2026, 17:42',
        desc: 'Transportasi kunjungan klien lapangan',
        receiptName: 'invoice_transport.pdf',
        status: 'Pending',
        currentLevel: 1,
        totalLevels: 2,
        chain: [
            { level: 1, approverName: 'Riyanti', status: 'Pending', time: '-' },
            { level: 2, approverName: 'Eliana', status: 'Waiting', time: '-' }
        ]
    }
];

let attendanceLogs = [
    {
        id: 1,
        employeeName: 'Taufik',
        date: '26 Nov 2026',
        isoDate: '2026-11-26',
        clockIn: '08:02',
        startBreak: '12:00',
        endBreak: '12:55',
        clockOut: '17:08',
        location: 'WFO - Kantor Pusat',
        coords: '-6.17539, 106.82715',
        status: 'Tepat Waktu',
        note: 'Hadir normal',
        selfie: null,
        faceAccuracy: '100%',
        livenessAccuracy: '100%'
    }
];

let liveActivityFeed = [];

let timeOffRequests = [
    {
        id: 'TO-101',
        employeeName: 'Taufik',
        employeeNik: 'EMP-2026-003',
        type: 'Cuti Tahunan',
        startDate: '2026-12-02',
        days: 1,
        reason: 'Keperluan keluarga di luar kota',
        status: 'Pending',
        currentLevel: 1,
        totalLevels: 2,
        chain: [
            { level: 1, approverName: 'Riyanti', status: 'Pending', time: '-' },
            { level: 2, approverName: 'Eliana', status: 'Waiting', time: '-' }
        ]
    }
];

let rolePermissions = {
    employee: ['dashboard', 'live_attendance', 'attendance', 'timeoff', 'reimbursement', 'employees', 'lifecycle', 'payroll'],
    hr_admin: ['dashboard', 'live_attendance', 'attendance', 'timeoff', 'reimbursement', 'employees', 'recruitment', 'lifecycle', 'reports', 'payroll', 'settings']
};

let dashboardWidgetPermissions = {
    employee: ['shortcut', 'analytics', 'announcements', 'leave'],
    hr_admin: ['shortcut', 'analytics', 'announcements', 'leave']
};

const ALL_MODULES = [
    { id: 'dashboard', label: 'Dashboard (Home)', desc: 'Ringkasan HR, shortcut, grafik, dan pengumuman.' },
    { id: 'live_attendance', label: 'Live Attendance', desc: 'Absensi Clock In/Out selfie & slider istirahat.' },
    { id: 'attendance', label: 'Log Kehadiran', desc: 'Riwayat log masuk, istirahat, pulang, & lokasi.' },
    { id: 'timeoff', label: 'Cuti & Izin', desc: 'Pengajuan cuti aturan pemerintah, izin, & approval.' },
    { id: 'reimbursement', label: 'Reimbursement', desc: 'Saldo benefit dan pengajuan klaim reimbursement.' },
    { id: 'employees', label: 'Direktori Karyawan', desc: 'Data karyawan lengkap, foto, gaji, & Excel.' },
    { id: 'recruitment', label: 'Recruitment Progress', desc: 'Proses selection kandidat hingga approval.' },
    { id: 'lifecycle', label: 'Onboarding & Offboarding', desc: 'Ceklist orientasi, exit, & tanda tangan form.' },
    { id: 'reports', label: 'Laporan Excel', desc: 'Rekapitulasi laporan HR multi-sheet .xlsx.' },
    { id: 'payroll', label: 'Slip Gaji', desc: 'Rincian gaji elektronik bulanan.' },
    { id: 'settings', label: 'Pengaturan HR', desc: 'Shift, Libur, Status, Salary, Izin, Hirarki, & ACL.' }
];

const DASHBOARD_WIDGETS = [
    { id: 'shortcut', label: 'Shortcut & Jam Server' },
    { id: 'analytics', label: '4 Kartu Grafik Analytics' },
    { id: 'announcements', label: 'Feed Announcement & Tasks' },
    { id: 'leave', label: "Saldo Cuti & Who's Off" }
];

let currentUser = null;
let currentRole = 'hr_admin';
let currentTab = 'dashboard';
let currentSettingsSubtab = 'shifts';
let showMoreBalances = false;
let pendingEmpPhotoDataUrl = null;
let pendingDeleteAction = null;
let activeSignatureProcessId = null;
let sigPadDrawing = false;
let sigPadHasStroke = false;

// Today's live attendance session state
let todaySession = {
    clockedIn: false,
    clockedOut: false,
    onBreak: false,
    clockInTime: '--:--',
    breakStartTime: '--:--',
    breakEndTime: '--:--',
    clockOutTime: '--:--',
    breakStartedAtMs: null,
    breakTimerInterval: null
};

// Camera & Modal state
let pendingAttendanceAction = 'Clock In';
let webcamStream = null;
let capturedSelfieDataUrl = null;

// GPS & Map state
let geofenceConfig = { lat: -6.175392, lng: 106.827153, radiusMeters: 500, strictRadius: true };
let deviceLocation = { lat: -6.175392, lng: 106.827153, accuracy: 15, detected: false, distanceMeters: 0 };
let dashboardMap = null;
let officeMarker = null;
let officeCircle = null;
let deviceMarker = null;

window.employeesData = employeesData;
window.attendanceLogs = attendanceLogs;
window.timeOffRequests = timeOffRequests;

// ==================== HELPERS ====================
function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const palette = {
        success: 'bg-emerald-600 text-white border-emerald-700',
        error: 'bg-rose-600 text-white border-rose-700',
        warning: 'bg-amber-500 text-white border-amber-600',
        info: 'bg-slate-900 text-white border-slate-800'
    };
    const iconMap = {
        success: 'fa-circle-check',
        error: 'fa-circle-exclamation',
        warning: 'fa-triangle-exclamation',
        info: 'fa-circle-info'
    };

    const toast = document.createElement('div');
    toast.className = `pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl shadow-xl border text-xs font-semibold transition-all duration-300 ${palette[type] || palette.info}`;
    toast.innerHTML = `<i class="fa-solid ${iconMap[type] || iconMap.info} text-sm"></i><span class="flex-1">${escapeHtml(message)}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-8px)';
        setTimeout(() => toast.remove(), 300);
    }, 3400);
}
window.showToast = showToast;

function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function formatRupiah(num) {
    return 'Rp ' + Number(num || 0).toLocaleString('id-ID');
}

function getInitials(name) {
    return (name || 'US').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}

function getTimeHHMM(date = new Date()) {
    return date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false }).replace('.', ':');
}

function getTimeHHMMSS(date = new Date()) {
    return date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).replace(/\./g, ':');
}

function getShortDate(date = new Date()) {
    return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

function getLongDateID(date = new Date()) {
    return date.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

function getUserShift(user = currentUser) {
    const shiftId = user?.shiftId || 'shift-regular';
    return shiftsData.find(s => s.id === shiftId) || shiftsData[0];
}

function getRoleDisplayName(roleKey) {
    return roleDisplayNames[roleKey] || (roleKey === 'hr_admin' ? 'Admin HR' : 'Karyawan');
}

function haversineDistance(lat1, lon1, lat2, lon2) {
    const R = 6371000;
    const toRad = d => (d * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

function getSalaryRangeCheck(level, salary) {
    const range = salaryRangesData.find(r => r.level === level);
    if (!range) return { range: null, status: 'none', label: 'Belum ada standar range gaji untuk level ini.' };
    const sal = Number(salary || 0);
    const baseText = `Rekomendasi ${level}: ${formatRupiah(range.min)} - ${formatRupiah(range.max)}`;
    if (!sal) return { range, status: 'info', label: baseText };
    if (sal < range.min) return { range, status: 'low', label: `${baseText} (Di bawah standar minimal)` };
    if (sal > range.max) return { range, status: 'high', label: `${baseText} (Di atas batas maksimal)` };
    return { range, status: 'ok', label: `${baseText} ✓ Sesuai Standar` };
}

function openDeleteConfirm(message, onConfirm) {
    pendingDeleteAction = onConfirm;
    const msgEl = document.getElementById('delete-confirm-msg');
    if (msgEl) msgEl.textContent = message;
    document.getElementById('delete-confirm-modal')?.classList.remove('hidden');
}

function closeDeleteConfirm() {
    pendingDeleteAction = null;
    document.getElementById('delete-confirm-modal')?.classList.add('hidden');
}

function executePendingDelete() {
    if (typeof pendingDeleteAction === 'function') pendingDeleteAction();
    closeDeleteConfirm();
}

// ==================== AUTH & ROLE MANAGEMENT ====================
function toggleLoginPassword() {
    const input = document.getElementById('login-password');
    const icon = document.getElementById('login-eye-icon');
    if (!input || !icon) return;
    if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fa-regular fa-eye-slash text-sm';
    } else {
        input.type = 'password';
        icon.className = 'fa-regular fa-eye text-sm';
    }
}

function handleLoginSubmit(e) {
    e.preventDefault();
    const rawUser = (document.getElementById('login-username')?.value || '').trim().toLowerCase();
    const rawPass = document.getElementById('login-password')?.value || '';

    const found = employeesData.find(emp =>
        emp.name.toLowerCase() === rawUser ||
        emp.email.toLowerCase() === rawUser ||
        emp.nik.toLowerCase() === rawUser
    );

    if (!found || found.password !== rawPass) {
        showToast('Username/NIK atau password tidak valid. Gunakan password standar 12345.', 'error');
        return;
    }

    currentUser = found;
    currentRole = found.appRole;

    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('app-wrapper').classList.remove('hidden');

    syncRoleDisplayNamesUI();
    syncUserUI();
    applyRolePermissions();
    const allowed = rolePermissions[currentRole] || [];
    switchTab(allowed[0] || 'live_attendance');
    renderAllViews();
    showToast(`Selamat datang, ${found.name}!`, 'success');
}

function handleLogout() {
    currentUser = null;
    stopWebcam();
    if (todaySession.breakTimerInterval) {
        clearInterval(todaySession.breakTimerInterval);
        todaySession.breakTimerInterval = null;
    }
    document.getElementById('app-wrapper').classList.add('hidden');
    document.getElementById('login-screen').classList.remove('hidden');
    document.getElementById('login-password').value = '';
    showToast('Anda telah keluar dari sistem.', 'info');
}

function syncRoleDisplayNamesUI() {
    const hrLabel = getRoleDisplayName('hr_admin');
    const empLabel = getRoleDisplayName('employee');

    ['role-switcher-desktop', 'role-switcher-mobile', 'acl-role-selector', 'emp-form-approle'].forEach(id => {
        const sel = document.getElementById(id);
        if (!sel) return;
        Array.from(sel.options).forEach(opt => {
            if (opt.value === 'hr_admin') opt.textContent = id === 'acl-role-selector' ? `${hrLabel} (Full Access)` : hrLabel;
            if (opt.value === 'employee') opt.textContent = empLabel;
        });
    });

    const hrInput = document.getElementById('role-name-hr_admin');
    const empInput = document.getElementById('role-name-employee');
    if (hrInput) hrInput.value = hrLabel;
    if (empInput) empInput.value = empLabel;
}

function saveRoleDisplayNames() {
    const hrVal = (document.getElementById('role-name-hr_admin')?.value || '').trim();
    const empVal = (document.getElementById('role-name-employee')?.value || '').trim();
    if (hrVal) roleDisplayNames.hr_admin = hrVal;
    if (empVal) roleDisplayNames.employee = empVal;

    syncRoleDisplayNamesUI();
    syncUserUI();
    renderEmployees();
    showToast('Nama hak akses berhasil diperbarui!', 'success');
}

function syncUserUI() {
    if (!currentUser) return;
    const initials = getInitials(currentUser.name);

    const avatarEl = document.getElementById('sidebar-user-avatar');
    const nameEl = document.getElementById('sidebar-user-name');
    const roleEl = document.getElementById('sidebar-role-label');
    const quickAvatar = document.getElementById('quick-announce-avatar');
    const deskSw = document.getElementById('role-switcher-desktop');
    const mobSw = document.getElementById('role-switcher-mobile');

    if (avatarEl) {
        avatarEl.innerHTML = currentUser.photo
            ? `<img src="${currentUser.photo}" class="w-full h-full object-cover rounded-full" alt="${escapeHtml(currentUser.name)}">`
            : escapeHtml(initials);
    }
    if (nameEl) nameEl.textContent = currentUser.name;
    if (roleEl) roleEl.textContent = `${getRoleDisplayName(currentRole)} • ${currentUser.division}`;
    if (quickAvatar) quickAvatar.textContent = initials;
    if (deskSw) deskSw.value = currentRole;
    if (mobSw) mobSw.value = currentRole;

    const hour = new Date().getHours();
    const greeting = hour < 11 ? 'Selamat Pagi' : hour < 15 ? 'Selamat Siang' : hour < 18 ? 'Selamat Sore' : 'Selamat Malam';
    const titleEl = document.getElementById('page-title');
    if (titleEl) titleEl.textContent = `${greeting}, ${currentUser.name}!`;

    updateActiveShiftDisplay();

    const payName = document.getElementById('payslip-emp-name');
    const payNik = document.getElementById('payslip-emp-nik');
    const payRole = document.getElementById('payslip-emp-role');
    const leaveBal = document.getElementById('leave-balance-display');
    const leaveBar = document.getElementById('leave-progress-bar');

    if (payName) payName.textContent = currentUser.name;
    if (payNik) payNik.textContent = currentUser.nik;
    if (payRole) payRole.textContent = `${currentUser.role} (${currentUser.division})`;
    if (leaveBal) leaveBal.textContent = currentUser.leaveBalance;
    if (leaveBar) leaveBar.style.width = `${Math.min(100, Math.round((currentUser.leaveBalance / 12) * 100))}%`;
}

function changeUserRole(newRole, notify = true) {
    currentRole = newRole;
    const deskSw = document.getElementById('role-switcher-desktop');
    const mobSw = document.getElementById('role-switcher-mobile');
    if (deskSw) deskSw.value = newRole;
    if (mobSw) mobSw.value = newRole;

    if (currentUser) {
        const roleEl = document.getElementById('sidebar-role-label');
        if (roleEl) roleEl.textContent = `${getRoleDisplayName(newRole)} • ${currentUser.division}`;
    }

    applyRolePermissions();
    renderAllViews();

    if (notify) {
        showToast(`Mode akses diubah ke ${getRoleDisplayName(newRole)}.`, 'info');
    }
}

function applyRolePermissions() {
    const allowed = rolePermissions[currentRole] || rolePermissions.employee;
    ALL_MODULES.forEach(mod => {
        const isAllowed = allowed.includes(mod.id);
        const navBtn = document.getElementById(`nav-${mod.id}`);
        const mnavBtn = document.getElementById(`mnav-${mod.id}`);
        if (navBtn) navBtn.classList.toggle('hidden', !isAllowed);
        if (mnavBtn) mnavBtn.classList.toggle('hidden', !isAllowed);
    });

    // Granular Dashboard Widget visibility
    const dashWidgets = dashboardWidgetPermissions[currentRole] || ['shortcut', 'analytics', 'announcements', 'leave'];
    document.getElementById('dash-widget-shortcut')?.classList.toggle('hidden', !dashWidgets.includes('shortcut'));
    document.getElementById('dashboard-analytics-grid')?.classList.toggle('hidden', !dashWidgets.includes('analytics'));
    document.getElementById('dash-widget-announcements')?.classList.toggle('hidden', !dashWidgets.includes('announcements'));
    document.getElementById('dash-widget-leave')?.classList.toggle('hidden', !dashWidgets.includes('leave'));

    const isAdmin = currentRole === 'hr_admin';
    document.getElementById('quick-announce-box')?.classList.toggle('hidden', !isAdmin);
    document.getElementById('btn-manage-announcement')?.classList.toggle('hidden', !isAdmin);
    document.getElementById('quicklink-settings-btn')?.classList.toggle('hidden', !allowed.includes('settings'));

    if (!allowed.includes(currentTab)) {
        switchTab(allowed[0] || 'live_attendance');
    }
}

// ==================== NAVIGATION ====================
function switchTab(tabName) {
    const allowed = rolePermissions[currentRole] || rolePermissions.employee;
    if (!allowed.includes(tabName)) {
        showToast('Anda tidak memiliki akses ke menu ini.', 'warning');
        return;
    }

    currentTab = tabName;
    document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
    const target = document.getElementById(`tab-${tabName}`);
    if (target) target.classList.remove('hidden');

    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('bg-brand-50', 'text-brand-700');
        btn.classList.add('text-slate-600', 'hover:bg-slate-50', 'hover:text-slate-900');
    });
    const activeDesk = document.getElementById(`nav-${tabName}`);
    if (activeDesk) {
        activeDesk.classList.add('bg-brand-50', 'text-brand-700');
        activeDesk.classList.remove('text-slate-600', 'hover:bg-slate-50', 'hover:text-slate-900');
    }

    document.querySelectorAll('.mobile-nav-btn').forEach(btn => {
        btn.classList.remove('text-brand-600');
        btn.classList.add('text-slate-500');
    });
    const activeMob = document.getElementById(`mnav-${tabName}`);
    if (activeMob) {
        activeMob.classList.add('text-brand-600');
        activeMob.classList.remove('text-slate-500');
    }

    if (tabName === 'live_attendance') {
        checkTodayHolidayBanner();
        setTimeout(() => {
            if (dashboardMap) dashboardMap.invalidateSize();
            setStartBreakVisual(0);
            if (todaySession.onBreak) setEndBreakVisual(100);
        }, 120);
    }
}

function switchSettingsSubtab(subtab) {
    currentSettingsSubtab = subtab;
    document.querySelectorAll('.settings-subtab').forEach(el => el.classList.add('hidden'));
    const target = document.getElementById(`subtab-${subtab}`);
    if (target) target.classList.remove('hidden');

    document.querySelectorAll('.settings-sub-btn').forEach(btn => {
        btn.classList.remove('bg-slate-900', 'text-white');
        btn.classList.add('text-slate-600', 'hover:bg-slate-100');
    });
    const activeBtn = document.getElementById(`setnav-${subtab}`);
    if (activeBtn) {
        activeBtn.classList.add('bg-slate-900', 'text-white');
        activeBtn.classList.remove('text-slate-600', 'hover:bg-slate-100');
    }

    if (subtab === 'approval') renderApprovalHierarchyEditor();
    if (subtab === 'shifts') renderShiftsManagement();
    if (subtab === 'holidays') { renderRegularWorkdays(); renderHolidaysList(); }
    if (subtab === 'hr_master') { renderMasterEmpStatuses(); renderMasterSalaryRanges(); renderMasterPermissionTypes(); }
    if (subtab === 'announcement') renderSettingsAnnouncements();
    if (subtab === 'access') { syncRoleDisplayNamesUI(); renderPermissionCheckboxes(); }
}

function switchLiveAttSetupTab(tab) {
    ['location', 'mobile', 'unusual'].forEach(t => {
        const content = document.getElementById(`lacontent-${t}`);
        const btn = document.getElementById(`latab-${t}`);
        if (content) content.classList.toggle('hidden', t !== tab);
        if (btn) {
            if (t === tab) {
                btn.classList.add('border-[#1D5BD6]', 'text-[#1D5BD6]');
                btn.classList.remove('border-transparent', 'text-slate-500');
            } else {
                btn.classList.remove('border-[#1D5BD6]', 'text-[#1D5BD6]');
                btn.classList.add('border-transparent', 'text-slate-500');
            }
        }
    });
}

function openAnnouncementSettings() {
    switchTab('settings');
    switchSettingsSubtab('announcement');
}

// ==================== CLOCK, HOLIDAYS & SHIFT DISPLAY ====================
function startLiveClock() {
    const update = () => {
        const now = new Date();
        const hhmmss = getTimeHHMMSS(now);
        const hhmm = getTimeHHMM(now);
        const longDate = getLongDateID(now);
        const shortDate = getShortDate(now);

        const liveClock = document.getElementById('live-clock');
        const miniClock = document.getElementById('dashboard-mini-clock');
        const modalTime = document.getElementById('modal-time-stamp');
        const headerDate = document.getElementById('current-date-display');
        const liveDate = document.getElementById('live-attendance-date');
        const schedLabel = document.getElementById('live-schedule-date-label');

        if (liveClock) liveClock.textContent = hhmmss;
        if (miniClock) miniClock.textContent = hhmmss;
        if (modalTime) modalTime.textContent = hhmm;
        if (headerDate) headerDate.textContent = longDate;
        if (liveDate) liveDate.textContent = longDate;
        if (schedLabel) schedLabel.textContent = `Schedule: ${shortDate}`;
    };
    update();
    setInterval(update, 1000);
}

function updateActiveShiftDisplay() {
    const shift = getUserShift();
    if (!shift) return;
    const headerShift = document.getElementById('header-active-shift');
    const liveName = document.getElementById('live-shift-name');
    const liveHours = document.getElementById('live-shift-hours');
    const modalShiftName = document.getElementById('modal-shift-name');
    const modalShiftDt = document.getElementById('modal-shift-datetime');

    if (headerShift) headerShift.textContent = `${shift.name} (${shift.start} - ${shift.end} WIB)`;
    if (liveName) liveName.textContent = shift.name;
    if (liveHours) liveHours.textContent = `${shift.start} - ${shift.end}`;
    if (modalShiftName) modalShiftName.textContent = shift.name;
    if (modalShiftDt) modalShiftDt.textContent = `${getShortDate()} (${shift.start} - ${shift.end})`;
}

function checkTodayHolidayBanner() {
    const banner = document.getElementById('live-holiday-banner');
    const textEl = document.getElementById('live-holiday-banner-text');
    if (!banner || !textEl) return;

    const now = new Date();
    const todayIso = now.toISOString().slice(0, 10);
    const todayDay = now.getDay();

    const natHoliday = autoGovHoliday ? holidaysData.find(h => h.date === todayIso) : null;
    const workday = workdaysConfig.find(w => w.day === todayDay);

    if (natHoliday) {
        textEl.textContent = `${natHoliday.type}: ${natHoliday.name} (${natHoliday.source || 'Resmi'})`;
        banner.classList.remove('hidden');
    } else if (workday && !workday.active) {
        textEl.textContent = `Hari Libur Regular (${workday.label})`;
        banner.classList.remove('hidden');
    } else {
        banner.classList.add('hidden');
    }
}

// ==================== DIRECTIONAL BREAK SLIDERS ====================
function setStartBreakVisual(val) {
    const track = document.getElementById('start-break-track');
    const knob = document.getElementById('start-break-knob');
    const fill = document.getElementById('start-break-fill');
    const label = document.getElementById('start-break-label');
    if (!track || !knob) return;

    const numVal = Math.max(0, Math.min(100, Number(val) || 0));
    const maxOffset = Math.max(0, track.clientWidth - knob.offsetWidth - 8);
    const offset = (numVal / 100) * maxOffset;

    knob.style.transform = `translateX(${offset}px)`;
    if (fill) fill.style.width = `${numVal}%`;
    if (label) label.style.opacity = String(Math.max(0.15, 1 - numVal / 70));
}

function onStartBreakInput(val) { setStartBreakVisual(val); }

function onStartBreakRelease(val) {
    const numVal = Number(val) || 0;
    const slider = document.getElementById('start-break-slider');
    if (numVal >= 85) {
        startBreakSession();
    } else {
        if (slider) slider.value = '0';
        setStartBreakVisual(0);
    }
}

function startBreakSession() {
    if (todaySession.onBreak) return;
    const now = new Date();
    const hhmm = getTimeHHMM(now);
    todaySession.onBreak = true;
    todaySession.breakStartTime = hhmm;
    todaySession.breakStartedAtMs = Date.now();

    document.getElementById('break-ended-banner')?.classList.add('hidden');
    document.getElementById('live-attendance-normal-view')?.classList.add('hidden');
    document.getElementById('live-attendance-break-view')?.classList.remove('hidden');

    const startedAtEl = document.getElementById('break-started-at-display');
    const timerEl = document.getElementById('break-live-timer');
    const todayBreakStart = document.getElementById('today-break-start');
    if (startedAtEl) startedAtEl.textContent = hhmm;
    if (timerEl) timerEl.textContent = '00:00:00';
    if (todayBreakStart) todayBreakStart.textContent = hhmm;

    const endSlider = document.getElementById('end-break-slider');
    if (endSlider) endSlider.value = '100';
    requestAnimationFrame(() => setEndBreakVisual(100));

    if (todaySession.breakTimerInterval) clearInterval(todaySession.breakTimerInterval);
    todaySession.breakTimerInterval = setInterval(() => {
        const diffSec = Math.max(0, Math.floor((Date.now() - todaySession.breakStartedAtMs) / 1000));
        const hrs = String(Math.floor(diffSec / 3600)).padStart(2, '0');
        const mins = String(Math.floor((diffSec % 3600) / 60)).padStart(2, '0');
        const secs = String(diffSec % 60).padStart(2, '0');
        const el = document.getElementById('break-live-timer');
        if (el) el.textContent = `${hrs}:${mins}:${secs}`;
    }, 1000);

    liveActivityFeed.unshift({ time: hhmm, date: getShortDate(now).slice(0, 6), title: 'Break start', badge: liveAttendanceConfig.breakAlert ? 'Verified' : 'Recorded' });
    upsertTodayLog({ startBreak: hhmm });
    renderLiveAttendanceFeed();
    renderAttendanceTable();
    showToast(`Istirahat dimulai pukul ${hhmm}.`, 'info');
}

function setEndBreakVisual(val) {
    const track = document.getElementById('end-break-track');
    const knob = document.getElementById('end-break-knob');
    const fill = document.getElementById('end-break-fill');
    const label = document.getElementById('end-break-label');
    if (!track || !knob) return;

    const numVal = Math.max(0, Math.min(100, Number(val) ?? 100));
    const maxOffset = Math.max(0, track.clientWidth - knob.offsetWidth - 8);
    const offset = (numVal / 100) * maxOffset;

    knob.style.transform = `translateX(${offset}px)`;
    if (fill) fill.style.width = `${100 - numVal}%`;
    if (label) label.style.opacity = String(Math.max(0.15, numVal / 80));
}

function onEndBreakInput(val) { setEndBreakVisual(val); }

function onEndBreakRelease(val) {
    const numVal = Number(val);
    const slider = document.getElementById('end-break-slider');
    if (numVal <= 15) {
        endBreakSession();
    } else {
        if (slider) slider.value = '100';
        setEndBreakVisual(100);
    }
}

function endBreakSession() {
    if (!todaySession.onBreak) return;
    const now = new Date();
    const hhmm = getTimeHHMM(now);
    todaySession.onBreak = false;
    todaySession.breakEndTime = hhmm;

    if (todaySession.breakTimerInterval) {
        clearInterval(todaySession.breakTimerInterval);
        todaySession.breakTimerInterval = null;
    }

    document.getElementById('live-attendance-break-view')?.classList.add('hidden');
    document.getElementById('live-attendance-normal-view')?.classList.remove('hidden');
    document.getElementById('break-ended-banner')?.classList.remove('hidden');

    const todayBreakEnd = document.getElementById('today-break-end');
    if (todayBreakEnd) todayBreakEnd.textContent = hhmm;

    const startSlider = document.getElementById('start-break-slider');
    if (startSlider) startSlider.value = '0';
    requestAnimationFrame(() => setStartBreakVisual(0));

    liveActivityFeed.unshift({ time: hhmm, date: getShortDate(now).slice(0, 6), title: 'Break end', badge: 'Completed' });
    upsertTodayLog({ endBreak: hhmm });
    renderLiveAttendanceFeed();
    renderAttendanceTable();
    showToast(`Istirahat selesai pukul ${hhmm}.`, 'success');
}

function upsertTodayLog(fields) {
    const empName = currentUser?.name || 'Eliana';
    const shortDate = getShortDate();
    let existing = attendanceLogs.find(l => l.employeeName === empName && l.date === shortDate);
    if (!existing) {
        existing = {
            id: Date.now(),
            employeeName: empName,
            date: shortDate,
            isoDate: new Date().toISOString().slice(0, 10),
            clockIn: '-',
            startBreak: '-',
            endBreak: '-',
            clockOut: '-',
            location: 'WFO - Kantor Pusat',
            coords: `${deviceLocation.lat.toFixed(5)}, ${deviceLocation.lng.toFixed(5)}`,
            status: 'Tepat Waktu',
            note: '-',
            selfie: null,
            faceAccuracy: '100%',
            livenessAccuracy: '100%'
        };
        attendanceLogs.unshift(existing);
    }
    Object.assign(existing, fields);
}

function renderLiveAttendanceFeed() {
    const container = document.getElementById('live-attendance-feed');
    if (!container) return;

    if (liveActivityFeed.length === 0) {
        container.innerHTML = `
            <div class="py-8 text-center">
                <p class="text-xs font-semibold text-slate-700">No activity log today</p>
                <p class="text-[11px] text-slate-400 mt-0.5">Your clock in/clock out &amp; break activity will appear here.</p>
            </div>`;
        return;
    }

    container.innerHTML = liveActivityFeed.map(item => `
        <div class="py-3 flex items-center justify-between gap-3">
            <div class="flex items-center gap-4">
                <div class="w-14 text-left">
                    <span class="text-xs font-bold font-mono text-slate-900 block">${escapeHtml(item.time)}</span>
                    <span class="text-[10px] text-slate-400">${escapeHtml(item.date)}</span>
                </div>
                <div class="flex items-center gap-2">
                    <span class="text-xs font-semibold text-slate-800">${escapeHtml(item.title)}</span>
                    ${item.badge ? `<span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-semibold">${escapeHtml(item.badge)}</span>` : ''}
                </div>
            </div>
            <i class="fa-solid fa-chevron-right text-[10px] text-slate-400"></i>
        </div>
    `).join('');
}

// ==================== SELFIE ATTENDANCE MODAL (NO MAP) ====================
function openAttendanceModal(action) {
    if (todaySession.onBreak) {
        showToast('Selesaikan sesi istirahat terlebih dahulu sebelum melakukan Clock In / Out.', 'warning');
        return;
    }
    pendingAttendanceAction = action;
    capturedSelfieDataUrl = null;

    const modal = document.getElementById('attendance-modal');
    const selfieStep = document.getElementById('attendance-selfie-step');
    const successStep = document.getElementById('attendance-success-step');
    const titleEl = document.getElementById('modal-attendance-title');
    const noteInput = document.getElementById('attendance-note');
    const noteLabel = document.getElementById('modal-notes-label');
    const locDetail = document.getElementById('selfie-location-detail');
    const coordsText = document.getElementById('modal-gps-coords-text');
    const distText = document.getElementById('modal-gps-distance-text');
    const distStatus = document.getElementById('modal-distance-status');

    if (titleEl) titleEl.textContent = action === 'Clock In' ? 'Clock in' : 'Clock out';
    if (noteInput) noteInput.value = '';
    if (noteLabel) {
        noteLabel.innerHTML = liveAttendanceConfig.noteMandatory
            ? 'Notes<span class="text-rose-600 font-bold">*</span>'
            : 'Notes (optional)';
    }

    updateActiveShiftDisplay();
    clearAttendanceModalError();
    if (locDetail) locDetail.classList.add('hidden');
    if (coordsText) coordsText.textContent = `${deviceLocation.lat.toFixed(5)}, ${deviceLocation.lng.toFixed(5)}`;
    if (distText) distText.textContent = `${deviceLocation.distanceMeters}m dari kantor`;
    if (distStatus) {
        const inside = deviceLocation.distanceMeters <= geofenceConfig.radiusMeters;
        distStatus.textContent = inside ? 'Dalam Radius' : 'Luar Radius';
        distStatus.className = `text-[11px] font-medium ${inside ? 'text-emerald-600' : 'text-amber-600'}`;
    }

    const faceBadge = document.getElementById('camera-face-badge');
    if (faceBadge) {
        const parts = [];
        if (liveAttendanceConfig.faceRecognition) parts.push('Face Recognition');
        if (liveAttendanceConfig.livenessDetection) parts.push('Liveness');
        faceBadge.textContent = parts.length ? `${parts.join(' & ')} Ready` : 'Standard Selfie';
    }

    selfieStep?.classList.remove('hidden');
    successStep?.classList.add('hidden');
    modal?.classList.remove('hidden');

    resetSelfiePreviewState();
    startWebcam();
}

function closeAttendanceModal() {
    stopWebcam();
    document.getElementById('attendance-modal')?.classList.add('hidden');
}

function resetSelfiePreviewState() {
    const video = document.getElementById('webcam-video');
    const img = document.getElementById('captured-selfie-img');
    const guide = document.getElementById('camera-silhouette-guide');
    const placeholder = document.getElementById('camera-placeholder');
    const btnCap = document.getElementById('btn-capture-selfie');
    const btnRetake = document.getElementById('btn-retake-selfie');

    img?.classList.add('hidden');
    guide?.classList.remove('hidden');
    btnCap?.classList.remove('hidden');
    btnRetake?.classList.add('hidden');
    if (webcamStream && video) {
        video.classList.remove('hidden');
        placeholder?.classList.add('hidden');
    } else {
        video?.classList.add('hidden');
        placeholder?.classList.remove('hidden');
    }
}

async function startWebcam() {
    const video = document.getElementById('webcam-video');
    const placeholder = document.getElementById('camera-placeholder');
    const badge = document.getElementById('camera-status-badge');
    stopWebcam();

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        if (badge) badge.textContent = 'Kamera Browser Tidak Tersedia';
        return;
    }

    try {
        webcamStream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'user', width: { ideal: 720 }, height: { ideal: 960 } },
            audio: false
        });
        if (video) {
            video.srcObject = webcamStream;
            video.classList.remove('hidden');
        }
        placeholder?.classList.add('hidden');
        if (badge) badge.textContent = 'Kamera Depan Aktif';
    } catch {
        if (badge) badge.textContent = 'Mode Simulasi Kamera';
        video?.classList.add('hidden');
        placeholder?.classList.remove('hidden');
    }
}

function stopWebcam() {
    if (webcamStream) {
        webcamStream.getTracks().forEach(t => t.stop());
        webcamStream = null;
    }
    const video = document.getElementById('webcam-video');
    if (video) video.srcObject = null;
}

function generateFallbackSelfie() {
    const canvas = document.getElementById('selfie-canvas') || document.createElement('canvas');
    canvas.width = 480;
    canvas.height = 600;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.arc(240, 220, 95, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 64px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(getInitials(currentUser?.name || 'HR'), 240, 224);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 18px Inter, sans-serif';
    ctx.fillText(`${currentUser?.name || 'User'} • ${getTimeHHMM()}`, 240, 380);
    return canvas.toDataURL('image/jpeg', 0.85);
}

function captureSelfie() {
    const video = document.getElementById('webcam-video');
    const canvas = document.getElementById('selfie-canvas');
    const img = document.getElementById('captured-selfie-img');
    const guide = document.getElementById('camera-silhouette-guide');
    const placeholder = document.getElementById('camera-placeholder');
    const btnCap = document.getElementById('btn-capture-selfie');
    const btnRetake = document.getElementById('btn-retake-selfie');

    if (webcamStream && video && video.videoWidth > 0 && canvas) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');
        ctx.save();
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        ctx.restore();
        capturedSelfieDataUrl = canvas.toDataURL('image/jpeg', 0.88);
    } else {
        capturedSelfieDataUrl = generateFallbackSelfie();
    }

    if (img) {
        img.src = capturedSelfieDataUrl;
        img.classList.remove('hidden');
    }
    video?.classList.add('hidden');
    placeholder?.classList.add('hidden');
    guide?.classList.add('hidden');
    btnCap?.classList.add('hidden');
    btnRetake?.classList.remove('hidden');
}

function retakeSelfie() {
    capturedSelfieDataUrl = null;
    resetSelfiePreviewState();
}

function toggleSelfieLocationInfo() {
    document.getElementById('selfie-location-detail')?.classList.toggle('hidden');
}

function clearAttendanceModalError() {
    document.getElementById('attendance-modal-error')?.classList.add('hidden');
    document.getElementById('attendance-switch-wfa-btn')?.classList.add('hidden');
}

function switchModalToWFA() {
    const wfaRadio = document.querySelector('input[name="work-location"][value="WFA - Remote"]');
    if (wfaRadio) wfaRadio.checked = true;
    clearAttendanceModalError();
    showToast('Lokasi kerja diubah ke WFA / Remote.', 'info');
}

function showAttendanceModalError(message, showWfaBtn = false) {
    const box = document.getElementById('attendance-modal-error');
    const text = document.getElementById('attendance-modal-error-text');
    const wfaBtn = document.getElementById('attendance-switch-wfa-btn');
    if (text) text.textContent = message;
    if (box) box.classList.remove('hidden');
    if (wfaBtn) wfaBtn.classList.toggle('hidden', !showWfaBtn);
}

function submitAttendance() {
    clearAttendanceModalError();
    const note = (document.getElementById('attendance-note')?.value || '').trim();
    const workLoc = document.querySelector('input[name="work-location"]:checked')?.value || 'WFO - Kantor Pusat';

    if (liveAttendanceConfig.noteMandatory && !note) {
        showAttendanceModalError('Catatan (Notes*) wajib diisi sesuai pengaturan Live Attendance.');
        return;
    }

    if (workLoc.startsWith('WFO') && geofenceConfig.strictRadius && deviceLocation.distanceMeters > geofenceConfig.radiusMeters) {
        showAttendanceModalError(`Lokasi perangkat (${deviceLocation.distanceMeters}m) di luar radius kantor (${geofenceConfig.radiusMeters}m).`, true);
        return;
    }

    if (liveAttendanceConfig.selfieRequired && !capturedSelfieDataUrl) {
        captureSelfie();
    }

    const now = new Date();
    const hhmm = getTimeHHMM(now);
    const shortDate = getShortDate(now);
    const shift = getUserShift();
    const coordsStr = `${deviceLocation.lat.toFixed(5)}, ${deviceLocation.lng.toFixed(5)}`;

    let statusLabel = 'Tepat Waktu';
    if (pendingAttendanceAction === 'Clock In' && shift) {
        const [sH, sM] = shift.start.split(':').map(Number);
        const shiftMin = sH * 60 + sM + (shift.lateTolerance || 0);
        const nowMin = now.getHours() * 60 + now.getMinutes();
        if (nowMin > shiftMin) statusLabel = 'Terlambat';
    }

    if (pendingAttendanceAction === 'Clock In') {
        todaySession.clockedIn = true;
        todaySession.clockInTime = hhmm;
        const btnIn = document.getElementById('btn-clock-in');
        const btnOut = document.getElementById('btn-clock-out');
        if (btnIn) {
            btnIn.disabled = true;
            btnIn.className = 'py-3 px-4 bg-slate-200 text-slate-400 font-semibold text-sm rounded-xl transition-all cursor-not-allowed';
        }
        if (btnOut) {
            btnOut.disabled = false;
            btnOut.className = 'py-3 px-4 bg-[#1D5BD6] hover:bg-[#1649B0] active:scale-[0.98] text-white font-semibold text-sm rounded-xl shadow-md transition-all cursor-pointer';
        }
        const todayInEl = document.getElementById('today-clock-in');
        if (todayInEl) todayInEl.textContent = hhmm;

        if (currentUser) {
            currentUser.todayStatus = statusLabel;
            currentUser.todayCheckIn = hhmm;
        }
        upsertTodayLog({ clockIn: hhmm, location: workLoc, coords: coordsStr, status: statusLabel, note: note || '-', selfie: capturedSelfieDataUrl });
    } else {
        todaySession.clockedOut = true;
        todaySession.clockOutTime = hhmm;
        const btnOut = document.getElementById('btn-clock-out');
        if (btnOut) {
            btnOut.disabled = true;
            btnOut.className = 'py-3 px-4 bg-slate-200 text-slate-400 font-semibold text-sm rounded-xl transition-all cursor-not-allowed';
        }
        const todayOutEl = document.getElementById('today-clock-out');
        if (todayOutEl) todayOutEl.textContent = hhmm;
        upsertTodayLog({ clockOut: hhmm, location: workLoc, coords: coordsStr, note: note || undefined, selfie: capturedSelfieDataUrl || undefined });
    }

    liveActivityFeed.unshift({ time: hhmm, date: shortDate.slice(0, 6), title: pendingAttendanceAction === 'Clock In' ? 'Clock in' : 'Clock out', badge: statusLabel });

    stopWebcam();
    document.getElementById('attendance-selfie-step')?.classList.add('hidden');
    document.getElementById('attendance-success-step')?.classList.remove('hidden');

    document.getElementById('success-title').textContent = pendingAttendanceAction === 'Clock In' ? 'Clock in successful' : 'Clock out successful';
    document.getElementById('success-schedule-date').textContent = `Schedule: ${shortDate}`;
    document.getElementById('success-shift-name').textContent = shift?.name || 'Office Regular';
    document.getElementById('success-shift-hours').textContent = `${shift?.start || '09:00'} - ${shift?.end || '18:00'}`;
    document.getElementById('success-clock-time').textContent = hhmm;
    const succFace = document.getElementById('success-face-acc');
    const succLive = document.getElementById('success-liveness-acc');
    if (succFace) succFace.classList.toggle('hidden', !liveAttendanceConfig.faceRecognition);
    if (succLive) succLive.classList.toggle('hidden', !liveAttendanceConfig.livenessDetection);

    renderLiveAttendanceFeed();
    renderAttendanceTable();
    renderDashboardLogs();
    renderDashboardAnalytics();
    renderEmployees();
    renderReportsSummary();
}

// ==================== DASHBOARD RENDERERS ====================
function setDashboardFeedTab(tab) {
    const annView = document.getElementById('dashboard-feed-announcement');
    const taskView = document.getElementById('dashboard-feed-tasks');
    const annBtn = document.getElementById('feed-tab-announcement');
    const taskBtn = document.getElementById('feed-tab-tasks');

    if (tab === 'announcement') {
        annView?.classList.remove('hidden');
        taskView?.classList.add('hidden');
        annBtn?.classList.add('border-[#1D5BD6]', 'text-[#1D5BD6]');
        annBtn?.classList.remove('border-transparent', 'text-slate-500');
        taskBtn?.classList.remove('border-[#1D5BD6]', 'text-[#1D5BD6]');
        taskBtn?.classList.add('border-transparent', 'text-slate-500');
    } else {
        annView?.classList.add('hidden');
        taskView?.classList.remove('hidden');
        taskBtn?.classList.add('border-[#1D5BD6]', 'text-[#1D5BD6]');
        taskBtn?.classList.remove('border-transparent', 'text-slate-500');
        annBtn?.classList.remove('border-[#1D5BD6]', 'text-[#1D5BD6]');
        annBtn?.classList.add('border-transparent', 'text-slate-500');
        renderDashboardTasks();
    }
}

function renderDashboardAnalytics() {
    const totalEmp = employeesData.length;
    const totalEl = document.getElementById('stat-total-employees');
    if (totalEl) totalEl.textContent = String(totalEmp);

    const colorHex = { blue: '#1D5BD6', emerald: '#10b981', amber: '#f59e0b', indigo: '#6366f1', rose: '#f43f5e', slate: '#64748b' };
    const statusCounts = employeeStatusesData.map(st => ({
        ...st,
        count: employeesData.filter(e => e.employmentStatus === st.name).length
    })).filter(x => x.count > 0);

    const statusBar = document.getElementById('chart-emp-status-bar');
    if (statusBar) {
        statusBar.innerHTML = statusCounts.map(st => {
            const pct = totalEmp ? Math.round((st.count / totalEmp) * 100) : 0;
            return `<div class="h-full" style="width: ${pct}%; background-color: ${colorHex[st.color] || '#1D5BD6'}"></div>`;
        }).join('');
    }
    const statusList = document.getElementById('stat-emp-status-list');
    if (statusList) {
        statusList.innerHTML = statusCounts.map(st => {
            const pct = totalEmp ? Math.round((st.count / totalEmp) * 100) : 0;
            return `
                <div class="flex items-center justify-between">
                    <span class="flex items-center gap-1.5"><span class="w-2 h-2 rounded-full" style="background-color: ${colorHex[st.color] || '#1D5BD6'}"></span> ${escapeHtml(st.name)}</span>
                    <span class="font-semibold text-slate-900">${st.count} (${pct}%)</span>
                </div>`;
        }).join('') || '<p class="text-[11px] text-slate-400">Belum ada karyawan</p>';
    }

    const ontime = attendanceLogs.filter(l => l.status === 'Tepat Waktu').length;
    const late = attendanceLogs.filter(l => l.status === 'Terlambat').length;
    document.getElementById('stat-ontime-count').textContent = String(ontime);
    document.getElementById('stat-late-count').textContent = String(late);

    const barsEl = document.getElementById('chart-attendance-bars');
    if (barsEl) {
        const vals = [70, 88, 65, 92, Math.min(100, Math.max(40, ontime * 35))];
        const days = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum'];
        barsEl.innerHTML = vals.map((h, i) => `
            <div class="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                <div class="w-full rounded-t-lg bg-[#1D5BD6]" style="height: ${h}%"></div>
                <span class="text-[10px] text-slate-400">${days[i]}</span>
            </div>`).join('');
    }

    const jobList = document.getElementById('stat-job-level-list');
    if (jobList) {
        jobList.innerHTML = salaryRangesData.slice(0, 4).map(sr => {
            const count = employeesData.filter(e => e.jobLevel === sr.level).length;
            const pct = totalEmp ? Math.round((count / totalEmp) * 100) : 0;
            return `
                <div>
                    <div class="flex justify-between text-xs mb-1">
                        <span class="text-slate-600">${escapeHtml(sr.level)}</span>
                        <span class="font-semibold text-slate-900">${count} (${pct}%)</span>
                    </div>
                    <div class="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                        <div class="h-full bg-[#1D5BD6] rounded-full" style="width: ${pct}%"></div>
                    </div>
                </div>`;
        }).join('');
    }

    const allItems = [...timeOffRequests, ...reimbursementRequests, ...recruitmentCandidatesData.filter(c => c.stage === 'Approval' || c.stage === 'Hired').map(c => ({ status: c.stage === 'Hired' ? 'Approved' : 'Pending' }))];
    const approvedCount = allItems.filter(x => x.status === 'Approved').length;
    const pendingCount = allItems.filter(x => x.status === 'Pending').length;
    const totalAppr = allItems.length || 1;
    const apprPct = Math.round((approvedCount / totalAppr) * 100);

    const donutRing = document.getElementById('stat-donut-ring');
    if (donutRing) donutRing.style.background = `conic-gradient(#1D5BD6 0% ${apprPct}%, #f59e0b ${apprPct}% 100%)`;
    document.getElementById('stat-donut-total').textContent = String(allItems.length);
    document.getElementById('stat-approved-count').textContent = String(approvedCount);
    document.getElementById('stat-pending-count').textContent = String(pendingCount);

    const med = reimbursementBalances.find(b => b.id === 'medical');
    const dashReimb = document.getElementById('dash-reimb-balance');
    if (dashReimb && med) dashReimb.textContent = formatRupiah(med.available);
}

function renderAnnouncementsFeed() {
    const container = document.getElementById('announcements-feed-list');
    if (!container) return;
    const cat = document.getElementById('announcement-filter-cat')?.value || 'ALL';
    const q = (document.getElementById('announcement-search')?.value || '').trim().toLowerCase();

    const visible = announcementsData.filter(ann => {
        if (ann.targetType === 'criteria' && currentUser && currentRole !== 'hr_admin') {
            const matchDiv = ann.targetCriteria === currentUser.division;
            const matchRole = ann.targetCriteria === 'Staff' && currentUser.appRole === 'employee';
            if (!matchDiv && !matchRole) return false;
        }
        if (cat !== 'ALL' && ann.category !== cat) return false;
        if (q && !ann.title.toLowerCase().includes(q) && !ann.content.toLowerCase().includes(q)) return false;
        return true;
    });

    if (!visible.length) {
        container.innerHTML = '<div class="py-6 text-center text-xs text-slate-400">Belum ada pengumuman yang sesuai.</div>';
        return;
    }

    container.innerHTML = visible.map(ann => `
        <div class="p-4 rounded-xl border border-slate-200 bg-white hover:border-slate-300 transition-all space-y-2">
            <div class="flex items-start justify-between gap-2">
                <div class="flex items-center gap-2.5">
                    <div class="w-8 h-8 rounded-full bg-brand-600 text-white text-xs font-bold flex items-center justify-center shrink-0">${getInitials(ann.authorName)}</div>
                    <div>
                        <p class="text-xs font-bold text-slate-900">${escapeHtml(ann.authorName)}</p>
                        <p class="text-[10px] text-slate-400">${escapeHtml(ann.authorRole)} • ${escapeHtml(ann.createdAt)}</p>
                    </div>
                </div>
                <span class="px-2 py-0.5 rounded-full bg-blue-50 text-[#1D5BD6] text-[10px] font-semibold">${escapeHtml(ann.category)}</span>
            </div>
            <div>
                <h4 class="text-xs font-bold text-slate-900">${escapeHtml(ann.title)}</h4>
                <p class="text-xs text-slate-600 mt-1 leading-relaxed">${escapeHtml(ann.content)}</p>
            </div>
            ${(ann.formLink || ann.attachmentName) ? `
            <div class="pt-2 flex flex-wrap items-center gap-2 border-t border-slate-100">
                ${ann.formLink ? `<button type="button" onclick="switchTab('${escapeHtml(ann.formLink)}')" class="text-[11px] font-semibold text-[#1D5BD6] hover:underline flex items-center gap-1"><i class="fa-solid fa-file-lines"></i> Buka Form Terkait</button>` : ''}
                ${ann.attachmentName ? `<span class="text-[11px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded-lg flex items-center gap-1"><i class="fa-solid fa-paperclip"></i> ${escapeHtml(ann.attachmentName)}</span>` : ''}
            </div>` : ''}
        </div>
    `).join('');
}

function publishQuickAnnouncement() {
    const input = document.getElementById('quick-announce-input');
    const text = (input?.value || '').trim();
    if (!text) return;
    announcementsData.unshift({
        id: 'ANN-' + Date.now(),
        title: 'Pengumuman Cepat HR',
        content: text,
        category: 'General',
        targetType: 'all',
        targetCriteria: 'Semua Karyawan',
        formLink: '',
        attachmentName: '',
        authorName: currentUser?.name || 'Admin HR',
        authorRole: getRoleDisplayName(currentRole),
        createdAt: `${getShortDate()}, ${getTimeHHMM()}`
    });
    input.value = '';
    renderAnnouncementsFeed();
    renderSettingsAnnouncements();
    showToast('Pengumuman berhasil diterbitkan ke Dashboard!', 'success');
}

function renderDashboardTasks() {
    const container = document.getElementById('dashboard-tasks-list');
    if (!container) return;
    const tasks = [
        ...timeOffRequests.filter(r => r.status === 'Pending').map(r => ({ kind: 'Cuti & Izin', name: r.employeeName, detail: `${r.type} (${r.days} hari)`, level: `${r.currentLevel}/${r.totalLevels}`, tab: 'timeoff' })),
        ...reimbursementRequests.filter(r => r.status === 'Pending').map(r => ({ kind: 'Reimbursement', name: r.employeeName, detail: `${r.category} (${formatRupiah(r.amount)})`, level: `${r.currentLevel}/${r.totalLevels}`, tab: 'reimbursement' })),
        ...recruitmentCandidatesData.filter(c => c.stage === 'Approval').map(c => ({ kind: 'Recruitment', name: c.name, detail: `${c.position} (${formatRupiah(c.expectedSalary)})`, level: `${c.currentLevel}/${c.totalLevels}`, tab: 'recruitment' }))
    ];

    if (!tasks.length) {
        container.innerHTML = '<div class="py-6 text-center text-xs text-slate-400">Tidak ada tugas approval yang menunggu.</div>';
        return;
    }

    container.innerHTML = tasks.map(t => `
        <div class="p-3.5 rounded-xl border border-slate-200 flex items-center justify-between gap-3">
            <div>
                <span class="text-[10px] font-bold uppercase text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">${escapeHtml(t.kind)} • Level ${escapeHtml(t.level)}</span>
                <p class="text-xs font-bold text-slate-900 mt-1">${escapeHtml(t.name)}</p>
                <p class="text-[11px] text-slate-500">${escapeHtml(t.detail)}</p>
            </div>
            <button onclick="switchTab('${t.tab}')" class="px-3 py-1.5 bg-[#1D5BD6] text-white text-xs font-semibold rounded-lg shrink-0">Tinjau</button>
        </div>
    `).join('');
}

function renderWhosOff() {
    const container = document.getElementById('dashboard-whos-off');
    if (!container) return;
    const approved = timeOffRequests.filter(r => r.status === 'Approved');
    if (!approved.length) {
        container.innerHTML = '<p class="text-xs text-slate-400">Semua karyawan dijadwalkan hadir hari ini.</p>';
        return;
    }
    container.innerHTML = approved.map(r => `
        <div class="flex items-center gap-2.5">
            <div class="w-7 h-7 rounded-full bg-amber-100 text-amber-700 text-[10px] font-bold flex items-center justify-center">${getInitials(r.employeeName)}</div>
            <div class="min-w-0">
                <p class="text-xs font-semibold text-slate-800 truncate">${escapeHtml(r.employeeName)}</p>
                <p class="text-[10px] text-slate-400">${escapeHtml(r.type)} • ${escapeHtml(r.startDate)}</p>
            </div>
        </div>
    `).join('');
}

// ==================== ATTENDANCE TABLE & RECENT LOGS ====================
function renderDashboardLogs() {
    const container = document.getElementById('dashboard-recent-logs');
    if (!container) return;
    const logs = attendanceLogs.slice(0, 4);
    if (!logs.length) {
        container.innerHTML = '<div class="p-5 text-center text-xs text-slate-400">Belum ada aktivitas absensi.</div>';
        return;
    }
    container.innerHTML = logs.map(l => `
        <div class="px-5 py-3 flex items-center justify-between gap-3 text-xs">
            <div class="min-w-0">
                <p class="font-semibold text-slate-900 truncate">${escapeHtml(l.employeeName)} • ${escapeHtml(l.date)}</p>
                <p class="text-[11px] text-slate-500 truncate">In ${escapeHtml(l.clockIn)} | Break ${escapeHtml(l.startBreak)}-${escapeHtml(l.endBreak)} | Out ${escapeHtml(l.clockOut)}</p>
            </div>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0 ${l.status === 'Tepat Waktu' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}">${escapeHtml(l.status)}</span>
        </div>
    `).join('');
}

function renderAttendanceTable() {
    const tbody = document.getElementById('attendance-table-body');
    if (!tbody) return;
    const filter = document.getElementById('filter-attendance-status')?.value || 'ALL';
    const filtered = attendanceLogs.filter(l => {
        if (currentRole !== 'hr_admin' && currentUser && l.employeeName !== currentUser.name) return false;
        if (filter !== 'ALL' && l.status !== filter) return false;
        return true;
    });

    if (!filtered.length) {
        tbody.innerHTML = '<tr><td colspan="9" class="py-8 text-center text-xs text-slate-400">Belum ada data log kehadiran.</td></tr>';
        return;
    }

    tbody.innerHTML = filtered.map(l => `
        <tr class="hover:bg-slate-50/70">
            <td class="py-3.5 px-6">
                ${l.selfie ? `<img src="${l.selfie}" class="w-10 h-10 rounded-lg object-cover border border-slate-200" alt="Selfie">` : `<div class="w-10 h-10 rounded-lg bg-slate-100 text-slate-500 text-xs font-bold flex items-center justify-center">${getInitials(l.employeeName)}</div>`}
            </td>
            <td class="py-3.5 px-6">
                <p class="font-semibold text-slate-900 text-xs">${escapeHtml(l.employeeName)}</p>
                <p class="text-[11px] text-slate-400">${escapeHtml(l.date)}</p>
            </td>
            <td class="py-3.5 px-6 font-mono text-xs font-semibold text-slate-800">${escapeHtml(l.clockIn)}</td>
            <td class="py-3.5 px-6 font-mono text-xs text-amber-700">${escapeHtml(l.startBreak || '-')}</td>
            <td class="py-3.5 px-6 font-mono text-xs text-emerald-700">${escapeHtml(l.endBreak || '-')}</td>
            <td class="py-3.5 px-6 font-mono text-xs font-semibold text-slate-800">${escapeHtml(l.clockOut)}</td>
            <td class="py-3.5 px-6 text-xs">
                <span class="font-medium text-slate-800 block">${escapeHtml(l.location)}</span>
                <span class="font-mono text-[10px] text-slate-400">${escapeHtml(l.coords)}</span>
            </td>
            <td class="py-3.5 px-6">
                <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold ${l.status === 'Tepat Waktu' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}">${escapeHtml(l.status)}</span>
            </td>
            <td class="py-3.5 px-6 text-xs text-slate-600">${escapeHtml(l.note || '-')}</td>
        </tr>
    `).join('');
}

// ==================== TIME OFF (GOVERNMENT LEAVE + CUSTOM PERMISSION TYPES) ====================
function populateTimeOffTypeSelect() {
    const sel = document.getElementById('timeoff-type');
    if (!sel) return;
    sel.innerHTML = `
        <optgroup label="Cuti Resmi Pemerintah (UU Ketenagakerjaan &amp; UU KIA)">
            ${GOVERNMENT_LEAVE_TYPES.map(g => `<option value="${escapeHtml(g.name)}">${escapeHtml(g.name)} (${g.defaultDays} Hari${g.deductsQuota ? ' - Potong Kuota' : ' - Hak Pemerintah'})</option>`).join('')}
        </optgroup>
        <optgroup label="Jenis Izin Perusahaan">
            ${permissionTypesData.map(p => `<option value="${escapeHtml(p.name)}">${escapeHtml(p.name)} (Maks ${p.maxDays} Hari${p.needDoc ? ' • Lampiran' : ''})</option>`).join('')}
        </optgroup>
    `;
    onTimeOffTypeChange();
}

function onTimeOffTypeChange() {
    const val = document.getElementById('timeoff-type')?.value || '';
    const daysInput = document.getElementById('timeoff-days');
    const hintEl = document.getElementById('timeoff-rule-hint');

    const gov = GOVERNMENT_LEAVE_TYPES.find(g => g.name === val);
    const perm = permissionTypesData.find(p => p.name === val);

    if (gov) {
        if (daysInput) daysInput.value = String(gov.defaultDays);
        if (hintEl) hintEl.textContent = gov.rule;
    } else if (perm) {
        if (daysInput) daysInput.value = '1';
        if (hintEl) hintEl.textContent = `Izin perusahaan: maksimal ${perm.maxDays} hari${perm.needDoc ? ' (wajib lampiran keterangan).' : '.'}`;
    } else if (hintEl) {
        hintEl.textContent = '';
    }
}

function openTimeOffModal() {
    populateTimeOffTypeSelect();
    const startInput = document.getElementById('timeoff-start');
    if (startInput && !startInput.value) startInput.value = new Date().toISOString().slice(0, 10);
    document.getElementById('timeoff-modal')?.classList.remove('hidden');
}

function closeTimeOffModal() {
    document.getElementById('timeoff-modal')?.classList.add('hidden');
}

function submitTimeOff(e) {
    e.preventDefault();
    const type = document.getElementById('timeoff-type')?.value || 'Cuti Tahunan';
    const startDate = document.getElementById('timeoff-start')?.value || new Date().toISOString().slice(0, 10);
    const days = Math.max(1, Number(document.getElementById('timeoff-days')?.value || 1));
    const reason = (document.getElementById('timeoff-reason')?.value || '').trim();

    const hierarchy = approvalHierarchies.timeoff || [{ level: 1, approverName: 'Eliana' }];
    const chain = hierarchy.map((h, idx) => ({
        level: h.level,
        approverName: h.approverName,
        status: idx === 0 ? 'Pending' : 'Waiting',
        time: '-'
    }));

    timeOffRequests.unshift({
        id: 'TO-' + Math.floor(100 + Math.random() * 900),
        employeeName: currentUser?.name || 'Taufik',
        employeeNik: currentUser?.nik || 'EMP-2026-003',
        type,
        startDate,
        days,
        reason,
        status: 'Pending',
        currentLevel: 1,
        totalLevels: chain.length,
        chain
    });

    document.getElementById('timeoff-form')?.reset();
    closeTimeOffModal();
    renderTimeOffList();
    renderDashboardAnalytics();
    renderReportsSummary();
    showToast(`Pengajuan ${type} dikirim ke Level 1 (${chain[0].approverName}).`, 'success');
}

function approveTimeOffLevel(id) {
    const req = timeOffRequests.find(r => r.id === id);
    if (!req || req.status !== 'Pending') return;

    const currentStep = req.chain.find(c => c.level === req.currentLevel);
    if (currentStep) {
        currentStep.status = 'Approved';
        currentStep.time = `${getShortDate()}, ${getTimeHHMM()}`;
    }

    if (req.currentLevel < req.totalLevels) {
        req.currentLevel += 1;
        const nextStep = req.chain.find(c => c.level === req.currentLevel);
        if (nextStep) nextStep.status = 'Pending';
        showToast(`Disetujui Level ${req.currentLevel - 1}. Diteruskan ke Level ${req.currentLevel} (${nextStep?.approverName}).`, 'info');
    } else {
        req.status = 'Approved';
        if (req.type === 'Cuti Tahunan') {
            const emp = employeesData.find(e => e.name === req.employeeName);
            if (emp) emp.leaveBalance = Math.max(0, emp.leaveBalance - req.days);
            if (currentUser && currentUser.name === req.employeeName) syncUserUI();
        }
        showToast(`Pengajuan ${req.id} mendapat Final Approval!`, 'success');
    }

    renderTimeOffList();
    renderDashboardAnalytics();
    renderWhosOff();
}

function rejectTimeOff(id) {
    const req = timeOffRequests.find(r => r.id === id);
    if (!req || req.status !== 'Pending') return;
    const currentStep = req.chain.find(c => c.level === req.currentLevel);
    if (currentStep) {
        currentStep.status = 'Rejected';
        currentStep.time = `${getShortDate()}, ${getTimeHHMM()}`;
    }
    req.status = 'Rejected';
    renderTimeOffList();
    renderDashboardAnalytics();
    showToast(`Pengajuan ${req.id} ditolak.`, 'warning');
}

function renderTimeOffList() {
    const container = document.getElementById('timeoff-list-container');
    const summaryEl = document.getElementById('timeoff-hierarchy-summary');
    const badge = document.getElementById('badge-timeoff');

    const chainText = (approvalHierarchies.timeoff || []).map(h => `Lv.${h.level} ${h.approverName}`).join(' → ');
    if (summaryEl) summaryEl.textContent = `Alur Approval: ${chainText}`;

    const pendingCount = timeOffRequests.filter(r => r.status === 'Pending').length;
    if (badge) {
        badge.textContent = String(pendingCount);
        badge.classList.toggle('hidden', pendingCount === 0);
    }

    if (!container) return;
    if (!timeOffRequests.length) {
        container.innerHTML = '<div class="p-8 text-center text-xs text-slate-400">Belum ada pengajuan cuti atau izin.</div>';
        return;
    }

    container.innerHTML = timeOffRequests.map(req => {
        const currentStep = req.chain.find(c => c.level === req.currentLevel);
        const canApprove = req.status === 'Pending' && (currentRole === 'hr_admin' || (currentUser && currentStep?.approverName === currentUser.name));
        const statusColor = req.status === 'Approved' ? 'bg-emerald-50 text-emerald-700' : req.status === 'Rejected' ? 'bg-rose-50 text-rose-700' : 'bg-amber-50 text-amber-700';

        return `
            <div class="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div class="space-y-2">
                    <div class="flex flex-wrap items-center gap-2">
                        <span class="text-sm font-bold text-slate-900">${escapeHtml(req.employeeName)}</span>
                        <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700">${escapeHtml(req.type)}</span>
                        <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${statusColor}">${escapeHtml(req.status === 'Pending' ? `Menunggu Level ${req.currentLevel}/${req.totalLevels}` : req.status)}</span>
                    </div>
                    <p class="text-xs text-slate-500">Mulai: <strong class="text-slate-700">${escapeHtml(req.startDate)}</strong> (${req.days} hari) • ${escapeHtml(req.reason)}</p>
                    <div class="flex flex-wrap items-center gap-1.5 pt-1">
                        ${req.chain.map(step => {
                            const cls = step.status === 'Approved' ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : step.status === 'Rejected' ? 'bg-rose-50 text-rose-700 border-rose-200'
                                : step.status === 'Pending' ? 'bg-blue-50 text-[#1D5BD6] border-blue-200'
                                : 'bg-slate-50 text-slate-400 border-slate-200';
                            return `<span class="px-2 py-0.5 rounded-lg border text-[10px] font-semibold ${cls}">Lv.${step.level} ${escapeHtml(step.approverName)} (${escapeHtml(step.status)})</span>`;
                        }).join('<span class="text-slate-300 text-xs">&rarr;</span>')}
                    </div>
                </div>
                ${canApprove ? `
                <div class="flex items-center gap-2 shrink-0">
                    <button onclick="approveTimeOffLevel('${escapeHtml(req.id)}')" class="px-3.5 py-2 bg-[#1D5BD6] hover:bg-[#1649B0] text-white text-xs font-semibold rounded-xl">Setujui (Level ${req.currentLevel})</button>
                    <button onclick="rejectTimeOff('${escapeHtml(req.id)}')" class="px-3.5 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold rounded-xl">Tolak</button>
                </div>` : ''}
            </div>`;
    }).join('');
}

// ==================== REIMBURSEMENT ====================
function openReimbursementModal() {
    const dateInput = document.getElementById('reimb-date');
    if (dateInput && !dateInput.value) dateInput.value = new Date().toISOString().slice(0, 10);
    document.getElementById('reimbursement-modal')?.classList.remove('hidden');
}

function closeReimbursementModal() {
    document.getElementById('reimbursement-modal')?.classList.add('hidden');
}

function toggleMoreReimbursementBalances() {
    showMoreBalances = !showMoreBalances;
    const btn = document.getElementById('btn-reimb-view-more');
    if (btn) {
        btn.innerHTML = showMoreBalances
            ? '<span>View less</span><i class="fa-solid fa-arrow-up text-[10px]"></i>'
            : '<span>View more</span><i class="fa-solid fa-arrow-down text-[10px]"></i>';
    }
    renderReimbursements();
}

function submitReimbursement(e) {
    e.preventDefault();
    const category = document.getElementById('reimb-category')?.value || 'Medical Claim';
    const date = document.getElementById('reimb-date')?.value || new Date().toISOString().slice(0, 10);
    const amount = Number(document.getElementById('reimb-amount')?.value || 0);
    const desc = (document.getElementById('reimb-desc')?.value || '').trim();
    const fileInput = document.getElementById('reimb-receipt');
    const receiptName = fileInput?.files?.[0]?.name || '';

    const bal = reimbursementBalances.find(b => b.name === category);
    if (bal && amount > bal.available) {
        showToast(`Nominal melebihi saldo ${category} (${formatRupiah(bal.available)}).`, 'error');
        return;
    }

    const hierarchy = approvalHierarchies.reimbursement || [{ level: 1, approverName: 'Eliana' }];
    const chain = hierarchy.map((h, idx) => ({
        level: h.level,
        approverName: h.approverName,
        status: idx === 0 ? 'Pending' : 'Waiting',
        time: '-'
    }));

    reimbursementRequests.unshift({
        id: 'RMB-' + Date.now().toString().slice(-4),
        employeeName: currentUser?.name || 'Taufik',
        employeeNik: currentUser?.nik || 'EMP-2026-003',
        category,
        amount,
        date,
        submittedAt: `${getShortDate()}, ${getTimeHHMM()}`,
        desc,
        receiptName,
        status: 'Pending',
        currentLevel: 1,
        totalLevels: chain.length,
        chain
    });

    document.getElementById('reimbursement-form')?.reset();
    closeReimbursementModal();
    renderReimbursements();
    renderDashboardAnalytics();
    showToast(`Klaim ${category} senilai ${formatRupiah(amount)} dikirim ke Level 1.`, 'success');
}

function approveReimbursementLevel(id) {
    const req = reimbursementRequests.find(r => r.id === id);
    if (!req || req.status !== 'Pending') return;
    const currentStep = req.chain.find(c => c.level === req.currentLevel);
    if (currentStep) {
        currentStep.status = 'Approved';
        currentStep.time = `${getShortDate()}, ${getTimeHHMM()}`;
    }

    if (req.currentLevel < req.totalLevels) {
        req.currentLevel += 1;
        const nextStep = req.chain.find(c => c.level === req.currentLevel);
        if (nextStep) nextStep.status = 'Pending';
        showToast(`Review Level ${req.currentLevel - 1} disetujui. Lanjut ke Final (${nextStep?.approverName}).`, 'info');
    } else {
        req.status = 'Approved';
        const bal = reimbursementBalances.find(b => b.name === req.category);
        if (bal) bal.available = Math.max(0, bal.available - req.amount);
        showToast(`Klaim ${req.category} (${formatRupiah(req.amount)}) Final Approved!`, 'success');
    }
    renderReimbursements();
    renderDashboardAnalytics();
}

function rejectReimbursement(id) {
    const req = reimbursementRequests.find(r => r.id === id);
    if (!req || req.status !== 'Pending') return;
    const currentStep = req.chain.find(c => c.level === req.currentLevel);
    if (currentStep) {
        currentStep.status = 'Rejected';
        currentStep.time = `${getShortDate()}, ${getTimeHHMM()}`;
    }
    req.status = 'Rejected';
    renderReimbursements();
    renderDashboardAnalytics();
    showToast(`Klaim reimbursement ${req.id} ditolak.`, 'warning');
}

function renderReimbursements() {
    const balContainer = document.getElementById('reimbursement-balances-list');
    if (balContainer) {
        const items = showMoreBalances ? reimbursementBalances : reimbursementBalances.filter(b => b.primary);
        balContainer.innerHTML = items.map(b => `
            <div class="pb-3 border-b border-slate-100 last:border-0 last:pb-0">
                <p class="text-sm font-bold text-slate-900">${escapeHtml(b.name)}</p>
                <div class="flex items-center justify-between text-xs mt-1">
                    <span class="text-slate-500">Available balance</span>
                    <strong class="text-sm font-bold text-slate-900">${formatRupiah(b.available)}</strong>
                </div>
            </div>
        `).join('');
    }

    const badge = document.getElementById('badge-reimbursement');
    const pendingTotal = reimbursementRequests.filter(r => r.status === 'Pending').length;
    if (badge) {
        badge.textContent = String(pendingTotal);
        badge.classList.toggle('hidden', pendingTotal === 0);
    }

    const listContainer = document.getElementById('reimbursement-list-container');
    if (!listContainer) return;

    const mFilter = document.getElementById('reimb-filter-month')?.value || 'ALL';
    const sFilter = document.getElementById('reimb-filter-status')?.value || 'ALL';

    const filtered = reimbursementRequests.filter(r => {
        if (mFilter !== 'ALL' && !r.date.startsWith(mFilter)) return false;
        if (sFilter !== 'ALL' && r.status !== sFilter) return false;
        return true;
    });

    if (!filtered.length) {
        listContainer.innerHTML = '<div class="p-8 text-center text-xs text-slate-400">Belum ada pengajuan reimbursement.</div>';
        return;
    }

    listContainer.innerHTML = filtered.map(r => {
        const currentStep = r.chain.find(c => c.level === r.currentLevel);
        const canApprove = r.status === 'Pending' && (currentRole === 'hr_admin' || (currentUser && currentStep?.approverName === currentUser.name));
        const stageText = r.status === 'Approved' ? 'Final' : r.status === 'Rejected' ? 'Rejected' : (r.currentLevel === r.totalLevels ? 'Final Review' : `Review (Lv.${r.currentLevel})`);
        const pillClass = r.status === 'Approved' ? 'bg-emerald-50 text-emerald-700' : r.status === 'Rejected' ? 'bg-rose-50 text-rose-700' : 'bg-amber-50 text-amber-700';

        return `
            <div class="p-5 space-y-2.5">
                <div class="flex items-start justify-between gap-3">
                    <div>
                        <span class="text-[11px] text-slate-400 block">${escapeHtml(r.submittedAt)}</span>
                        <p class="text-sm font-bold text-slate-900">${escapeHtml(stageText)} • ${escapeHtml(r.category)}</p>
                        <p class="text-xs text-slate-500">${escapeHtml(r.employeeName)} — ${escapeHtml(r.desc)}</p>
                    </div>
                    <strong class="text-sm font-bold text-slate-900 shrink-0">${formatRupiah(r.amount)}</strong>
                </div>
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex flex-wrap items-center gap-1.5">
                        <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${pillClass}">${escapeHtml(r.status)}</span>
                        ${r.receiptName ? `<span class="text-[11px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded-lg"><i class="fa-solid fa-paperclip mr-1"></i>${escapeHtml(r.receiptName)}</span>` : ''}
                    </div>
                    ${canApprove ? `
                    <div class="flex items-center gap-2">
                        <button onclick="approveReimbursementLevel('${escapeHtml(r.id)}')" class="px-3 py-1.5 bg-[#1D5BD6] hover:bg-[#1649B0] text-white text-xs font-semibold rounded-lg">Approve (Lv.${r.currentLevel})</button>
                        <button onclick="rejectReimbursement('${escapeHtml(r.id)}')" class="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold rounded-lg">Reject</button>
                    </div>` : ''}
                </div>
            </div>`;
    }).join('');
}

// ==================== EMPLOYEES CRUD + PHOTO + SALARY RECOMMENDATION ====================
function populateEmployeeModalDropdowns() {
    const levelSel = document.getElementById('emp-form-level');
    if (levelSel) {
        levelSel.innerHTML = salaryRangesData.map(r => `<option value="${escapeHtml(r.level)}">${escapeHtml(r.level)}</option>`).join('');
    }
    const statusSel = document.getElementById('emp-form-status');
    if (statusSel) {
        statusSel.innerHTML = employeeStatusesData.map(s => `<option value="${escapeHtml(s.name)}">${escapeHtml(s.name)}</option>`).join('');
    }
    const shiftSel = document.getElementById('emp-form-shift');
    if (shiftSel) {
        shiftSel.innerHTML = shiftsData.map(s => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.name)} (${escapeHtml(s.start)}-${escapeHtml(s.end)})</option>`).join('');
    }
    const filterSel = document.getElementById('employee-status-filter');
    if (filterSel) {
        const cur = filterSel.value || 'ALL';
        filterSel.innerHTML = `<option value="ALL">Semua Status</option>` + employeeStatusesData.map(s => `<option value="${escapeHtml(s.name)}">${escapeHtml(s.name)}</option>`).join('');
        filterSel.value = cur;
    }
}

function updateEmployeeSalaryHint() {
    const level = document.getElementById('emp-form-level')?.value || 'Staff';
    const salary = document.getElementById('emp-form-salary')?.value || 0;
    const hintEl = document.getElementById('emp-salary-range-hint');
    if (!hintEl) return;
    const res = getSalaryRangeCheck(level, salary);
    hintEl.textContent = res.label;
    hintEl.className = `text-[10px] mt-1 font-semibold ${res.status === 'ok' ? 'text-emerald-600' : res.status === 'low' || res.status === 'high' ? 'text-amber-600' : 'text-[#1D5BD6]'}`;
}

function previewEmployeePhoto(e) {
    const file = e.target?.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
        pendingEmpPhotoDataUrl = evt.target.result;
        const img = document.getElementById('emp-photo-preview');
        const init = document.getElementById('emp-photo-initials');
        if (img) {
            img.src = pendingEmpPhotoDataUrl;
            img.classList.remove('hidden');
        }
        init?.classList.add('hidden');
    };
    reader.readAsDataURL(file);
}

function clearEmployeePhoto() {
    pendingEmpPhotoDataUrl = null;
    const input = document.getElementById('emp-form-photo');
    const img = document.getElementById('emp-photo-preview');
    const init = document.getElementById('emp-photo-initials');
    if (input) input.value = '';
    if (img) { img.src = ''; img.classList.add('hidden'); }
    init?.classList.remove('hidden');
}

function openEmployeeModal(editNik = null) {
    populateEmployeeModalDropdowns();
    syncRoleDisplayNamesUI();
    const form = document.getElementById('employee-form');
    form?.reset();

    const editField = document.getElementById('emp-form-edit-nik');
    const titleEl = document.getElementById('employee-modal-title');
    const nikInput = document.getElementById('emp-form-nik');
    const img = document.getElementById('emp-photo-preview');
    const init = document.getElementById('emp-photo-initials');

    if (editNik) {
        const emp = employeesData.find(e => e.nik === editNik);
        if (!emp) return;
        if (editField) editField.value = emp.nik;
        if (titleEl) titleEl.textContent = `Edit Data Karyawan — ${emp.name}`;
        if (nikInput) nikInput.value = emp.nik;
        document.getElementById('emp-form-name').value = emp.name;
        document.getElementById('emp-form-email').value = emp.email;
        document.getElementById('emp-form-phone').value = emp.phone || '';
        document.getElementById('emp-form-role').value = emp.role;
        document.getElementById('emp-form-division').value = emp.division;
        document.getElementById('emp-form-level').value = emp.jobLevel || 'Staff';
        document.getElementById('emp-form-status').value = emp.employmentStatus || employeeStatusesData[0]?.name;
        document.getElementById('emp-form-joindate').value = emp.joinDate || '2026-01-01';
        document.getElementById('emp-form-shift').value = emp.shiftId || shiftsData[0]?.id;
        document.getElementById('emp-form-salary').value = emp.salary || 7000000;
        document.getElementById('emp-form-approle').value = emp.appRole || 'employee';
        document.getElementById('emp-form-address').value = emp.address || '';

        pendingEmpPhotoDataUrl = emp.photo || null;
        if (emp.photo && img) {
            img.src = emp.photo;
            img.classList.remove('hidden');
            init?.classList.add('hidden');
        } else {
            img?.classList.add('hidden');
            if (init) { init.textContent = getInitials(emp.name); init.classList.remove('hidden'); }
        }
    } else {
        if (editField) editField.value = '';
        if (titleEl) titleEl.textContent = 'Tambah Karyawan Baru';
        if (nikInput) nikInput.value = `EMP-2026-${String(employeesData.length + 1).padStart(3, '0')}`;
        document.getElementById('emp-form-joindate').value = new Date().toISOString().slice(0, 10);
        pendingEmpPhotoDataUrl = null;
        img?.classList.add('hidden');
        if (init) { init.textContent = 'HR'; init.classList.remove('hidden'); }
    }

    updateEmployeeSalaryHint();
    document.getElementById('employee-modal')?.classList.remove('hidden');
}

function closeEmployeeModal() {
    document.getElementById('employee-modal')?.classList.add('hidden');
}

function saveEmployee(e) {
    e.preventDefault();
    const editNik = document.getElementById('emp-form-edit-nik')?.value;
    const nik = (document.getElementById('emp-form-nik')?.value || '').trim();
    const name = (document.getElementById('emp-form-name')?.value || '').trim();
    const email = (document.getElementById('emp-form-email')?.value || '').trim();
    const phone = (document.getElementById('emp-form-phone')?.value || '').trim();
    const role = (document.getElementById('emp-form-role')?.value || '').trim();
    const division = (document.getElementById('emp-form-division')?.value || '').trim();
    const jobLevel = document.getElementById('emp-form-level')?.value || 'Staff';
    const employmentStatus = document.getElementById('emp-form-status')?.value || 'PKWT';
    const joinDate = document.getElementById('emp-form-joindate')?.value || new Date().toISOString().slice(0, 10);
    const shiftId = document.getElementById('emp-form-shift')?.value || shiftsData[0]?.id;
    const salary = Number(document.getElementById('emp-form-salary')?.value || 0);
    const appRole = document.getElementById('emp-form-approle')?.value || 'employee';
    const address = (document.getElementById('emp-form-address')?.value || '').trim();

    if (editNik) {
        const emp = employeesData.find(x => x.nik === editNik);
        if (emp) {
            Object.assign(emp, { nik, name, email, phone, role, division, jobLevel, employmentStatus, joinDate, shiftId, salary, appRole, address, photo: pendingEmpPhotoDataUrl });
            if (currentUser && currentUser.nik === editNik) syncUserUI();
        }
        showToast(`Data karyawan ${name} berhasil diperbarui.`, 'success');
    } else {
        if (employeesData.some(x => x.nik === nik)) {
            showToast(`NIK ${nik} sudah terdaftar.`, 'error');
            return;
        }
        employeesData.push({
            nik, name, email, phone, address, joinDate, role, division, appRole,
            password: '12345', employmentStatus, jobLevel, salary,
            photo: pendingEmpPhotoDataUrl, shiftId, leaveBalance: 12,
            todayStatus: 'Belum Absen', todayCheckIn: '-'
        });
        showToast(`Karyawan baru ${name} berhasil ditambahkan.`, 'success');
    }

    closeEmployeeModal();
    renderAllViews();
}

function confirmDeleteEmployee(nik) {
    const emp = employeesData.find(e => e.nik === nik);
    if (!emp) return;
    if (currentUser && currentUser.nik === nik) {
        showToast('Tidak dapat menghapus akun yang sedang aktif login.', 'warning');
        return;
    }
    openDeleteConfirm(`Hapus karyawan "${emp.name}" (${emp.nik}) dari direktori?`, () => {
        employeesData = employeesData.filter(e => e.nik !== nik);
        window.employeesData = employeesData;
        renderAllViews();
        showToast(`Karyawan ${emp.name} telah dihapus.`, 'info');
    });
}

function renderEmployees() {
    populateEmployeeModalDropdowns();
    const grid = document.getElementById('employees-grid');
    if (!grid) return;
    const q = (document.getElementById('employee-search')?.value || '').trim().toLowerCase();
    const stFilter = document.getElementById('employee-status-filter')?.value || 'ALL';

    const list = employeesData.filter(e => {
        if (stFilter !== 'ALL' && e.employmentStatus !== stFilter) return false;
        if (q && !e.name.toLowerCase().includes(q) && !e.division.toLowerCase().includes(q) && !e.role.toLowerCase().includes(q) && !e.nik.toLowerCase().includes(q)) return false;
        return true;
    });

    const badgeColor = {
        blue: 'bg-blue-50 text-[#1D5BD6]',
        emerald: 'bg-emerald-50 text-emerald-700',
        amber: 'bg-amber-50 text-amber-700',
        indigo: 'bg-indigo-50 text-indigo-700',
        rose: 'bg-rose-50 text-rose-700',
        slate: 'bg-slate-100 text-slate-700'
    };

    grid.innerHTML = list.map(emp => {
        const shift = getUserShift(emp);
        const stObj = employeeStatusesData.find(s => s.name === emp.employmentStatus);
        const stClass = badgeColor[stObj?.color] || 'bg-slate-100 text-slate-700';
        const salCheck = getSalaryRangeCheck(emp.jobLevel, emp.salary);

        return `
            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3 flex flex-col justify-between">
                <div>
                    <div class="flex items-start gap-3">
                        <div class="w-12 h-12 rounded-2xl bg-brand-600 text-white font-bold text-sm flex items-center justify-center shrink-0 overflow-hidden border border-slate-200">
                            ${emp.photo ? `<img src="${emp.photo}" class="w-full h-full object-cover" alt="${escapeHtml(emp.name)}">` : escapeHtml(getInitials(emp.name))}
                        </div>
                        <div class="min-w-0 flex-1">
                            <h3 class="text-sm font-bold text-slate-900 truncate">${escapeHtml(emp.name)}</h3>
                            <p class="text-xs text-slate-500 truncate">${escapeHtml(emp.role)} • ${escapeHtml(emp.division)}</p>
                            <div class="flex flex-wrap gap-1 mt-1">
                                <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${stClass}">${escapeHtml(emp.employmentStatus)}</span>
                                <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-700">${escapeHtml(emp.jobLevel || 'Staff')}</span>
                                <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${emp.appRole === 'hr_admin' ? 'bg-indigo-50 text-indigo-700' : 'bg-slate-50 text-slate-500'}">${escapeHtml(getRoleDisplayName(emp.appRole))}</span>
                            </div>
                        </div>
                    </div>
                    <div class="pt-3 mt-3 border-t border-slate-100 text-xs space-y-1.5">
                        <div class="flex justify-between"><span class="text-slate-400">NIK</span><span class="font-mono font-semibold text-slate-700">${escapeHtml(emp.nik)}</span></div>
                        <div class="flex justify-between"><span class="text-slate-400">Kontak</span><span class="text-slate-700 truncate">${escapeHtml(emp.phone || emp.email)}</span></div>
                        <div class="flex justify-between"><span class="text-slate-400">Gaji Pokok</span><span class="font-semibold text-slate-900">${formatRupiah(emp.salary)}</span></div>
                        <div class="text-[10px] ${salCheck.status === 'ok' ? 'text-emerald-600' : 'text-amber-600'} font-medium truncate">${escapeHtml(salCheck.label)}</div>
                        <div class="flex justify-between"><span class="text-slate-400">Shift</span><span class="font-semibold text-slate-800">${escapeHtml(shift?.name || '-')}</span></div>
                    </div>
                </div>
                <div class="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                    <button type="button" onclick="openEmployeeModal('${escapeHtml(emp.nik)}')" class="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl flex items-center gap-1">
                        <i class="fa-solid fa-pen"></i><span>Edit</span>
                    </button>
                    <button type="button" onclick="confirmDeleteEmployee('${escapeHtml(emp.nik)}')" class="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold rounded-xl flex items-center gap-1">
                        <i class="fa-solid fa-trash"></i><span>Hapus</span>
                    </button>
                </div>
            </div>`;
    }).join('') || '<div class="col-span-full py-10 text-center text-xs text-slate-400">Tidak ada karyawan yang sesuai filter.</div>';
}

// ==================== RECRUITMENT PIPELINE & APPROVAL ====================
function openCandidateModal() {
    const levelSel = document.getElementById('cand-level');
    if (levelSel) {
        levelSel.innerHTML = salaryRangesData.map(r => `<option value="${escapeHtml(r.level)}">${escapeHtml(r.level)}</option>`).join('');
    }
    document.getElementById('candidate-form')?.reset();
    updateCandidateSalaryHint();
    document.getElementById('candidate-modal')?.classList.remove('hidden');
}

function closeCandidateModal() {
    document.getElementById('candidate-modal')?.classList.add('hidden');
}

function updateCandidateSalaryHint() {
    const level = document.getElementById('cand-level')?.value || 'Staff';
    const sal = document.getElementById('cand-salary')?.value || 0;
    const hint = document.getElementById('cand-salary-hint');
    if (hint) hint.textContent = getSalaryRangeCheck(level, sal).label;
}

function saveCandidate(e) {
    e.preventDefault();
    const cand = {
        id: 'CND-' + Math.floor(100 + Math.random() * 900),
        name: (document.getElementById('cand-name')?.value || '').trim(),
        position: (document.getElementById('cand-position')?.value || '').trim(),
        division: (document.getElementById('cand-division')?.value || '').trim(),
        jobLevel: document.getElementById('cand-level')?.value || 'Staff',
        expectedSalary: Number(document.getElementById('cand-salary')?.value || 0),
        email: (document.getElementById('cand-email')?.value || '').trim(),
        notes: (document.getElementById('cand-notes')?.value || '').trim(),
        stage: 'Screening',
        currentLevel: 1,
        totalLevels: (approvalHierarchies.recruitment || []).length || 1,
        chain: [],
        convertedToEmployee: false
    };
    recruitmentCandidatesData.unshift(cand);
    closeCandidateModal();
    renderRecruitmentList();
    showToast(`Kandidat ${cand.name} masuk ke tahap Screening.`, 'success');
}

function advanceCandidateStage(id) {
    const cand = recruitmentCandidatesData.find(c => c.id === id);
    if (!cand) return;
    const order = ['Screening', 'HR Interview', 'User Interview', 'Offering', 'Approval'];
    const idx = order.indexOf(cand.stage);
    if (idx === -1 || idx >= order.length - 1) return;

    const nextStage = order[idx + 1];
    cand.stage = nextStage;

    if (nextStage === 'Approval') {
        const hier = approvalHierarchies.recruitment || [{ level: 1, approverName: 'Eliana' }];
        cand.currentLevel = 1;
        cand.totalLevels = hier.length;
        cand.chain = hier.map((h, i) => ({
            level: h.level,
            approverName: h.approverName,
            status: i === 0 ? 'Pending' : 'Waiting',
            time: '-'
        }));
        showToast(`${cand.name} masuk tahap Approval Level 1 (${cand.chain[0].approverName}).`, 'info');
    } else {
        showToast(`${cand.name} lanjut ke tahap ${nextStage}.`, 'success');
    }
    renderRecruitmentList();
    renderDashboardAnalytics();
}

function approveCandidateLevel(id) {
    const cand = recruitmentCandidatesData.find(c => c.id === id);
    if (!cand || cand.stage !== 'Approval') return;
    const step = cand.chain.find(s => s.level === cand.currentLevel);
    if (step) {
        step.status = 'Approved';
        step.time = `${getShortDate()}, ${getTimeHHMM()}`;
    }

    if (cand.currentLevel < cand.totalLevels) {
        cand.currentLevel += 1;
        const next = cand.chain.find(s => s.level === cand.currentLevel);
        if (next) next.status = 'Pending';
        showToast(`Approval Level ${cand.currentLevel - 1} selesai. Lanjut ke Level ${cand.currentLevel}.`, 'info');
    } else {
        cand.stage = 'Hired';
        showToast(`${cand.name} mendapat Final Approval & berstatus HIRED!`, 'success');
    }
    renderRecruitmentList();
    renderDashboardAnalytics();
}

function rejectCandidate(id) {
    const cand = recruitmentCandidatesData.find(c => c.id === id);
    if (!cand) return;
    cand.stage = 'Rejected';
    renderRecruitmentList();
    renderDashboardAnalytics();
    showToast(`Kandidat ${cand.name} ditandai Rejected.`, 'warning');
}

function hireCandidateToDirectory(id) {
    const cand = recruitmentCandidatesData.find(c => c.id === id);
    if (!cand || cand.convertedToEmployee) return;

    const newNik = `EMP-2026-${String(employeesData.length + 1).padStart(3, '0')}`;
    employeesData.push({
        nik: newNik,
        name: cand.name,
        email: cand.email,
        phone: '-',
        address: 'Indonesia',
        joinDate: new Date().toISOString().slice(0, 10),
        role: cand.position,
        division: cand.division,
        appRole: 'employee',
        password: '12345',
        employmentStatus: 'Probation',
        jobLevel: cand.jobLevel,
        salary: cand.expectedSalary,
        photo: null,
        shiftId: shiftsData[0]?.id || 'shift-regular',
        leaveBalance: 12,
        todayStatus: 'Belum Absen',
        todayCheckIn: '-'
    });

    lifecycleProcessesData.unshift({
        id: 'LC-' + Date.now().toString().slice(-4),
        type: 'onboarding',
        employeeName: cand.name,
        employeeNik: newNik,
        role: cand.position,
        effectiveDate: new Date().toISOString().slice(0, 10),
        pic: currentUser?.name || 'Eliana',
        checklist: [
            { label: 'Verifikasi dokumen KTP, NPWP, Ijazah & Rekening Bank', done: false },
            { label: 'Penandatanganan Kontrak Kerja & NDA', done: false },
            { label: 'Pembuatan akun Email & HRIS Live Attendance', done: false },
            { label: 'Serah terima ID Card & perlengkapan kerja', done: false },
            { label: 'Orientasi budaya perusahaan & pengenalan shift', done: false }
        ],
        signedDocs: []
    });

    cand.convertedToEmployee = true;
    renderAllViews();
    showToast(`${cand.name} ditambahkan ke Direktori & proses Onboarding dimulai!`, 'success');
}

function renderRecruitmentList() {
    const summaryEl = document.getElementById('recruitment-stage-summary');
    const stageBadges = ['Screening', 'HR Interview', 'User Interview', 'Offering', 'Approval', 'Hired'];
    if (summaryEl) {
        summaryEl.innerHTML = stageBadges.map(st => {
            const cnt = recruitmentCandidatesData.filter(c => c.stage === st).length;
            return `
                <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
                    <span class="text-[11px] font-semibold text-slate-400 block">${escapeHtml(st)}</span>
                    <strong class="text-xl font-bold text-slate-900">${cnt}</strong>
                </div>`;
        }).join('');
    }

    const badge = document.getElementById('badge-recruitment');
    const activeCount = recruitmentCandidatesData.filter(c => c.stage !== 'Hired' && c.stage !== 'Rejected').length;
    if (badge) {
        badge.textContent = String(activeCount);
        badge.classList.toggle('hidden', activeCount === 0);
    }

    const container = document.getElementById('recruitment-list-container');
    if (!container) return;
    const filter = document.getElementById('recruitment-stage-filter')?.value || 'ALL';
    const list = recruitmentCandidatesData.filter(c => filter === 'ALL' || c.stage === filter);

    if (!list.length) {
        container.innerHTML = '<div class="p-8 text-center text-xs text-slate-400">Belum ada kandidat pada tahap ini.</div>';
        return;
    }

    container.innerHTML = list.map(c => {
        const salCheck = getSalaryRangeCheck(c.jobLevel, c.expectedSalary);
        const isApproval = c.stage === 'Approval';
        const isHired = c.stage === 'Hired';
        const isRejected = c.stage === 'Rejected';
        const stagePill = isHired ? 'bg-emerald-50 text-emerald-700' : isRejected ? 'bg-rose-50 text-rose-700' : isApproval ? 'bg-amber-50 text-amber-700' : 'bg-blue-50 text-[#1D5BD6]';

        return `
            <div class="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div class="space-y-1.5">
                    <div class="flex flex-wrap items-center gap-2">
                        <span class="text-sm font-bold text-slate-900">${escapeHtml(c.name)}</span>
                        <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700">${escapeHtml(c.position)} (${escapeHtml(c.jobLevel)})</span>
                        <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${stagePill}">${escapeHtml(c.stage)}</span>
                    </div>
                    <p class="text-xs text-slate-500">Divisi ${escapeHtml(c.division)} • Expected Salary: <strong class="text-slate-800">${formatRupiah(c.expectedSalary)}</strong> <span class="text-[11px] text-[#1D5BD6]">(${escapeHtml(salCheck.label)})</span></p>
                    <p class="text-xs text-slate-500">${escapeHtml(c.notes || '-')}</p>
                    ${c.chain.length ? `
                    <div class="flex flex-wrap items-center gap-1.5 pt-1">
                        ${c.chain.map(s => `<span class="px-2 py-0.5 rounded-lg border text-[10px] font-semibold ${s.status === 'Approved' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : s.status === 'Pending' ? 'bg-blue-50 text-[#1D5BD6] border-blue-200' : 'bg-slate-50 text-slate-400 border-slate-200'}">Lv.${s.level} ${escapeHtml(s.approverName)} (${escapeHtml(s.status)})</span>`).join('<span class="text-slate-300 text-xs">&rarr;</span>')}
                    </div>` : ''}
                </div>
                <div class="flex flex-wrap items-center gap-2 shrink-0">
                    ${(!isApproval && !isHired && !isRejected) ? `<button onclick="advanceCandidateStage('${escapeHtml(c.id)}')" class="px-3.5 py-2 bg-[#1D5BD6] hover:bg-[#1649B0] text-white text-xs font-semibold rounded-xl">Lanjut Tahap Berikutnya &rarr;</button>` : ''}
                    ${isApproval ? `<button onclick="approveCandidateLevel('${escapeHtml(c.id)}')" class="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-xl">Approve (Lv.${c.currentLevel})</button>` : ''}
                    ${(isHired && !c.convertedToEmployee) ? `<button onclick="hireCandidateToDirectory('${escapeHtml(c.id)}')" class="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl">+ Masuk Karyawan &amp; Onboarding</button>` : ''}
                    ${(isHired && c.convertedToEmployee) ? `<span class="px-3 py-1.5 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-xl">Sudah Masuk Onboarding ✓</span>` : ''}
                    ${(!isHired && !isRejected) ? `<button onclick="rejectCandidate('${escapeHtml(c.id)}')" class="px-3 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold rounded-xl">Tolak</button>` : ''}
                </div>
            </div>`;
    }).join('');
}

// ==================== ONBOARDING & OFFBOARDING + DIGITAL SIGNATURE ====================
function switchLifecycleView(type) {
    lifecycleViewType = type;
    const onBtn = document.getElementById('lc-tab-onboarding');
    const offBtn = document.getElementById('lc-tab-offboarding');
    if (type === 'onboarding') {
        onBtn?.classList.add('bg-slate-900', 'text-white');
        onBtn?.classList.remove('text-slate-600');
        offBtn?.classList.remove('bg-slate-900', 'text-white');
        offBtn?.classList.add('text-slate-600');
    } else {
        offBtn?.classList.add('bg-slate-900', 'text-white');
        offBtn?.classList.remove('text-slate-600');
        onBtn?.classList.remove('bg-slate-900', 'text-white');
        onBtn?.classList.add('text-slate-600');
    }
    renderLifecycleList();
}

function openLifecycleModal(type) {
    document.getElementById('lifecycle-form-type').value = type;
    document.getElementById('lifecycle-modal-title').textContent = type === 'onboarding' ? 'Mulai Proses Onboarding' : 'Mulai Proses Offboarding';
    const empSel = document.getElementById('lifecycle-emp-select');
    if (empSel) {
        empSel.innerHTML = employeesData.map(e => `<option value="${escapeHtml(e.nik)}">${escapeHtml(e.name)} (${escapeHtml(e.role)})</option>`).join('');
    }
    document.getElementById('lifecycle-effective-date').value = new Date().toISOString().slice(0, 10);
    document.getElementById('lifecycle-modal')?.classList.remove('hidden');
}

function closeLifecycleModal() {
    document.getElementById('lifecycle-modal')?.classList.add('hidden');
}

function submitLifecycleProcess(e) {
    e.preventDefault();
    const type = document.getElementById('lifecycle-form-type')?.value || 'onboarding';
    const nik = document.getElementById('lifecycle-emp-select')?.value;
    const emp = employeesData.find(x => x.nik === nik);
    if (!emp) return;

    const checklist = type === 'onboarding'
        ? [
            { label: 'Verifikasi dokumen KTP, NPWP, Ijazah & Rekening Bank', done: false },
            { label: 'Penandatanganan Kontrak Kerja & NDA', done: false },
            { label: 'Pembuatan akun Email & HRIS Live Attendance', done: false },
            { label: 'Serah terima ID Card & perlengkapan kerja', done: false },
            { label: 'Orientasi budaya perusahaan & pengenalan shift', done: false }
        ]
        : [
            { label: 'Penerimaan surat pengunduran diri / persetujuan akhir', done: false },
            { label: 'Serah terima tugas & dokumentasi pekerjaan (Handover)', done: false },
            { label: 'Pengembalian laptop, akses pintu & ID Card', done: false },
            { label: 'Penonaktifan akun email & akses sistem', done: false },
            { label: 'Exit Interview & penandatanganan form clearance', done: false }
        ];

    lifecycleProcessesData.unshift({
        id: 'LC-' + Date.now().toString().slice(-4),
        type,
        employeeName: emp.name,
        employeeNik: emp.nik,
        role: emp.role,
        effectiveDate: document.getElementById('lifecycle-effective-date')?.value || new Date().toISOString().slice(0, 10),
        pic: (document.getElementById('lifecycle-pic')?.value || 'Eliana').trim(),
        checklist,
        signedDocs: []
    });

    closeLifecycleModal();
    switchLifecycleView(type);
    showToast(`Proses ${type} untuk ${emp.name} berhasil dibuat.`, 'success');
}

function toggleLifecycleTask(procId, taskIdx) {
    const proc = lifecycleProcessesData.find(p => p.id === procId);
    if (!proc || !proc.checklist[taskIdx]) return;
    proc.checklist[taskIdx].done = !proc.checklist[taskIdx].done;
    renderLifecycleList();
}

function renderLifecycleList() {
    const container = document.getElementById('lifecycle-list-container');
    if (!container) return;
    const list = lifecycleProcessesData.filter(p => p.type === lifecycleViewType);

    if (!list.length) {
        container.innerHTML = `<div class="col-span-full bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-400">Belum ada proses ${lifecycleViewType}.</div>`;
        return;
    }

    container.innerHTML = list.map(proc => {
        const doneCount = proc.checklist.filter(c => c.done).length;
        const pct = Math.round((doneCount / proc.checklist.length) * 100);
        return `
            <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
                <div class="flex items-start justify-between gap-3">
                    <div>
                        <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${proc.type === 'onboarding' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}">${escapeHtml(proc.type)}</span>
                        <h3 class="text-base font-bold text-slate-900 mt-1">${escapeHtml(proc.employeeName)}</h3>
                        <p class="text-xs text-slate-500">${escapeHtml(proc.role)} • Efektif ${escapeHtml(proc.effectiveDate)} • PIC: ${escapeHtml(proc.pic)}</p>
                    </div>
                    <span class="text-sm font-bold text-[#1D5BD6]">${pct}%</span>
                </div>

                <div class="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div class="h-full bg-[#1D5BD6] rounded-full transition-all" style="width: ${pct}%"></div>
                </div>

                <div class="space-y-2">
                    ${proc.checklist.map((item, idx) => `
                        <label class="flex items-start gap-2.5 text-xs cursor-pointer p-2 rounded-xl hover:bg-slate-50">
                            <input type="checkbox" ${item.done ? 'checked' : ''} onchange="toggleLifecycleTask('${escapeHtml(proc.id)}', ${idx})" class="w-4 h-4 accent-[#1D5BD6] mt-0.5">
                            <span class="${item.done ? 'line-through text-slate-400' : 'text-slate-700 font-medium'}">${escapeHtml(item.label)}</span>
                        </label>
                    `).join('')}
                </div>

                ${proc.signedDocs.length ? `
                <div class="pt-3 border-t border-slate-100 space-y-2">
                    <span class="text-[11px] font-bold text-slate-700 block">Dokumen Ditandatangani:</span>
                    ${proc.signedDocs.map(doc => `
                        <div class="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs">
                            <div>
                                <p class="font-semibold text-emerald-900">${escapeHtml(doc.title)}</p>
                                <p class="text-[10px] text-emerald-700">Ditandatangani ${escapeHtml(doc.signedAt)}</p>
                            </div>
                            <img src="${doc.signatureData}" class="h-9 w-20 object-contain bg-white rounded border border-emerald-200 p-0.5" alt="Tanda tangan">
                        </div>
                    `).join('')}
                </div>` : ''}

                <div class="pt-2 flex justify-end">
                    <button type="button" onclick="openSignatureModal('${escapeHtml(proc.id)}')" class="px-4 py-2 bg-[#1D5BD6] hover:bg-[#1649B0] text-white text-xs font-semibold rounded-xl flex items-center gap-1.5">
                        <i class="fa-solid fa-signature"></i><span>Form Template &amp; Tanda Tangan</span>
                    </button>
                </div>
            </div>`;
    }).join('');
}

function openSignatureModal(procId) {
    activeSignatureProcessId = procId;
    const proc = lifecycleProcessesData.find(p => p.id === procId);
    if (!proc) return;

    const templates = DOCUMENT_TEMPLATES[proc.type] || DOCUMENT_TEMPLATES.onboarding;
    const sel = document.getElementById('sig-template-select');
    if (sel) {
        sel.innerHTML = templates.map(t => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.title)}</option>`).join('');
    }
    document.getElementById('sig-modal-title').textContent = `Form Template ${proc.type === 'onboarding' ? 'Onboarding' : 'Offboarding'} — ${proc.employeeName}`;
    renderSignatureTemplatePreview();
    document.getElementById('signature-modal')?.classList.remove('hidden');
    initSignaturePad();
}

function closeSignatureModal() {
    document.getElementById('signature-modal')?.classList.add('hidden');
    activeSignatureProcessId = null;
}

function renderSignatureTemplatePreview() {
    const proc = lifecycleProcessesData.find(p => p.id === activeSignatureProcessId);
    const tplId = document.getElementById('sig-template-select')?.value;
    const templates = DOCUMENT_TEMPLATES[proc?.type || 'onboarding'] || [];
    const tpl = templates.find(t => t.id === tplId) || templates[0];
    const previewEl = document.getElementById('sig-document-preview');
    if (!previewEl || !tpl || !proc) return;

    previewEl.innerHTML = `
        <h4 class="font-bold text-slate-900 text-sm">${escapeHtml(tpl.title)}</h4>
        <p class="text-[11px] text-slate-500">Nama: <strong>${escapeHtml(proc.employeeName)}</strong> (${escapeHtml(proc.employeeNik)}) • Jabatan: <strong>${escapeHtml(proc.role)}</strong> • Tanggal Efektif: <strong>${escapeHtml(proc.effectiveDate)}</strong></p>
        <p class="pt-2 border-t border-slate-200 text-xs text-slate-700">${escapeHtml(tpl.body)}</p>
    `;
}

function initSignaturePad() {
    const canvas = document.getElementById('signature-pad-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    sigPadHasStroke = false;

    const getPos = (evt) => {
        const rect = canvas.getBoundingClientRect();
        const clientX = evt.touches ? evt.touches[0].clientX : evt.clientX;
        const clientY = evt.touches ? evt.touches[0].clientY : evt.clientY;
        return {
            x: ((clientX - rect.left) / rect.width) * canvas.width,
            y: ((clientY - rect.top) / rect.height) * canvas.height
        };
    };

    const start = (evt) => {
        evt.preventDefault();
        sigPadDrawing = true;
        sigPadHasStroke = true;
        const pos = getPos(evt);
        ctx.beginPath();
        ctx.moveTo(pos.x, pos.y);
    };
    const move = (evt) => {
        if (!sigPadDrawing) return;
        evt.preventDefault();
        const pos = getPos(evt);
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
    };
    const end = () => { sigPadDrawing = false; };

    canvas.onmousedown = start;
    canvas.onmousemove = move;
    canvas.onmouseup = end;
    canvas.onmouseleave = end;
    canvas.ontouchstart = start;
    canvas.ontouchmove = move;
    canvas.ontouchend = end;
}

function clearSignaturePad() {
    const canvas = document.getElementById('signature-pad-canvas');
    if (!canvas) return;
    canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
    sigPadHasStroke = false;
}

function saveSignedDocument() {
    if (!sigPadHasStroke) {
        showToast('Silakan bubuhkan tanda tangan pada kotak terlebih dahulu.', 'warning');
        return;
    }
    const proc = lifecycleProcessesData.find(p => p.id === activeSignatureProcessId);
    const canvas = document.getElementById('signature-pad-canvas');
    const tplId = document.getElementById('sig-template-select')?.value;
    const templates = DOCUMENT_TEMPLATES[proc?.type || 'onboarding'] || [];
    const tpl = templates.find(t => t.id === tplId) || templates[0];
    if (!proc || !canvas || !tpl) return;

    proc.signedDocs.push({
        id: tpl.id,
        title: tpl.title,
        signedAt: `${getShortDate()}, ${getTimeHHMM()}`,
        signatureData: canvas.toDataURL('image/png')
    });

    // Auto check contract/clearance task
    const targetTask = proc.checklist.find(c => /tanda|kontrak|clearance/i.test(c.label));
    if (targetTask) targetTask.done = true;

    closeSignatureModal();
    renderLifecycleList();
    showToast(`Dokumen "${tpl.title}" berhasil ditandatangani & disimpan!`, 'success');
}

// ==================== SETTINGS: HOLIDAYS, STATUS, SALARY RANGE, JENIS IZIN ====================
function renderRegularWorkdays() {
    const el = document.getElementById('regular-workdays-list');
    if (!el) return;
    el.innerHTML = workdaysConfig.map((w, idx) => `
        <label class="flex items-center justify-between p-2.5 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer">
            <span class="text-xs font-semibold text-slate-800">${escapeHtml(w.label)}</span>
            <input type="checkbox" ${w.active ? 'checked' : ''} onchange="workdaysConfig[${idx}].active = this.checked" class="w-4 h-4 accent-[#1D5BD6]">
        </label>
    `).join('');
}

function saveRegularWorkdays() {
    checkTodayHolidayBanner();
    showToast('Jadwal hari kerja & libur regular disimpan.', 'success');
}

function toggleAutoGovHoliday(checked) {
    autoGovHoliday = checked;
    checkTodayHolidayBanner();
    showToast(checked ? 'Kalender libur nasional pemerintah diaktifkan.' : 'Deteksi otomatis libur nasional dinonaktifkan.', 'info');
}

function syncGovernmentHolidays(notify = false) {
    GOVERNMENT_HOLIDAYS_2026.forEach(gov => {
        if (!holidaysData.some(h => h.date === gov.date && h.name === gov.name)) {
            holidaysData.push({ ...gov });
        }
    });
    holidaysData.sort((a, b) => a.date.localeCompare(b.date));
    renderHolidaysList();
    checkTodayHolidayBanner();
    if (notify) showToast('Kalender libur nasional resmi Pemerintah RI 2026 berhasil disinkronkan!', 'success');
}

function saveCustomHoliday(e) {
    e.preventDefault();
    const date = document.getElementById('holiday-input-date')?.value;
    const name = (document.getElementById('holiday-input-name')?.value || '').trim();
    const type = document.getElementById('holiday-input-type')?.value || 'Libur Nasional';
    if (!date || !name) return;

    holidaysData.push({ id: 'hol-' + Date.now(), date, name, type, source: 'Custom HR' });
    holidaysData.sort((a, b) => a.date.localeCompare(b.date));
    document.getElementById('holiday-input-name').value = '';
    renderHolidaysList();
    checkTodayHolidayBanner();
    showToast(`Hari libur "${name}" ditambahkan.`, 'success');
}

function deleteHoliday(id) {
    holidaysData = holidaysData.filter(h => h.id !== id);
    renderHolidaysList();
    checkTodayHolidayBanner();
    showToast('Hari libur dihapus.', 'info');
}

function renderHolidaysList() {
    const container = document.getElementById('holidays-list-container');
    if (!container) return;
    const month = document.getElementById('holiday-month-filter')?.value || 'ALL';
    const list = holidaysData.filter(h => month === 'ALL' || h.date.startsWith(month));

    container.innerHTML = list.map(h => `
        <div class="py-3 flex items-center justify-between gap-3">
            <div>
                <div class="flex items-center gap-2">
                    <span class="font-mono text-xs font-bold text-[#1D5BD6]">${escapeHtml(h.date)}</span>
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${h.type === 'Cuti Bersama' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'}">${escapeHtml(h.type)}</span>
                </div>
                <p class="text-xs font-semibold text-slate-900 mt-0.5">${escapeHtml(h.name)}</p>
            </div>
            <button type="button" onclick="deleteHoliday('${escapeHtml(h.id)}')" class="text-rose-500 hover:text-rose-700 text-xs p-1.5"><i class="fa-solid fa-trash"></i></button>
        </div>
    `).join('') || '<p class="py-6 text-center text-xs text-slate-400">Tidak ada hari libur pada bulan ini.</p>';
}

// Employee Statuses Master CRUD
function renderMasterEmpStatuses() {
    const el = document.getElementById('master-emp-statuses-list');
    if (!el) return;
    el.innerHTML = employeeStatusesData.map(s => `
        <div class="p-2.5 rounded-xl border border-slate-200 flex items-center justify-between gap-2 text-xs">
            <span class="font-semibold text-slate-800">${escapeHtml(s.name)}</span>
            <div class="flex items-center gap-1.5">
                <button type="button" onclick="editEmployeeStatusItem('${escapeHtml(s.id)}')" class="text-slate-500 hover:text-[#1D5BD6] p-1"><i class="fa-solid fa-pen"></i></button>
                <button type="button" onclick="deleteEmployeeStatusItem('${escapeHtml(s.id)}')" class="text-rose-500 hover:text-rose-700 p-1"><i class="fa-solid fa-trash"></i></button>
            </div>
        </div>
    `).join('');
}

function saveEmployeeStatusItem(e) {
    e.preventDefault();
    const editId = document.getElementById('emp-status-edit-id')?.value;
    const name = (document.getElementById('emp-status-input-name')?.value || '').trim();
    const color = document.getElementById('emp-status-input-color')?.value || 'blue';
    if (!name) return;

    if (editId) {
        const item = employeeStatusesData.find(s => s.id === editId);
        if (item) {
            const oldName = item.name;
            item.name = name;
            item.color = color;
            employeesData.forEach(emp => { if (emp.employmentStatus === oldName) emp.employmentStatus = name; });
        }
        showToast(`Status "${name}" diperbarui.`, 'success');
    } else {
        employeeStatusesData.push({ id: 'stat-' + Date.now(), name, color });
        showToast(`Status "${name}" ditambahkan.`, 'success');
    }
    resetEmpStatusForm();
    renderAllViews();
}

function editEmployeeStatusItem(id) {
    const item = employeeStatusesData.find(s => s.id === id);
    if (!item) return;
    document.getElementById('emp-status-edit-id').value = item.id;
    document.getElementById('emp-status-input-name').value = item.name;
    document.getElementById('emp-status-input-color').value = item.color;
    document.getElementById('emp-status-submit-btn').textContent = 'Update';
    document.getElementById('emp-status-cancel-btn')?.classList.remove('hidden');
}

function deleteEmployeeStatusItem(id) {
    if (employeeStatusesData.length <= 1) { showToast('Minimal harus ada 1 status karyawan.', 'warning'); return; }
    employeeStatusesData = employeeStatusesData.filter(s => s.id !== id);
    renderAllViews();
    showToast('Status karyawan dihapus.', 'info');
}

function resetEmpStatusForm() {
    document.getElementById('emp-status-edit-id').value = '';
    document.getElementById('emp-status-input-name').value = '';
    document.getElementById('emp-status-submit-btn').textContent = 'Simpan';
    document.getElementById('emp-status-cancel-btn')?.classList.add('hidden');
}

// Salary Range Master CRUD
function renderMasterSalaryRanges() {
    const el = document.getElementById('master-salary-ranges-list');
    if (!el) return;
    el.innerHTML = salaryRangesData.map(r => `
        <div class="p-2.5 rounded-xl border border-slate-200 flex items-center justify-between gap-2 text-xs">
            <div>
                <p class="font-bold text-slate-900">${escapeHtml(r.level)}</p>
                <p class="text-[11px] text-slate-500">${formatRupiah(r.min)} - ${formatRupiah(r.max)}</p>
            </div>
            <div class="flex items-center gap-1.5">
                <button type="button" onclick="editSalaryRangeItem('${escapeHtml(r.id)}')" class="text-slate-500 hover:text-[#1D5BD6] p-1"><i class="fa-solid fa-pen"></i></button>
                <button type="button" onclick="deleteSalaryRangeItem('${escapeHtml(r.id)}')" class="text-rose-500 hover:text-rose-700 p-1"><i class="fa-solid fa-trash"></i></button>
            </div>
        </div>
    `).join('');
}

function saveSalaryRangeItem(e) {
    e.preventDefault();
    const editId = document.getElementById('salary-range-edit-id')?.value;
    const level = (document.getElementById('salary-range-level')?.value || '').trim();
    const min = Number(document.getElementById('salary-range-min')?.value || 0);
    const max = Number(document.getElementById('salary-range-max')?.value || 0);
    if (!level || max < min) {
        showToast('Pastikan nilai Max Gaji >= Min Gaji.', 'error');
        return;
    }

    if (editId) {
        const item = salaryRangesData.find(r => r.id === editId);
        if (item) { item.level = level; item.min = min; item.max = max; }
        showToast(`Range gaji level ${level} diperbarui.`, 'success');
    } else {
        salaryRangesData.push({ id: 'sal-' + Date.now(), level, min, max });
        showToast(`Range gaji level ${level} ditambahkan.`, 'success');
    }
    resetSalaryRangeForm();
    renderAllViews();
}

function editSalaryRangeItem(id) {
    const item = salaryRangesData.find(r => r.id === id);
    if (!item) return;
    document.getElementById('salary-range-edit-id').value = item.id;
    document.getElementById('salary-range-level').value = item.level;
    document.getElementById('salary-range-min').value = String(item.min);
    document.getElementById('salary-range-max').value = String(item.max);
    document.getElementById('salary-range-submit-btn').textContent = 'Update';
    document.getElementById('salary-range-cancel-btn')?.classList.remove('hidden');
}

function deleteSalaryRangeItem(id) {
    if (salaryRangesData.length <= 1) return;
    salaryRangesData = salaryRangesData.filter(r => r.id !== id);
    renderAllViews();
    showToast('Range gaji dihapus.', 'info');
}

function resetSalaryRangeForm() {
    document.getElementById('salary-range-edit-id').value = '';
    document.getElementById('salary-range-level').value = '';
    document.getElementById('salary-range-min').value = '';
    document.getElementById('salary-range-max').value = '';
    document.getElementById('salary-range-submit-btn').textContent = 'Simpan Range Gaji';
    document.getElementById('salary-range-cancel-btn')?.classList.add('hidden');
}

// Permission Types (Jenis Izin) Master CRUD
function renderMasterPermissionTypes() {
    const el = document.getElementById('master-permission-types-list');
    if (!el) return;
    el.innerHTML = permissionTypesData.map(p => `
        <div class="p-2.5 rounded-xl border border-slate-200 flex items-center justify-between gap-2 text-xs">
            <div>
                <p class="font-semibold text-slate-900">${escapeHtml(p.name)}</p>
                <p class="text-[10px] text-slate-500">Maks ${p.maxDays} hari • ${p.needDoc ? 'Wajib lampiran' : 'Tanpa lampiran'}</p>
            </div>
            <div class="flex items-center gap-1.5">
                <button type="button" onclick="editPermissionTypeItem('${escapeHtml(p.id)}')" class="text-slate-500 hover:text-[#1D5BD6] p-1"><i class="fa-solid fa-pen"></i></button>
                <button type="button" onclick="deletePermissionTypeItem('${escapeHtml(p.id)}')" class="text-rose-500 hover:text-rose-700 p-1"><i class="fa-solid fa-trash"></i></button>
            </div>
        </div>
    `).join('');
}

function savePermissionTypeItem(e) {
    e.preventDefault();
    const editId = document.getElementById('perm-type-edit-id')?.value;
    const name = (document.getElementById('perm-type-name')?.value || '').trim();
    const maxDays = Math.max(1, Number(document.getElementById('perm-type-maxdays')?.value || 1));
    const needDoc = Boolean(document.getElementById('perm-type-needdoc')?.checked);
    if (!name) return;

    if (editId) {
        const item = permissionTypesData.find(p => p.id === editId);
        if (item) { item.name = name; item.maxDays = maxDays; item.needDoc = needDoc; }
        showToast(`Jenis izin "${name}" diperbarui.`, 'success');
    } else {
        permissionTypesData.push({ id: 'perm-' + Date.now(), name, maxDays, needDoc });
        showToast(`Jenis izin "${name}" ditambahkan.`, 'success');
    }
    resetPermissionTypeForm();
    renderMasterPermissionTypes();
    populateTimeOffTypeSelect();
}

function editPermissionTypeItem(id) {
    const item = permissionTypesData.find(p => p.id === id);
    if (!item) return;
    document.getElementById('perm-type-edit-id').value = item.id;
    document.getElementById('perm-type-name').value = item.name;
    document.getElementById('perm-type-maxdays').value = String(item.maxDays);
    document.getElementById('perm-type-needdoc').checked = item.needDoc;
    document.getElementById('perm-type-submit-btn').textContent = 'Update';
    document.getElementById('perm-type-cancel-btn')?.classList.remove('hidden');
}

function deletePermissionTypeItem(id) {
    permissionTypesData = permissionTypesData.filter(p => p.id !== id);
    renderMasterPermissionTypes();
    populateTimeOffTypeSelect();
    showToast('Jenis izin dihapus.', 'info');
}

function resetPermissionTypeForm() {
    document.getElementById('perm-type-edit-id').value = '';
    document.getElementById('perm-type-name').value = '';
    document.getElementById('perm-type-maxdays').value = '1';
    document.getElementById('perm-type-needdoc').checked = false;
    document.getElementById('perm-type-submit-btn').textContent = 'Simpan Jenis Izin';
    document.getElementById('perm-type-cancel-btn')?.classList.add('hidden');
}

// ==================== SETTINGS: SHIFTS, LIVE ATTENDANCE, HIERARCHY, ANNOUNCEMENT, ACL ====================
function renderShiftsManagement() {
    const listEl = document.getElementById('shifts-list-container');
    if (listEl) {
        listEl.innerHTML = shiftsData.map(s => `
            <div class="p-3 rounded-xl border border-slate-200 bg-slate-50/60 flex items-center justify-between gap-2">
                <div>
                    <p class="text-xs font-bold text-slate-900">${escapeHtml(s.name)}</p>
                    <p class="text-[11px] text-slate-500">${escapeHtml(s.start)} - ${escapeHtml(s.end)} • Istirahat ${s.breakMinutes}m • Toleransi ${s.lateTolerance}m</p>
                </div>
                ${shiftsData.length > 1 ? `<button type="button" onclick="deleteShift('${escapeHtml(s.id)}')" class="text-rose-500 hover:text-rose-700 p-1.5 text-xs"><i class="fa-solid fa-trash"></i></button>` : ''}
            </div>
        `).join('');
    }

    const tbody = document.getElementById('employee-shift-assign-body');
    if (tbody) {
        tbody.innerHTML = employeesData.map(emp => `
            <tr>
                <td class="py-3 px-4">
                    <p class="font-semibold text-slate-900">${escapeHtml(emp.name)}</p>
                    <p class="text-[10px] text-slate-400">${escapeHtml(emp.nik)} • ${escapeHtml(emp.division)}</p>
                </td>
                <td class="py-3 px-4 text-slate-600">${escapeHtml(emp.role)}</td>
                <td class="py-3 px-4">
                    <select onchange="assignEmployeeShift('${escapeHtml(emp.nik)}', this.value)" class="px-3 py-1.5 text-xs font-semibold border border-slate-200 rounded-xl bg-white focus:outline-none">
                        ${shiftsData.map(s => `<option value="${escapeHtml(s.id)}" ${emp.shiftId === s.id ? 'selected' : ''}>${escapeHtml(s.name)} (${escapeHtml(s.start)} - ${escapeHtml(s.end)})</option>`).join('')}
                    </select>
                </td>
            </tr>
        `).join('');
    }
}

function saveNewShift(e) {
    e.preventDefault();
    const name = (document.getElementById('shift-input-name')?.value || '').trim();
    const start = document.getElementById('shift-input-start')?.value || '08:00';
    const end = document.getElementById('shift-input-end')?.value || '17:00';
    const breakMinutes = Number(document.getElementById('shift-input-break')?.value || 60);
    const lateTolerance = Number(document.getElementById('shift-input-tolerance')?.value || 10);
    if (!name) return;
    shiftsData.push({ id: 'shift-' + Date.now(), name, start, end, breakMinutes, lateTolerance });
    document.getElementById('shift-input-name').value = '';
    renderShiftsManagement();
    showToast(`Shift "${name}" berhasil ditambahkan.`, 'success');
}

function deleteShift(id) {
    if (shiftsData.length <= 1) return;
    shiftsData = shiftsData.filter(s => s.id !== id);
    const fallbackId = shiftsData[0].id;
    employeesData.forEach(emp => { if (emp.shiftId === id) emp.shiftId = fallbackId; });
    updateActiveShiftDisplay();
    renderShiftsManagement();
    renderEmployees();
    showToast('Shift berhasil dihapus.', 'info');
}

function assignEmployeeShift(nik, shiftId) {
    const emp = employeesData.find(e => e.nik === nik);
    if (!emp) return;
    emp.shiftId = shiftId;
    if (currentUser && currentUser.nik === nik) updateActiveShiftDisplay();
    renderEmployees();
    showToast(`Shift untuk ${emp.name} berhasil diperbarui.`, 'success');
}

function saveLiveAttendanceSetup() {
    liveAttendanceConfig.selfieRequired = Boolean(document.getElementById('toggle-selfie-required')?.checked);
    liveAttendanceConfig.noteMandatory = Boolean(document.getElementById('toggle-note-mandatory')?.checked);
    liveAttendanceConfig.faceRecognition = Boolean(document.getElementById('toggle-face-recognition')?.checked);
    liveAttendanceConfig.strictFace = Boolean(document.getElementById('check-strict-face')?.checked);
    liveAttendanceConfig.maskFace = Boolean(document.getElementById('check-mask-face')?.checked);
    liveAttendanceConfig.livenessDetection = Boolean(document.getElementById('toggle-liveness-detection')?.checked);
    liveAttendanceConfig.unusualGps = Boolean(document.getElementById('toggle-unusual-gps')?.checked);
    liveAttendanceConfig.breakAlert = Boolean(document.getElementById('toggle-break-alert')?.checked);

    const pill = document.getElementById('live-selfie-info-pill');
    if (pill) {
        pill.innerHTML = liveAttendanceConfig.selfieRequired
            ? '<i class="fa-solid fa-circle-info text-slate-500"></i><span>Selfie image is required to clock in and clock out</span>'
            : '<i class="fa-solid fa-circle-info text-slate-500"></i><span>Quick clock in and clock out enabled</span>';
    }
    showToast('Pengaturan Live Attendance disimpan.', 'success');
}

function renderApprovalHierarchyEditor() {
    const modSelect = document.getElementById('hierarchy-module-select');
    const mod = modSelect?.value || 'timeoff';
    const levels = approvalHierarchies[mod] || [];
    const titleMap = {
        timeoff: 'Alur Persetujuan: Cuti & Izin',
        reimbursement: 'Alur Persetujuan: Benefit Reimbursement',
        recruitment: 'Alur Persetujuan: Recruitment & Offering',
        attendance_correction: 'Alur Persetujuan: Koreksi Absensi & Shift'
    };
    document.getElementById('hierarchy-editor-title').textContent = titleMap[mod] || 'Alur Persetujuan';
    document.getElementById('hierarchy-level-count').textContent = `${levels.length} Level`;

    const addSelect = document.getElementById('hierarchy-add-approver');
    if (addSelect) {
        addSelect.innerHTML = employeesData.map(e => `<option value="${escapeHtml(e.name)}">${escapeHtml(e.name)} (${escapeHtml(e.role)})</option>`).join('');
    }

    const listEl = document.getElementById('hierarchy-levels-list');
    if (!listEl) return;
    listEl.innerHTML = levels.map((lvl, idx) => `
        <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 flex items-center justify-between gap-3">
            <div class="flex items-center gap-3 flex-1">
                <span class="w-8 h-8 rounded-full bg-[#1D5BD6] text-white text-xs font-bold flex items-center justify-center shrink-0">${idx + 1}</span>
                <div class="flex-1">
                    <span class="text-[11px] font-semibold text-slate-500 block">Level ${idx + 1} ${idx === levels.length - 1 ? '(Final Approval)' : ''}</span>
                    <select onchange="updateApprovalLevelApprover(${idx}, this.value)" class="mt-0.5 w-full px-3 py-1.5 text-xs font-semibold border border-slate-200 rounded-lg bg-white">
                        ${employeesData.map(e => `<option value="${escapeHtml(e.name)}" ${lvl.approverName === e.name ? 'selected' : ''}>${escapeHtml(e.name)} — ${escapeHtml(e.role)}</option>`).join('')}
                    </select>
                </div>
            </div>
            ${levels.length > 1 ? `<button type="button" onclick="removeApprovalLevel(${idx})" class="text-rose-500 hover:text-rose-700 p-1.5 text-xs"><i class="fa-solid fa-trash"></i></button>` : ''}
        </div>
    `).join('');
}

function addApprovalLevel() {
    const mod = document.getElementById('hierarchy-module-select')?.value || 'timeoff';
    const approverName = document.getElementById('hierarchy-add-approver')?.value || 'Eliana';
    if (!approvalHierarchies[mod]) approvalHierarchies[mod] = [];
    const nextLevel = approvalHierarchies[mod].length + 1;
    approvalHierarchies[mod].push({ level: nextLevel, approverName, approverTitle: `Approval Level ${nextLevel}` });
    renderApprovalHierarchyEditor();
}

function removeApprovalLevel(index) {
    const mod = document.getElementById('hierarchy-module-select')?.value || 'timeoff';
    const list = approvalHierarchies[mod];
    if (!list || list.length <= 1) return;
    list.splice(index, 1);
    list.forEach((item, i) => { item.level = i + 1; });
    renderApprovalHierarchyEditor();
}

function updateApprovalLevelApprover(index, val) {
    const mod = document.getElementById('hierarchy-module-select')?.value || 'timeoff';
    if (approvalHierarchies[mod]?.[index]) approvalHierarchies[mod][index].approverName = val;
}

function saveApprovalHierarchy() {
    renderTimeOffList();
    renderReimbursements();
    renderRecruitmentList();
    showToast('Hirarki approval berhasil disimpan dan diterapkan!', 'success');
}

function toggleAnnouncementCriteria() {
    const selected = document.querySelector('input[name="announce-target"]:checked')?.value || 'all';
    document.getElementById('announce-criteria-box')?.classList.toggle('hidden', selected !== 'criteria');
}

function publishAnnouncement(e) {
    e.preventDefault();
    const targetType = document.querySelector('input[name="announce-target"]:checked')?.value || 'all';
    const targetCriteria = targetType === 'all' ? 'Semua Karyawan' : (document.getElementById('announce-criteria-value')?.value || 'Human Resources');
    const category = document.getElementById('announce-category')?.value || 'General';
    const title = (document.getElementById('announce-title')?.value || '').trim();
    const content = (document.getElementById('announce-content')?.value || '').trim();
    const formLink = document.getElementById('announce-form-link')?.value || '';
    const attachInput = document.getElementById('announce-attachment');
    const attachmentName = attachInput?.files?.[0]?.name || '';
    if (!title || !content) return;

    announcementsData.unshift({
        id: 'ANN-' + Date.now(),
        title, content, category, targetType, targetCriteria, formLink, attachmentName,
        authorName: currentUser?.name || 'Admin HR',
        authorRole: getRoleDisplayName(currentRole),
        createdAt: `${getShortDate()}, ${getTimeHHMM()}`
    });

    document.getElementById('announcement-form')?.reset();
    toggleAnnouncementCriteria();
    renderAnnouncementsFeed();
    renderSettingsAnnouncements();
    showToast('Announcement berhasil dipublikasikan!', 'success');
}

function deleteAnnouncement(id) {
    announcementsData = announcementsData.filter(a => a.id !== id);
    renderAnnouncementsFeed();
    renderSettingsAnnouncements();
    showToast('Announcement dihapus.', 'info');
}

function renderSettingsAnnouncements() {
    const container = document.getElementById('settings-announcements-list');
    if (!container) return;
    if (!announcementsData.length) {
        container.innerHTML = '<p class="text-xs text-slate-400">Belum ada announcement terbit.</p>';
        return;
    }
    container.innerHTML = announcementsData.map(a => `
        <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-1.5">
            <div class="flex items-start justify-between gap-2">
                <div>
                    <span class="text-[10px] font-bold text-[#1D5BD6] bg-blue-50 px-2 py-0.5 rounded-full">${escapeHtml(a.category)} • ${escapeHtml(a.targetCriteria)}</span>
                    <h4 class="text-xs font-bold text-slate-900 mt-1">${escapeHtml(a.title)}</h4>
                </div>
                <button type="button" onclick="deleteAnnouncement('${escapeHtml(a.id)}')" class="text-rose-500 hover:text-rose-700 text-xs p-1"><i class="fa-solid fa-trash"></i></button>
            </div>
            <p class="text-[11px] text-slate-600 line-clamp-2">${escapeHtml(a.content)}</p>
            <p class="text-[10px] text-slate-400">Oleh ${escapeHtml(a.authorName)} • ${escapeHtml(a.createdAt)}</p>
        </div>
    `).join('');
}

// ACL Module & Dashboard Checklist (Dashboard can now be checked/unchecked!)
function renderPermissionCheckboxes() {
    const role = document.getElementById('acl-role-selector')?.value || 'employee';
    const container = document.getElementById('acl-checkbox-list');
    const widgetsEl = document.getElementById('acl-dashboard-widgets-list');
    const activeMods = rolePermissions[role] || [];
    const activeWidgets = dashboardWidgetPermissions[role] || [];

    if (container) {
        container.innerHTML = ALL_MODULES.map(mod => `
            <label class="flex items-start gap-3 p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer">
                <input type="checkbox" class="acl-module-cb w-4 h-4 accent-brand-600 mt-0.5" value="${mod.id}" ${activeMods.includes(mod.id) ? 'checked' : ''}>
                <div>
                    <span class="text-xs font-bold text-slate-900 block">${escapeHtml(mod.label)}</span>
                    <span class="text-[11px] text-slate-500">${escapeHtml(mod.desc)}</span>
                </div>
            </label>
        `).join('');
    }

    if (widgetsEl) {
        widgetsEl.innerHTML = DASHBOARD_WIDGETS.map(w => `
            <label class="flex items-center gap-2.5 p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer text-xs font-semibold text-slate-800">
                <input type="checkbox" class="acl-dash-widget-cb w-4 h-4 accent-[#1D5BD6]" value="${w.id}" ${activeWidgets.includes(w.id) ? 'checked' : ''}>
                <span>${escapeHtml(w.label)}</span>
            </label>
        `).join('');
    }
}

function saveRolePermissions() {
    const role = document.getElementById('acl-role-selector')?.value || 'employee';
    const selectedMods = Array.from(document.querySelectorAll('.acl-module-cb:checked')).map(cb => cb.value);
    const selectedWidgets = Array.from(document.querySelectorAll('.acl-dash-widget-cb:checked')).map(cb => cb.value);

    if (!selectedMods.length) {
        showToast('Minimal harus ada 1 menu yang dicentang.', 'warning');
        return;
    }

    rolePermissions[role] = selectedMods;
    dashboardWidgetPermissions[role] = selectedWidgets;
    applyRolePermissions();
    showToast(`Hak akses menu & Dashboard untuk ${getRoleDisplayName(role)} diterapkan!`, 'success');
}

// ==================== EXCEL REPORTS ====================
function renderReportsSummary() {
    document.getElementById('report-count-attendance').textContent = `${attendanceLogs.length} Record`;
    document.getElementById('report-count-employees').textContent = `${employeesData.length} Karyawan`;
    document.getElementById('report-count-timeoff').textContent = `${timeOffRequests.length} Pengajuan`;

    const tbody = document.getElementById('reports-preview-body');
    if (tbody) {
        tbody.innerHTML = employeesData.map(e => `
            <tr>
                <td class="py-3 px-6 font-mono text-slate-600">${escapeHtml(e.nik)}</td>
                <td class="py-3 px-6 font-semibold text-slate-900">${escapeHtml(e.name)}</td>
                <td class="py-3 px-6 text-slate-600">${escapeHtml(e.role)}</td>
                <td class="py-3 px-6 text-slate-600">${escapeHtml(e.division)}</td>
                <td class="py-3 px-6"><span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-700">${escapeHtml(e.todayStatus)}</span></td>
                <td class="py-3 px-6 font-mono text-slate-700">${escapeHtml(e.todayCheckIn)}</td>
            </tr>
        `).join('');
    }
}

function ensureXlsxLoaded() {
    if (typeof XLSX === 'undefined') {
        showToast('Library Excel masih dimuat, coba sesaat lagi.', 'warning');
        return false;
    }
    return true;
}

function downloadEmployeeTemplate() {
    if (!ensureXlsxLoaded()) return;
    const rows = [{ NIK: 'EMP-2026-004', Nama: 'Budi Santoso', Email: 'budi@hris.co.id', Jabatan: 'Staff', Divisi: 'Operasional', Level: 'Staff', Status: 'PKWT', Gaji: 6500000, RoleAkses: 'employee' }];
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Template_Karyawan');
    XLSX.writeFile(wb, 'Template_Import_Karyawan.xlsx');
}

function importEmployeesExcel(e) {
    const file = e.target?.files?.[0];
    if (!file || !ensureXlsxLoaded()) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
        try {
            const wb = XLSX.read(evt.target.result, { type: 'binary' });
            const sheet = wb.Sheets[wb.SheetNames[0]];
            const rows = XLSX.utils.sheet_to_json(sheet);
            rows.forEach((r, idx) => {
                if (!r.Nama) return;
                employeesData.push({
                    nik: r.NIK || `EMP-IMP-${Date.now() + idx}`,
                    name: r.Nama,
                    email: r.Email || `${String(r.Nama).toLowerCase().replace(/\s+/g, '.')}@hris.co.id`,
                    phone: r.Telepon || '-',
                    address: r.Alamat || '-',
                    joinDate: new Date().toISOString().slice(0, 10),
                    role: r.Jabatan || 'Staff',
                    division: r.Divisi || 'Operasional',
                    appRole: r.RoleAkses === 'hr_admin' ? 'hr_admin' : 'employee',
                    password: '12345',
                    employmentStatus: r.Status || 'PKWT',
                    jobLevel: r.Level || 'Staff',
                    salary: Number(r.Gaji || 6500000),
                    photo: null,
                    shiftId: 'shift-regular',
                    leaveBalance: 12,
                    todayStatus: 'Belum Absen',
                    todayCheckIn: '-'
                });
            });
            renderAllViews();
            showToast(`${rows.length} data karyawan berhasil diimpor.`, 'success');
        } catch (err) {
            showToast('Gagal membaca file Excel: ' + err.message, 'error');
        }
    };
    reader.readAsBinaryString(file);
}

function exportEmployeesExcel() {
    if (!ensureXlsxLoaded()) return;
    const rows = employeesData.map(e => ({ NIK: e.nik, Nama: e.name, Email: e.email, Jabatan: e.role, Level: e.jobLevel, Status: e.employmentStatus, Gaji: e.salary, Divisi: e.division, Shift: getUserShift(e)?.name }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Karyawan');
    XLSX.writeFile(wb, 'Data_Karyawan_HRIS.xlsx');
}

function exportAttendanceExcel() {
    if (!ensureXlsxLoaded()) return;
    const rows = attendanceLogs.map(l => ({
        Karyawan: l.employeeName, Tanggal: l.date, ClockIn: l.clockIn, StartBreak: l.startBreak, EndBreak: l.endBreak, ClockOut: l.clockOut, Lokasi: l.location, Koordinat: l.coords, Status: l.status, Catatan: l.note
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Log_Kehadiran');
    XLSX.writeFile(wb, 'Laporan_Kehadiran_HRIS.xlsx');
}

function exportTimeOffExcel() {
    if (!ensureXlsxLoaded()) return;
    const rows = timeOffRequests.map(r => ({ ID: r.id, Karyawan: r.employeeName, Jenis: r.type, Mulai: r.startDate, Hari: r.days, Alasan: r.reason, Status: r.status }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Cuti_Izin');
    XLSX.writeFile(wb, 'Laporan_Cuti_Izin_HRIS.xlsx');
}

function exportFullHRReportExcel() {
    if (!ensureXlsxLoaded()) return;
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(attendanceLogs.map(l => ({ Karyawan: l.employeeName, Tanggal: l.date, ClockIn: l.clockIn, StartBreak: l.startBreak, EndBreak: l.endBreak, ClockOut: l.clockOut, Status: l.status }))), 'Kehadiran');
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(employeesData.map(e => ({ NIK: e.nik, Nama: e.name, Jabatan: e.role, Status: e.employmentStatus, Level: e.jobLevel, Divisi: e.division }))), 'Karyawan');
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(timeOffRequests.map(r => ({ ID: r.id, Karyawan: r.employeeName, Jenis: r.type, Status: r.status }))), 'Cuti_Izin');
    XLSX.writeFile(wb, 'Full_HR_Report_HRIS.xlsx');
}

// ==================== MAP & GEOLOCATION ====================
function initLeafletMap() {
    const mapContainer = document.getElementById('dashboard-leaflet-map');
    if (!mapContainer || typeof L === 'undefined') return;
    dashboardMap = L.map(mapContainer, { zoomControl: true }).setView([geofenceConfig.lat, geofenceConfig.lng], 16);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; OpenStreetMap' }).addTo(dashboardMap);
    officeCircle = L.circle([geofenceConfig.lat, geofenceConfig.lng], { color: '#B12228', fillColor: '#B12228', fillOpacity: 0.12, radius: geofenceConfig.radiusMeters }).addTo(dashboardMap);
    officeMarker = L.marker([geofenceConfig.lat, geofenceConfig.lng]).addTo(dashboardMap).bindPopup('Titik Kantor Pusat');
    deviceMarker = L.circleMarker([deviceLocation.lat, deviceLocation.lng], { radius: 8, color: '#ffffff', weight: 2, fillColor: '#1D5BD6', fillOpacity: 1 }).addTo(dashboardMap).bindPopup('Posisi Perangkat Anda');
    updateLocationUI();
}

function updateLocationUI() {
    deviceLocation.distanceMeters = haversineDistance(deviceLocation.lat, deviceLocation.lng, geofenceConfig.lat, geofenceConfig.lng);
    const inside = deviceLocation.distanceMeters <= geofenceConfig.radiusMeters;
    const gpsText = document.getElementById('gps-status-text');
    const coordsLink = document.getElementById('dashboard-coords-link');
    const accBadge = document.getElementById('gps-accuracy-badge');
    const radiusInfo = document.getElementById('hero-radius-info');
    const distInfo = document.getElementById('hero-distance-info');

    if (gpsText) gpsText.textContent = inside ? `Dalam Radius (${deviceLocation.distanceMeters}m)` : `Luar Radius (${deviceLocation.distanceMeters}m)`;
    if (coordsLink) {
        coordsLink.href = `https://www.google.com/maps?q=${deviceLocation.lat},${deviceLocation.lng}`;
        coordsLink.innerHTML = `${deviceLocation.lat.toFixed(5)}, ${deviceLocation.lng.toFixed(5)} <i class="fa-solid fa-arrow-up-right-from-square text-[9px]"></i>`;
    }
    if (accBadge) accBadge.innerHTML = `<i class="fa-solid fa-satellite-dish text-emerald-600 mr-1"></i> Akurasi GPS ~${Math.round(deviceLocation.accuracy)}m • ${inside ? 'Valid WFO' : 'Mode WFA Disarankan'}`;
    if (radiusInfo) radiusInfo.textContent = `${geofenceConfig.radiusMeters} meter`;
    if (distInfo) {
        distInfo.textContent = `${deviceLocation.distanceMeters} m`;
        distInfo.className = inside ? 'text-emerald-600 font-bold' : 'text-amber-600 font-bold';
    }
    if (deviceMarker) deviceMarker.setLatLng([deviceLocation.lat, deviceLocation.lng]);
    if (officeMarker) officeMarker.setLatLng([geofenceConfig.lat, geofenceConfig.lng]);
    if (officeCircle) { officeCircle.setLatLng([geofenceConfig.lat, geofenceConfig.lng]); officeCircle.setRadius(geofenceConfig.radiusMeters); }
}

function startLiveGeolocation() {
    if (!navigator.geolocation) { updateLocationUI(); return; }
    navigator.geolocation.getCurrentPosition(
        (pos) => {
            deviceLocation.lat = pos.coords.latitude;
            deviceLocation.lng = pos.coords.longitude;
            deviceLocation.accuracy = pos.coords.accuracy || 15;
            deviceLocation.detected = true;
            if (geofenceConfig.lat === -6.175392 && geofenceConfig.lng === 106.827153) {
                geofenceConfig.lat = pos.coords.latitude;
                geofenceConfig.lng = pos.coords.longitude;
                syncGeofenceInputs();
            }
            updateLocationUI();
            if (dashboardMap) dashboardMap.setView([deviceLocation.lat, deviceLocation.lng], 16);
        },
        () => { updateLocationUI(); },
        { enableHighAccuracy: true, timeout: 6000 }
    );
}

function centerMapToDevice(manual = false) {
    startLiveGeolocation();
    if (dashboardMap) dashboardMap.setView([deviceLocation.lat, deviceLocation.lng], 16);
    if (manual) showToast('Kalibrasi GPS perangkat selesai.', 'info');
}

async function searchLocationOnMap() {
    const q = (document.getElementById('map-address-search')?.value || '').trim();
    if (!q) return;
    try {
        const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(q)}&limit=1`);
        const data = await res.json();
        if (data?.[0]) {
            const lat = parseFloat(data[0].lat), lng = parseFloat(data[0].lon);
            if (dashboardMap) dashboardMap.setView([lat, lng], 16);
            showToast(`Peta diarahkan ke ${data[0].display_name.split(',')[0]}`, 'info');
        } else { showToast('Alamat tidak ditemukan.', 'warning'); }
    } catch { showToast('Gagal mencari alamat.', 'error'); }
}

function syncGeofenceInputs() {
    const latIn = document.getElementById('setting-office-lat');
    const lngIn = document.getElementById('setting-office-lng');
    const radIn = document.getElementById('setting-radius-slider');
    const radVal = document.getElementById('radius-slider-value');
    const strictIn = document.getElementById('setting-strict-radius');
    const gmaps = document.getElementById('settings-gmaps-check');
    if (latIn) latIn.value = geofenceConfig.lat.toFixed(6);
    if (lngIn) lngIn.value = geofenceConfig.lng.toFixed(6);
    if (radIn) radIn.value = String(geofenceConfig.radiusMeters);
    if (radVal) radVal.textContent = `${geofenceConfig.radiusMeters} Meter`;
    if (strictIn) strictIn.checked = geofenceConfig.strictRadius;
    if (gmaps) gmaps.href = `https://www.google.com/maps?q=${geofenceConfig.lat},${geofenceConfig.lng}`;
}

function useCurrentLocationAsOffice() {
    geofenceConfig.lat = deviceLocation.lat;
    geofenceConfig.lng = deviceLocation.lng;
    syncGeofenceInputs();
    updateLocationUI();
    showToast('Titik koordinat perangkat ditetapkan sebagai lokasi kantor.', 'success');
}

function saveGeofenceSettings() {
    const lat = parseFloat(document.getElementById('setting-office-lat')?.value);
    const lng = parseFloat(document.getElementById('setting-office-lng')?.value);
    const rad = Number(document.getElementById('setting-radius-slider')?.value || 500);
    const strict = Boolean(document.getElementById('setting-strict-radius')?.checked);
    if (!Number.isNaN(lat) && !Number.isNaN(lng)) { geofenceConfig.lat = lat; geofenceConfig.lng = lng; }
    geofenceConfig.radiusMeters = rad;
    geofenceConfig.strictRadius = strict;
    syncGeofenceInputs();
    updateLocationUI();
    showToast('Pengaturan lokasi & geofence disimpan.', 'success');
}

// ==================== INITIALIZATION ====================
function renderAllViews() {
    renderDashboardAnalytics();
    renderAnnouncementsFeed();
    renderDashboardTasks();
    renderWhosOff();
    renderLiveAttendanceFeed();
    renderDashboardLogs();
    renderAttendanceTable();
    renderTimeOffList();
    renderReimbursements();
    renderEmployees();
    renderRecruitmentList();
    renderLifecycleList();
    renderReportsSummary();
    renderShiftsManagement();
    renderRegularWorkdays();
    renderHolidaysList();
    renderMasterEmpStatuses();
    renderMasterSalaryRanges();
    renderMasterPermissionTypes();
    renderApprovalHierarchyEditor();
    renderSettingsAnnouncements();
    syncRoleDisplayNamesUI();
    renderPermissionCheckboxes();
    populateTimeOffTypeSelect();
}

window.addEventListener('resize', () => {
    setStartBreakVisual(document.getElementById('start-break-slider')?.value || 0);
    if (todaySession.onBreak) setEndBreakVisual(document.getElementById('end-break-slider')?.value ?? 100);
});

window.addEventListener('DOMContentLoaded', () => {
    startLiveClock();
    syncGeofenceInputs();
    initLeafletMap();
    startLiveGeolocation();
    checkTodayHolidayBanner();
    renderAllViews();
    setStartBreakVisual(0);
    setEndBreakVisual(100);
});
