export const AURORA_VERSION = '1.5.0';
export const AURORA_WINDOWS_VERSION = '1.5.2';
export const AURORA_DOMAIN = 'aurora.naan.my.id';
export const TIKTOK_HANDLE = '@rmdhnan_';
export const TIKTOK_URL = 'https://www.tiktok.com/@rmdhnan_';
export const GITHUB_PROFILE_URL = 'https://github.com/hananchaliq';

export type PlatformId = 'android' | 'windows' | 'ios';

export interface DownloadRelease {
  id: PlatformId;
  platform: string;
  version: string;
  fileName: string;
  sizeLabel: string;
  sizeBytes?: number;
  downloadCount?: number;
  publishedAt?: string | null;
  requirement: string;
  installType: string;
  directUrl: string;
  releasePageUrl: string;
  repoUrl: string;
  sha256: string;
  recommended?: boolean;
  steps: string[];
}

export const DOWNLOAD_RELEASES: Record<PlatformId, DownloadRelease> = {
  android: {
    id: 'android',
    platform: 'Android',
    version: AURORA_VERSION,
    fileName: `Aurora-Android-v${AURORA_VERSION}.apk`,
    sizeLabel: '',
    sizeBytes: 0,
    downloadCount: 0,
    publishedAt: null,
    requirement: 'Android 8.0+ (ARM64 / ARMv7, ramah RAM 4–6 GB)',
    installType: 'APK release resmi (R8) + Auto-Update In-App',
    directUrl: `https://github.com/hananchaliq/Aurora-Android/releases/download/v${AURORA_VERSION}/Aurora-Android-v${AURORA_VERSION}.apk`,
    releasePageUrl: 'https://github.com/hananchaliq/Aurora-Android/releases/latest',
    repoUrl: 'https://github.com/hananchaliq/Aurora-Android',
    sha256: '',
    recommended: true,
    steps: [
      `Unduh file Aurora-Android-v${AURORA_VERSION}.apk dari tombol di atas.`,
      'Buka file APK dan izinkan "Instal aplikasi tidak dikenal" bila diminta Android.',
      'Aktifkan izin overlay bila ingin memakai Dynamic Island sistem; login YT Music opsional untuk Sync Streak & Riwayat V2.',
    ],
  },
  windows: {
    id: 'windows',
    platform: 'Windows',
    version: AURORA_WINDOWS_VERSION,
    fileName: `Aurora-Windows-${AURORA_WINDOWS_VERSION}-Portable.exe`,
    sizeLabel: '',
    sizeBytes: 0,
    downloadCount: 0,
    publishedAt: null,
    requirement: 'Windows 10 / 11 (64-bit x64)',
    installType: 'Portable EXE tanpa instalasi (FFmpeg bawaan + Auto-Update)',
    directUrl: `https://github.com/hananchaliq/Aurora-Windows/releases/download/v${AURORA_WINDOWS_VERSION}/Aurora-Windows-${AURORA_WINDOWS_VERSION}-Portable.exe`,
    releasePageUrl: 'https://github.com/hananchaliq/Aurora-Windows/releases/latest',
    repoUrl: 'https://github.com/hananchaliq/Aurora-Windows',
    sha256: '',
    recommended: true,
    steps: [
      `Unduh Aurora-Windows-${AURORA_WINDOWS_VERSION}-Portable.exe ke folder pilihan Anda.`,
      'Klik dua kali untuk membuka. Jika muncul peringatan Windows SmartScreen (karena belum memakai sertifikat EV berbayar), pilih "More info" lalu "Run anyway".',
      'Siap dipakai lengkap dengan FFmpeg bawaan, Dengar Bersama lintas OS, Live Photo 3D (MP4 + paket galeri mobile), dan 12 Audio FX.',
    ],
  },
  ios: {
    id: 'ios',
    platform: 'iOS (Sideloadly)',
    version: AURORA_VERSION,
    fileName: 'Aurora-unsigned.ipa',
    sizeLabel: '',
    sizeBytes: 0,
    downloadCount: 0,
    publishedAt: null,
    requirement: 'iOS 17.0+ (memerlukan PC/Mac + Sideloadly)',
    installType: 'Unsigned IPA via Apple ID gratis (Liquid Glass 1:1 iOS 26)',
    directUrl: `https://github.com/hananchaliq/Aurora-iOS/releases/download/v${AURORA_VERSION}/Aurora-unsigned.ipa`,
    releasePageUrl: 'https://github.com/hananchaliq/Aurora-iOS/releases/latest',
    repoUrl: 'https://github.com/hananchaliq/Aurora-iOS',
    sha256: '',
    steps: [
      'Unduh Aurora-unsigned.ipa di PC atau Mac, lalu pasang Sideloadly dari sideloadly.io.',
      'Hubungkan iPhone via USB, tarik file .ipa ke Sideloadly, masukkan Apple ID, lalu klik Start.',
      'Di iPhone buka Pengaturan > Umum > Manajemen VPN & Perangkat untuk memercayai profil, dan aktifkan Mode Pengembang di Privasi & Keamanan.',
    ],
  },
};

export interface ReleaseHighlight {
  platform: string;
  summary: string;
  points: string[];
}

export const RELEASE_HIGHLIGHTS_V150: ReleaseHighlight[] = [
  {
    platform: 'Android',
    summary:
      'Dynamic Island sistem ala iPhone 15 Pro, Liquid Glass 1:1 iOS 26 hemat RAM, dan Live Photo 3D v2.',
    points: [
      'Dynamic Island mengambang lintas aplikasi dengan waveform reaktif bass + kartu kontrol ekspansi.',
      'Liquid Glass Dock 1:1 iOS 26 dengan lensa loupe jernih, dispersi RGB, dan 0% GPU saat diam (ramah RAM 4–6 GB).',
      'Live Photo 3D + bayangan subjek nyata, gerak hidup halus, cutout AI presisi, dan watermark permanen.',
      'Sumber ganda YT Music + katalog Spotify, Dengar Bersama 3 OS tanpa jeda, Sync Streak V2, lirik multi-sumber, swipe gesture, unduh batch playlist, dan auto-update in-app.',
    ],
  },
  {
    platform: 'Windows',
    summary:
      'v1.5.2: Perbaikan stream & anti-bot YouTube Music (sesi webRemix + youtubei.js decipher), Live Photo 3D MP4 & paket galeri mobile, serta Dengar Bersama lintas OS.',
    points: [
      'v1.5.2: Pemutaran & unduhan audio kini membawa sesi login YouTube Music (webRemix + cookie) dengan fallback youtubei.js decipher agar lolos blokir anti-bot.',
      'Ekspor Live Photo 3D v2 ke video MP4 mulus sekaligus paket Live Photo (.jpg + .mov) siap putar di iPhone & Android.',
      'Dengar Bersama lintas 3 OS via Relay Internet & LAN WebSocket dengan koreksi tempo mikro tanpa patah.',
      'Sumber ganda YT Music + katalog Spotify, Sync Streak & Riwayat V2 terkompresi, unduh batch playlist, serta cek pembaruan otomatis in-app.',
    ],
  },
  {
    platform: 'iOS',
    summary:
      'Shader Metal Liquid Glass 1:1 iOS 26, Live Photo 3D v2 dengan bayangan subjek, dan Sync V2 penuh.',
    points: [
      'Liquid Glass Dock 1:1 iOS 26 di Metal dengan refraksi lensa bening, pendar kromatik bezel, dan pegas natural.',
      'Live Photo 3D v2 dengan bayangan kontak subjek asli, gerak paralaks hidup, dan segmentasi Apple Vision presisi.',
      'Sumber ganda YT Music + katalog Spotify, Dengar Bersama 3 OS (deep link aurora-sync://), dan Sync Streak & Riwayat V2.',
      'Lirik multi-sumber tervalidasi, swipe gesture pemutar, unduh batch playlist, serta notifikasi update in-app.',
    ],
  },
  {
    platform: 'Web',
    summary:
      'Relay serverless Dengar Bersama lintas OS dan tautan undangan ruang langsung di aurora.naan.my.id.',
    points: [
      'Endpoint relay /api/listen dengan cap waktu server NTP untuk sinkronisasi tanpa jeda di Android, Windows, dan iOS.',
      'Halaman undangan langsung /listen/AUR-XXXX yang menampilkan lagu aktif, jumlah pendengar, dan tombol buka di Aurora.',
      'Feed rilis otomatis v1.5.0 di /api/releases untuk pembaruan in-app dan tautan unduhan resmi GitHub.',
    ],
  },
];

export interface ShowcaseSlide {
  id: string;
  shortLabel: string;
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
    shortLabel: 'Poster 3D',
    title: 'Live Photo 3D v2 + Bayangan Subjek & Gerak Hidup',
    subtitle: 'Bayangan kontak nyata di atas panel kaca, paralaks hidup halus, dan cutout AI yang menjaga detail siluet.',
    description:
      'Segmentasi subjek on-device menjaga objek penuh sekaligus celah latar tanpa menutup lubang siluet. Subjek kini memproyeksikan bayangan lembut di atas 1–5 panel lagu kaca frosted dengan gerak hidup halus dan watermark Aurora permanen—bisa diekspor ke PNG 1080p, Live Photo galeri, maupun MP4 di Android, iOS, dan Windows.',
    specs: ['Bayangan subjek nyata', 'Gerak hidup halus', 'Cutout AI presisi', 'MP4 & Live Photo'],
    mediaType: 'video',
    mediaSrc: '/media/live-photo-3d.mp4',
    posterSrc: '/media/live-photo-poster.webp',
  },
  {
    id: 'liquid-glass',
    shortLabel: 'Liquid',
    title: 'Liquid Glass 1:1 iOS 26 & Dynamic Island Android',
    subtitle: 'Lensa kaca cair bening berdispersi RGB, ditambah Dynamic Island sistem ala iPhone 15 Pro khusus Android.',
    description:
      'Saat dock disentuh atau digeser, kapsul kaca berubah menjadi lensa pembesar dengan refraksi optik jernih, pendar kromatik tepi, dan gerak pegas—lalu turun ke 0% beban GPU saat diam agar ringan di HP RAM 4–6 GB. Di Android, hadir Dynamic Island mengambang di luar aplikasi dengan waveform reaktif bass dan kartu kontrol ekspansi.',
    specs: ['Liquid Glass 1:1 iOS 26', 'Dynamic Island Android', '0% GPU saat diam', 'Ramah RAM 4–6 GB'],
    mediaType: 'image',
    mediaSrc: '/media/screen-beranda.webp',
  },
  {
    id: 'listen-sync',
    shortLabel: 'Lintas OS',
    title: 'Dengar Bersama Tanpa Jeda, Sumber Ganda & Sync V2',
    subtitle: 'Putar serentak lintas 3 OS, katalog YT Music + Spotify, Sync Streak V2, dan unduh batch playlist.',
    description:
      'Bagikan kode ruang atau tautan aurora.naan.my.id/listen/AUR-XXXX untuk mendengar bareng via Internet Relay atau LAN dengan penyesuaian tempo mikro (0,985x–1,015x) agar tetap rapat tanpa patah. Jelajahi katalog ganda YT Music + Spotify, sinkronkan streak & riwayat lewat format Sync V2 terkompresi, dan unduh seluruh playlist sekaligus.',
    specs: ['Dengar Bersama 3 OS', 'YT Music + Spotify', 'Sync Streak & Riwayat V2', 'Unduh batch playlist'],
    mediaType: 'image',
    mediaSrc: '/media/screen-kamu.webp',
  },
  {
    id: 'audio-dsp',
    shortLabel: 'Audio FX',
    title: '12 Audio FX DSP, Lirik Multi-Sumber & Swipe Gesture',
    subtitle: '8D Spatial, Slowed + Reverb, lirik multi-sumber tervalidasi, kontrol swipe cepat, dan auto-update in-app.',
    description:
      'Ganti nuansa lagu langsung dari pemutar tanpa aplikasi tambahan, mulai dari 8D Spatial, Slowed + Reverb, Nightcore, hingga EQ 5-band. Lirik kini memadukan multi-sumber dengan validasi ketat, ditambah swipe gesture di pemutar, diagram chord gitar, SponsorBlock otomatis, dan pembaruan aplikasi langsung dari dalam Aurora.',
    specs: ['12 preset Audio FX', 'Lirik multi-sumber', 'Swipe gesture & chord', 'Auto-update in-app'],
    mediaType: 'image',
    mediaSrc: '/media/screen-player.webp',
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
    feature: 'Bebas iklan & tanpa langganan',
    aurora: '100% gratis, 0 iklan',
    freeStream: 'Iklan rutin & batas skip',
    modApps: 'Sering disisipi iklan / tracker',
  },
  {
    feature: 'Transparansi kode sumber',
    aurora: '4 repo terbuka di GitHub',
    freeStream: 'Tertutup',
    modApps: 'Tertutup, rawan disisipi kode asing',
  },
  {
    feature: 'Sumber katalog musik',
    aurora: 'Sumber ganda YT Music + Spotify',
    freeStream: 'Terkunci satu ekosistem',
    modApps: 'Satu sumber, sering putus',
  },
  {
    feature: 'Live Photo 3D & bayangan subjek',
    aurora: 'Bayangan nyata, gerak hidup, MP4 & Live Photo',
    freeStream: 'Hanya kartu statis 2D',
    modApps: 'Tidak ada',
  },
  {
    feature: 'Dengar Bersama lintas 3 OS',
    aurora: 'Android, Windows & iOS tanpa jeda',
    freeStream: 'Dibatasi paket berbayar / satu OS',
    modApps: 'Tidak tersedia',
  },
  {
    feature: 'Liquid Glass 1:1 & Dynamic Island',
    aurora: 'Shader iOS 26 + Dynamic Island Android',
    freeStream: 'UI standar berbeda tiap platform',
    modApps: 'Tambalan UI tidak konsisten',
  },
  {
    feature: 'Audio FX, lirik multi-sumber & swipe',
    aurora: '12 DSP, lirik multi-sumber, swipe & SponsorBlock',
    freeStream: 'EQ dasar & lirik dibatasi',
    modApps: 'Sering tidak sinkron',
  },
  {
    feature: 'Sync Streak V2, batch playlist & update',
    aurora: 'Sync V2 3 OS, unduh batch & auto-update in-app',
    freeStream: 'Unduh offline terkunci langganan',
    modApps: 'Harus cari APK manual di situs luar',
  },
];

export const SIDELOADLY_PROS = [
  'Gratis memakai Apple ID biasa tanpa akun Apple Developer berbayar ($99/tahun).',
  'Mendapatkan build native SwiftUI, Metal Liquid Glass 1:1 iOS 26, dan Live Photo 3D Apple Vision asli di iPhone.',
  'Seluruh kode sumber Aurora-iOS terbuka di GitHub sehingga bisa diperiksa sebelum dipasang.',
  'Sideloadly mendukung auto-refresh lewat Wi-Fi saat PC/Mac dan iPhone berada di jaringan yang sama.',
];

export const SIDELOADLY_CONS = [
  'Sertifikat Apple ID gratis berlaku 7 hari. Aplikasi perlu di-refresh seminggu sekali lewat Sideloadly (data dan playlist lokal tetap aman selama aplikasi tidak dihapus).',
  'Apple membatasi maksimal 3 aplikasi sideload aktif bersamaan untuk satu Apple ID gratis.',
  'Perlu mengaktifkan Developer Mode (iOS 16+) serta memercayai profil di Pengaturan iPhone pada pemasangan pertama.',
  'Bukan distribusi resmi App Store; pemasangan dilakukan secara sukarela memakai Apple ID pengguna sendiri.',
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
    stack: 'Kotlin / Jetpack Compose / Media3 / AGSL / ML Kit',
    description:
      'Aplikasi Android native dengan Liquid Glass 1:1 iOS 26 hemat RAM, Dynamic Island sistem, Live Photo 3D v2, dan Dengar Bersama.',
    url: 'https://github.com/hananchaliq/Aurora-Android',
  },
  {
    name: 'Aurora-Windows',
    stack: 'Electron / React 19 / TypeScript / WebAudio DSP',
    description:
      'Desktop Windows Portable dengan FFmpeg bawaan, Live Photo 3D (MP4 & paket galeri mobile), Dengar Bersama, dan auto-update in-app.',
    url: 'https://github.com/hananchaliq/Aurora-Windows',
  },
  {
    name: 'Aurora-iOS',
    stack: 'SwiftUI / Metal Shader / AVFoundation / Apple Vision',
    description:
      'Aplikasi iOS native dengan Metal Liquid Glass 1:1 iOS 26, Live Photo 3D v2, Sync V2, dan Dengar Bersama lintas OS.',
    url: 'https://github.com/hananchaliq/Aurora-iOS',
  },
  {
    name: 'Aurora-Web',
    stack: 'React 19 / Tailwind / Vite / Vercel Serverless',
    description:
      'Kode sumber aurora.naan.my.id termasuk relay serverless Dengar Bersama (/api/listen), undangan /listen/AUR-XXXX, dan feed rilis.',
    url: 'https://github.com/hananchaliq/Aurora-Web',
  },
];

export const REFERENCE_CREDITS = [
  {
    name: 'Apple Music & Liquid Glass iOS 26',
    role: 'Referensi arah material kaca cair, lensa loupe refraktif, pendar kromatik bezel, dan ergonomi Dynamic Island.',
  },
  {
    name: 'Spotify Catalog & Mini-Player Ergonomics',
    role: 'Referensi eksplorasi katalog lintas sumber dan keterbacaan kontrol kartu lagu 3D di Poster Studio.',
  },
  {
    name: 'Metrolist & Ekosistem InnerTube',
    role: 'Referensi arsitektur klien YouTube Music open-source untuk pemutaran, pencarian, dan antrean.',
  },
  {
    name: 'LRCLIB & SponsorBlock',
    role: 'Sumber terbuka komunitas untuk lirik timestamp multi-sumber dan lompat segmen non-musik.',
  },
  {
    name: 'Google ML Kit, Apple Vision & @imgly',
    role: 'Teknologi segmentasi subjek on-device untuk Live Photo 3D tanpa mengunggah foto ke server.',
  },
];

export const JAJAN_PRESETS = [
  {
    id: 'cemilan',
    label: 'Traktir Cemilan / Es Teh',
    hint: 'Biar makin semangat fixing bug',
    preview:
      'Halo Hanan! Gue habis cobain Aurora Music v1.5.0, keren banget gratis & bebas iklan. Mau jajanin cemilan / es teh nih buat semangatin update berikutnya, kirim QRIS / rekeningnya ya!',
  },
  {
    id: 'makan',
    label: 'Traktir Makan / Mie',
    hint: 'Support tenaga ngoding rilis selanjutnya',
    preview:
      'Halo Hanan! Aurora Music v1.5.0 mantap parah, fitur Live Photo 3D, Dengar Bersama, sama Audio FX-nya kepake banget. Gue mau jajanin makan siang / mie nih buat support project Aurora, boleh minta info QRIS / e-wallet-nya?',
  },
  {
    id: 'support',
    label: 'Bantu Pengembangan Aurora',
    hint: 'Bantu biaya domain & eksperimen fitur baru',
    preview:
      'Halo Hanan! Terima kasih udah bikin Aurora Music bebas iklan dan kodenya transparan. Gue mau ikut support & jajanin developer buat bantu pengembangan rilis selanjutnya, bisa kirim QRIS / e-wallet?',
  },
] as const;

export const OTHER_PROJECTS = [
  { name: 'sholat-cam', desc: 'Pengingat & kamera jadwal ibadah', url: 'https://github.com/hananchaliq/sholat-cam' },
  { name: 'gempa-seismic', desc: 'Pemantau informasi gempa & seismik real-time', url: 'https://github.com/hananchaliq/gempa-seismic' },
  { name: 'ketikkilat', desc: 'Latihan kecepatan mengetik interaktif', url: 'https://github.com/hananchaliq/ketikkilat' },
  { name: 'fit-forge', desc: 'Pelacak latihan & kebugaran personal', url: 'https://github.com/hananchaliq/fit-forge' },
];
