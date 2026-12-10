export const AURORA_VERSION = '1.4.0';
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
    requirement: 'Android 8.0+ (ARM64 / ARMv7)',
    installType: 'APK release resmi (R8)',
    directUrl: `https://github.com/hananchaliq/Aurora-Android/releases/download/v${AURORA_VERSION}/Aurora-Android-v${AURORA_VERSION}.apk`,
    releasePageUrl: 'https://github.com/hananchaliq/Aurora-Android/releases/latest',
    repoUrl: 'https://github.com/hananchaliq/Aurora-Android',
    sha256: '',
    recommended: true,
    steps: [
      `Unduh file Aurora-Android-v${AURORA_VERSION}.apk dari tombol di atas.`,
      'Buka file APK dan izinkan "Instal aplikasi tidak dikenal" bila diminta Android.',
      'Jalankan Aurora. Login akun YouTube Music bersifat opsional untuk sinkronisasi playlist.',
    ],
  },
  windows: {
    id: 'windows',
    platform: 'Windows',
    version: AURORA_VERSION,
    fileName: `Aurora-Windows-${AURORA_VERSION}-Portable.exe`,
    sizeLabel: '',
    sizeBytes: 0,
    downloadCount: 0,
    publishedAt: null,
    requirement: 'Windows 10 / 11 (64-bit x64)',
    installType: 'Portable EXE tanpa instalasi (FFmpeg bawaan)',
    directUrl: `https://github.com/hananchaliq/Aurora-Windows/releases/download/v${AURORA_VERSION}/Aurora-Windows-${AURORA_VERSION}-Portable.exe`,
    releasePageUrl: 'https://github.com/hananchaliq/Aurora-Windows/releases/latest',
    repoUrl: 'https://github.com/hananchaliq/Aurora-Windows',
    sha256: '',
    recommended: true,
    steps: [
      `Unduh Aurora-Windows-${AURORA_VERSION}-Portable.exe ke folder pilihan Anda.`,
      'Klik dua kali untuk membuka. Jika muncul peringatan Windows SmartScreen (karena belum memakai sertifikat EV berbayar), pilih "More info" lalu "Run anyway".',
      'Siap dipakai lengkap dengan FFmpeg bawaan, 12 Audio FX WebAudio DSP, dan Poster 3D Studio.',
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
    installType: 'Unsigned IPA via Apple ID gratis',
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
}

export const RELEASE_HIGHLIGHTS_V140: ReleaseHighlight[] = [
  {
    platform: 'Android',
    summary:
      'Build APK release terkompresi R8, pengaturan Audio FX tersimpan permanen lintas sesi, serta transisi Crossfade dan Autoplay.',
  },
  {
    platform: 'Windows',
    summary:
      'FFmpeg terbundel bawaan tanpa instalasi manual, opsi Close-to-Tray, tombol cepat playlist dan antrean, serta menu Settings lengkap.',
  },
  {
    platform: 'iOS',
    summary:
      'Audio FX aktif saat streaming normal, optimasi performa Metal Liquid Glass Dock, serta peningkatan akurasi statistik putar.',
  },
  {
    platform: 'Web',
    summary:
      'Deteksi otomatis tombol pasang iPhone lewat Sideloadly dan sinkronisasi versi serta tautan rilis langsung dari GitHub Releases.',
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
    title: 'Poster 3D AI & Live Photo',
    subtitle: 'Subjek foto dipisah otomatis di perangkat, panel lagu 3D melayang di belakangnya.',
    description:
      'Segmentasi subjek berjalan langsung di perangkat tanpa mengunggah foto ke server. Anda bisa memasang 1 sampai 5 kartu lagu kaca transparan di belakang subjek, lalu mengekspornya ke PNG 1080p, Live Photo, atau MP4 lengkap dengan potongan lagu.',
    specs: ['Cutout on-device', '1–5 panel lagu 3D', 'Latar & subjek statis', 'Ekspor 1080p / MP4'],
    mediaType: 'video',
    mediaSrc: '/media/live-photo-3d.mp4',
    posterSrc: '/media/live-photo-poster.webp',
  },
  {
    id: 'liquid-glass',
    shortLabel: 'Liquid Glass',
    title: 'Liquid Glass dengan refraksi nyata',
    subtitle: 'Navigasi kapsul kaca cair dengan distorsi optik yang seragam di tiga OS.',
    description:
      'Saat bar navigasi digeser, lensa kapsul membiaskan latar belakang secara real-time dengan gerak pegas. Tingkat refraksi, chromatic aberration, ketebalan bezel, blur, dan saturasi bisa diatur sendiri dari menu Liquid Glass Settings.',
    specs: ['Shader refraksi real-time', 'Fisika loupe interaktif', 'OLED hitam pekat', 'Parameter bisa diubah'],
    mediaType: 'image',
    mediaSrc: '/media/screen-beranda.webp',
  },
  {
    id: 'audio-dsp',
    shortLabel: 'Audio FX',
    title: '12 Audio FX DSP, lirik sinkron & chord',
    subtitle: '8D Spatial, Slowed + Reverb, EQ 5-band, dan validasi lirik ketat.',
    description:
      'Ganti nuansa lagu langsung dari pemutar tanpa aplikasi tambahan, mulai dari 8D Spatial, Slowed + Reverb, Nightcore, hingga Bass Boost. Lirik dari LRCLIB divalidasi ketat agar lagu instrumental tidak memunculkan lirik keliru, lengkap dengan diagram chord gitar dan transpose.',
    specs: ['12 preset Audio FX', 'Lirik LRCLIB tervalidasi', 'SponsorBlock otomatis', 'Chord gitar & transpose'],
    mediaType: 'image',
    mediaSrc: '/media/screen-player.webp',
  },
  {
    id: 'studio-control',
    shortLabel: 'Studio',
    title: 'Kanvas Poster Interaktif & Sync 3 Perangkat',
    subtitle: 'Geser kartu langsung di kanvas dan sinkronkan pustaka lintas perangkat.',
    description:
      'Atur kemiringan X/Y, rotasi Z, skala, intensitas kaca frosted, hingga stiker langsung di layar. Riwayat putar, playlist lokal, dan statistik streak bisa disinkronkan antara Android, Windows, dan iOS.',
    specs: ['Drag & drop 3D', 'Rasio 9:16, 4:5, 1:1', 'Sync Android / Win / iOS', 'Smart Queue'],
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
    feature: 'Poster 3D AI & Live Photo',
    aurora: 'Bawaan (ekspor 1080p & MP4)',
    freeStream: 'Hanya kartu statis 2D',
    modApps: 'Tidak ada',
  },
  {
    feature: 'Audio FX DSP (8D, Slowed+Reverb, EQ)',
    aurora: '12 preset DSP bawaan',
    freeStream: 'EQ dasar saja',
    modApps: 'Jarang tersedia',
  },
  {
    feature: 'Konsistensi antarmuka lintas OS',
    aurora: 'Android, Windows & iOS 1:1',
    freeStream: 'Berbeda tiap platform',
    modApps: 'UI tambalan tidak konsisten',
  },
  {
    feature: 'Lirik sinkron & skip non-musik',
    aurora: 'LRCLIB ketat + SponsorBlock',
    freeStream: 'Sebagian dibatasi berbayar',
    modApps: 'Sering tidak sinkron',
  },
];

export const SIDELOADLY_PROS = [
  'Gratis memakai Apple ID biasa tanpa akun Apple Developer berbayar ($99/tahun).',
  'Mendapatkan build native SwiftUI, Metal Liquid Glass Shader, dan Apple Vision Cutout asli di iPhone.',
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
    stack: 'Kotlin / Jetpack Compose / Media3 / ML Kit',
    description: 'Aplikasi Android native dengan shader AGSL Liquid Glass dan ML Kit AI Depth Cutout.',
    url: 'https://github.com/hananchaliq/Aurora-Android',
  },
  {
    name: 'Aurora-Windows',
    stack: 'Electron / React 19 / TypeScript / WebAudio DSP',
    description: 'Aplikasi desktop Windows Portable lengkap dengan 12 Audio FX DSP dan Poster Canvas.',
    url: 'https://github.com/hananchaliq/Aurora-Windows',
  },
  {
    name: 'Aurora-iOS',
    stack: 'SwiftUI / Metal Shader / AVFoundation / Apple Vision',
    description: 'Aplikasi iOS native dengan ekspor Live Photo asli dan segmentasi subjek Apple Vision.',
    url: 'https://github.com/hananchaliq/Aurora-iOS',
  },
  {
    name: 'Aurora-Web',
    stack: 'React 19 / Tailwind / Vite / Vercel API',
    description: 'Kode sumber situs resmi aurora.naan.my.id termasuk endpoint masukan anti-spam.',
    url: 'https://github.com/hananchaliq/Aurora-Web',
  },
];

export const REFERENCE_CREDITS = [
  {
    name: 'Apple Music & Liquid Glass Material',
    role: 'Referensi arah material kaca cair, ketebalan bezel optik, dan ergonomi navigasi melayang.',
  },
  {
    name: 'Spotify Mini-Player Ergonomics',
    role: 'Referensi susunan kontrol kartu pemutar 3D agar terbaca cepat di Poster Studio.',
  },
  {
    name: 'Metrolist & Ekosistem InnerTube',
    role: 'Referensi arsitektur klien YouTube Music open-source untuk katalog, pencarian, dan antrean.',
  },
  {
    name: 'LRCLIB & SponsorBlock',
    role: 'Sumber terbuka komunitas untuk lirik timestamp dan lompat segmen non-musik.',
  },
  {
    name: 'Google ML Kit, Apple Vision & @imgly',
    role: 'Teknologi segmentasi subjek on-device untuk Poster 3D tanpa upload foto ke server.',
  },
];

export const JAJAN_PRESETS = [
  {
    id: 'cemilan',
    label: 'Traktir Cemilan / Es Teh',
    hint: 'Biar makin semangat fixing bug',
    preview:
      'Halo Hanan! Gue habis cobain Aurora Music v1.4.0, keren banget gratis & bebas iklan. Mau jajanin cemilan / es teh nih buat semangatin update berikutnya, kirim QRIS / rekeningnya ya!',
  },
  {
    id: 'makan',
    label: 'Traktir Makan / Mie',
    hint: 'Support tenaga ngoding rilis selanjutnya',
    preview:
      'Halo Hanan! Aurora Music v1.4.0 mantap parah, fitur Poster 3D AI sama Audio FX-nya kepake banget. Gue mau jajanin makan siang / mie nih buat support project Aurora, boleh minta info QRIS / e-wallet-nya?',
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
