export const AURORA_VERSION = '1.3.0';
export const AURORA_DOMAIN = 'aurora.naan.my.id';
export const TIKTOK_HANDLE = '@rmdhnan_';
export const TIKTOK_URL = 'https://www.tiktok.com/@rmdhnan_';
export const GITHUB_PROFILE_URL = 'https://github.com/hananchaliq';

export interface DownloadRelease {
  id: 'android' | 'windows' | 'ios';
  platform: string;
  fileName: string;
  sizeLabel: string;
  requirement: string;
  installType: string;
  directUrl: string;
  releasePageUrl: string;
  repoUrl: string;
  sha256: string;
  recommended?: boolean;
  steps: string[];
}

export const DOWNLOAD_RELEASES: Record<'android' | 'windows' | 'ios', DownloadRelease> = {
  android: {
    id: 'android',
    platform: 'Android',
    fileName: 'Aurora-Android-v1.3.0.apk',
    sizeLabel: '97.2 MB',
    requirement: 'Android 8.0 (API 26) atau lebih baru • ARM64 / ARMv7',
    installType: 'Instal langsung (APK Sideload Resmi)',
    directUrl:
      'https://github.com/hananchaliq/Aurora-Android/releases/download/v1.3.0/Aurora-Android-v1.3.0.apk',
    releasePageUrl: 'https://github.com/hananchaliq/Aurora-Android/releases/tag/v1.3.0',
    repoUrl: 'https://github.com/hananchaliq/Aurora-Android',
    sha256: 'a459f9b6f852248c0d64c92104ec407957b3cf0660e7a1b3ca19a8142d16ad25',
    recommended: true,
    steps: [
      'Unduh file Aurora-Android-v1.3.0.apk langsung dari tombol di atas.',
      'Ketuk file APK lalu izinkan "Instal aplikasi tidak dikenal" jika diminta oleh sistem Android.',
      'Buka Aurora, login opsional dengan akun YouTube Music Anda untuk sinkronisasi playlist, atau langsung putar musik bebas iklan.',
    ],
  },
  windows: {
    id: 'windows',
    platform: 'Windows',
    fileName: 'Aurora-Windows-1.3.0-Portable.exe',
    sizeLabel: '79.9 MB',
    requirement: 'Windows 10 / Windows 11 (64-bit x64)',
    installType: 'Portable EXE — langsung klik & jalan tanpa instalasi ribet',
    directUrl:
      'https://github.com/hananchaliq/Aurora-Windows/releases/download/v1.3.0/Aurora-Windows-1.3.0-Portable.exe',
    releasePageUrl: 'https://github.com/hananchaliq/Aurora-Windows/releases/tag/v1.3.0',
    repoUrl: 'https://github.com/hananchaliq/Aurora-Windows',
    sha256: '346173c94b8c1db9936530072c5770e07e60c61d53530131531c165ba0826941',
    recommended: true,
    steps: [
      'Unduh file Aurora-Windows-1.3.0-Portable.exe dan simpan di folder mana saja.',
      'Klik dua kali untuk langsung menjalankan Aurora (jika muncul Windows SmartScreen karena belum ada sertifikat berbayar EV, klik "More info" lalu "Run anyway").',
      'Nikmati pemutar desktop dengan kontrol ala macOS, 12 Audio FX WebAudio DSP, dan Poster 3D AI Studio.',
    ],
  },
  ios: {
    id: 'ios',
    platform: 'iOS (Sideloadly)',
    fileName: 'Aurora-unsigned.ipa',
    sizeLabel: '4.1 MB',
    requirement: 'iOS 17.0+ (iPhone / iPad) • Memerlukan PC/Mac + Sideloadly',
    installType: 'Unsigned IPA via Sideloadly (Apple ID Gratis)',
    directUrl:
      'https://github.com/hananchaliq/Aurora-iOS/releases/download/v1.3.0/Aurora-unsigned.ipa',
    releasePageUrl: 'https://github.com/hananchaliq/Aurora-iOS/releases/tag/v1.3.0',
    repoUrl: 'https://github.com/hananchaliq/Aurora-iOS',
    sha256: '8ad8d0da852ca3e44d895ea58163aa4890114b2fd0c3c2b125373c6bd56edcaf',
    steps: [
      'Unduh Aurora-unsigned.ipa di PC/Mac Anda, lalu pasang aplikasi Sideloadly (sideloadly.io).',
      'Sambungkan iPhone lewat kabel USB, seret file .ipa ke Sideloadly, masukkan Apple ID Anda, lalu klik Start.',
      'Di iPhone buka Pengaturan → Umum → Manajemen VPN & Perangkat → Percayai profil Apple ID Anda (dan aktifkan Mode Pengembang di Privasi & Keamanan).',
    ],
  },
};

export interface ShowcaseSlide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  specs: string[];
  mediaType: 'video' | 'image';
  mediaSrc: string;
  posterSrc?: string;
}

export const SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    id: 'live-poster',
    title: 'Poster 3D AI & Live Photo Mengambang',
    subtitle: 'Subjek foto terpisah otomatis secara on-device, sementara hanya panel musik 3D yang melayang lembut',
    description:
      'Bukan sekadar screenshot cover biasa. AI memotong subjek foto Anda secara otomatis, menempatkan 1 sampai 5 panel lagu kaca transparan di belakang subjek, lalu menganimasikan panel 3D dengan bayangan lembut tanpa pernah merusak latar atau layar. Siap ekspor ke HD 1080p PNG, Live Photo, atau MP4 + potongan lagu.',
    specs: ['AI Subject Cutout On-Device', '1–5 Panel Lagu 3D', 'Background & Subjek 100% Statis', 'Ekspor 1080p PNG / Live MP4'],
    mediaType: 'video',
    mediaSrc: '/media/live-photo-3d.mp4',
    posterSrc: '/media/live-photo-poster.webp',
  },
  {
    id: 'liquid-glass',
    title: 'Liquid Glass 1:1 dengan Loupe Refraksi Nyata',
    subtitle: 'Navigasi kapsul kaca cair dengan distorsi optik dan kontrol parameter penuh',
    description:
      'Dirancang seragam 1:1 di Android, iOS, dan Windows. Navigasi kapsul melayang membiaskan latar belakang secara real-time saat digeser dengan fisika pegas kenyal, lengkap dengan panel Pengaturan Liquid Glass (refraksi, chromatic aberration, ketebalan bezel, blur, dan saturasi).',
    specs: ['Shader Refraksi Real-Time', 'Fisika Loupe Interaktif', 'OLED Deep Obsidian', 'Kontrol Kustom Penuh'],
    mediaType: 'image',
    mediaSrc: '/media/screen-beranda.webp',
  },
  {
    id: 'audio-dsp',
    title: '12 Audio FX DSP, Lirik Sinkron & Kunci Gitar',
    subtitle: '8D Spatial, Slowed + Reverb, Equalizer 5-Band, dan lirik tervalidasi ketat anti-halusinasi',
    description:
      'Ubah karakter audio lagu favorit secara instan tanpa pindah aplikasi—mulai dari 8D Spatial Audio, Slowed + Reverb, Nightcore, sampai Bass Boost. Lirik sinkron diambil dengan validasi ketat agar lagu instrumental atau versi slowed tidak pernah menampilkan lirik ngawur, dilengkapi diagram kunci gitar otomatis.',
    specs: ['12 Preset Audio FX DSP', 'Lirik Sinkron Tervalidasi', 'SponsorBlock Skip Non-Musik', 'Chord Gitar & Transpose'],
    mediaType: 'image',
    mediaSrc: '/media/screen-player.webp',
  },
  {
    id: 'studio-control',
    title: 'Studio Poster Interaktif & Sinkronisasi 3 Device',
    subtitle: 'Geser kartu langsung di kanvas, atur kemiringan 3D, dan sinkronkan riwayat di Android, Windows & iOS',
    description:
      'Semua parameter 3D (kemiringan X/Y, rotasi Z, skala, intensitas kaca frosted, kilau lensa optik, dan stiker emoji) bisa diatur langsung secara real-time. Riwayat dengar, playlist lokal, dan statistik streak bisa disinkronkan antar Android, Windows, dan iOS.',
    specs: ['Drag & Drop 3D Langsung', 'Rasio 9:16, 4:5 & 1:1', '3-Device Sync Vault', 'Smart Queue & Auto Shuffle'],
    mediaType: 'image',
    mediaSrc: '/media/screen-poster-studio.webp',
  },
];

export interface ComparisonRow {
  feature: string;
  aurora: string;
  freeStream: string;
  modApps: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: 'Bebas iklan & tanpa langganan bulanan',
    aurora: 'Ya — 100% gratis, 0 iklan',
    freeStream: 'Iklan rutin & batas skip',
    modApps: 'Sering disisipi iklan / tracker',
  },
  {
    feature: 'Kode sumber transparan bisa diaudit',
    aurora: 'Ya — 4 repo publik di GitHub',
    freeStream: 'Tertutup',
    modApps: 'Tertutup & rawan malware',
  },
  {
    feature: 'Poster 3D AI + Live Photo mengambang',
    aurora: 'Bawaan (ekspor 1080p & MP4)',
    freeStream: 'Hanya kartu statis 2D',
    modApps: 'Tidak tersedia',
  },
  {
    feature: '12 Audio FX (8D, Slowed+Reverb, EQ)',
    aurora: 'Real-time DSP bawaan',
    freeStream: 'EQ dasar saja',
    modApps: 'Jarang tersedia',
  },
  {
    feature: 'Desain Liquid Glass seragam lintas OS',
    aurora: 'Android, Windows & iOS 1:1',
    freeStream: 'Berbeda & berat iklan',
    modApps: 'UI tambalan tidak konsisten',
  },
  {
    feature: 'Lirik sinkron + validasi anti-ngawur',
    aurora: 'Strict LRCLIB + SponsorBlock',
    freeStream: 'Sering terkunci paywall',
    modApps: 'Sering meleset / mati',
  },
];

export const SIDELOADLY_PROS = [
  '100% gratis menggunakan Apple ID biasa tanpa perlu membayar akun Apple Developer ($99/tahun).',
  'Mendapatkan aplikasi native SwiftUI + Metal Liquid Glass Shader + Apple Vision Subject Cutout asli di iPhone.',
  'Kode sumber Aurora-iOS terbuka penuh di GitHub sehingga Anda bisa memeriksa keamanan kode sebelum memasang.',
  'Sideloadly mendukung auto-refresh otomatis lewat Wi-Fi saat PC/Mac dan iPhone berada di jaringan yang sama.',
];

export const SIDELOADLY_CONS = [
  'Sertifikat Apple ID gratis hanya berlaku 7 hari — aplikasi perlu di-refresh seminggu sekali lewat Sideloadly (data & playlist lokal tetap aman selama tidak dihapus).',
  'Apple membatasi maksimal 3 aplikasi sideload aktif secara bersamaan pada satu Apple ID gratis.',
  'Wajib menyalakan Developer Mode (iOS 16+) serta melakukan "Percayai / Trust" profil di Pengaturan iPhone saat pemasangan pertama.',
  'Bukan distribusi resmi App Store — instalasi dilakukan secara sukarela oleh pengguna menggunakan Apple ID pribadi masing-masing.',
];

export interface TransparentRepo {
  name: string;
  stack: string;
  description: string;
  url: string;
}

export const TRANSPARENT_REPOS: TransparentRepo[] = [
  {
    name: 'Aurora-Android',
    stack: 'Kotlin • Jetpack Compose • Media3 • ML Kit',
    description: 'Aplikasi Android native 1:1 Liquid Glass, shader AGSL, dan ML Kit AI Depth Cutout.',
    url: 'https://github.com/hananchaliq/Aurora-Android',
  },
  {
    name: 'Aurora-Windows',
    stack: 'Electron • React 19 • TypeScript • WebAudio DSP',
    description: 'Aplikasi desktop Windows Portable dengan 12 Audio FX DSP dan Depth Poster Canvas.',
    url: 'https://github.com/hananchaliq/Aurora-Windows',
  },
  {
    name: 'Aurora-iOS',
    stack: 'SwiftUI • Metal Shader • AVFoundation • Apple Vision',
    description: 'Aplikasi iOS native dengan Live Photo Apple asli dan pemisahan subjek Apple Vision.',
    url: 'https://github.com/hananchaliq/Aurora-iOS',
  },
  {
    name: 'Aurora-Web',
    stack: 'React 19 • Tailwind • Framer Motion • Vercel API',
    description: 'Kode sumber website resmi aurora.naan.my.id termasuk pengamanan endpoint anti-spam.',
    url: 'https://github.com/hananchaliq/Aurora-Web',
  },
];

export const REFERENCE_CREDITS = [
  {
    name: 'Apple Music & Liquid Glass Material',
    role: 'Referensi arah visual kaca cair, ketebalan bezel optik, dan ergonomi navigasi melayang.',
  },
  {
    name: 'Spotify Mini-Player Ergonomics',
    role: 'Inspirasi tata letak kontrol kartu pemutar 3D agar terbaca cepat di dalam Poster Studio.',
  },
  {
    name: 'Metrolist & Ekosistem InnerTube',
    role: 'Referensi arsitektur klien YouTube Music open-source untuk katalog, pencarian, dan antrean.',
  },
  {
    name: 'LRCLIB & SponsorBlock',
    role: 'Sumber komunitas terbuka untuk lirik tersinkronisasi timestamp dan lompat segmen non-musik.',
  },
  {
    name: 'Google ML Kit, Apple Vision & @imgly',
    role: 'Teknologi segmentasi subjek on-device yang menggerakkan efek 3D Depth Poster tanpa upload ke server.',
  },
];

export const JAJAN_PRESETS = [
  {
    id: 'cemilan',
    label: 'Jajanin Cemilan / Es Teh',
    hint: 'Biar makin melek pas fixing bug',
    preview:
      'Halo Hanan! Gue habis cobain Aurora Music v1.3.0, keren banget gratis & bebas iklan. Mau jajanin cemilan / es teh nih buat semangatin update berikutnya, kirim QRIS / rekeningnya ya!',
  },
  {
    id: 'makan',
    label: 'Jajanin Makan / Mie',
    hint: 'Support tenaga ngoding rilis selanjutnya',
    preview:
      'Halo Hanan! Aurora Music v1.3.0 mantap parah, fitur Poster 3D AI sama Audio FX-nya kepake banget. Gue mau jajanin makan siang / mie nih buat support project Aurora, boleh minta info QRIS / e-wallet-nya?',
  },
  {
    id: 'support',
    label: 'Support Pengembangan Aurora',
    hint: 'Bantu biaya domain & eksperimen fitur baru',
    preview:
      'Halo Hanan! Terima kasih udah bikin Aurora Music bebas iklan dan kodenya transparan. Gue mau ikut support & jajanin developer buat bantu pengembangan rilis selanjutnya, bisa kirim QRIS / e-wallet?',
  },
] as const;

export const OTHER_PROJECTS = [
  { name: 'sholat-cam', desc: 'Aplikasi pengingat & kamera jadwal ibadah', url: 'https://github.com/hananchaliq/sholat-cam' },
  { name: 'gempa-seismic', desc: 'Pemantau informasi gempa & seismik real-time', url: 'https://github.com/hananchaliq/gempa-seismic' },
  { name: 'ketikkilat', desc: 'Aplikasi latihan kecepatan mengetik interaktif', url: 'https://github.com/hananchaliq/ketikkilat' },
  { name: 'fit-forge', desc: 'Pelacak latihan & kebugaran personal', url: 'https://github.com/hananchaliq/fit-forge' },
];
