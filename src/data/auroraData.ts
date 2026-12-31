export const AURORA_VERSION = '1.6.1';
export const AURORA_WINDOWS_VERSION = '1.7.0';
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
    fileName: `Aurora-Windows-${AURORA_WINDOWS_VERSION}-Setup.msi`,
    sizeLabel: '',
    sizeBytes: 0,
    downloadCount: 0,
    publishedAt: null,
    requirement: 'Windows 10 / 11 (64-bit x64)',
    installType: 'Installer resmi Windows (.msi) • iOS 27 Liquid Glass + Auto-Update Web',
    directUrl: `https://github.com/hananchaliq/Aurora-Windows/releases/download/v${AURORA_WINDOWS_VERSION}/Aurora-Windows-${AURORA_WINDOWS_VERSION}-Setup.msi`,
    releasePageUrl: 'https://github.com/hananchaliq/Aurora-Windows/releases/latest',
    repoUrl: 'https://github.com/hananchaliq/Aurora-Windows',
    sha256: '',
    recommended: true,
    steps: [
      `Unduh Aurora-Windows-${AURORA_WINDOWS_VERSION}-Setup.msi dari tombol di atas.`,
      'Klik dua kali file .msi untuk menjalankan wizard instalasi resmi Windows (shortcut Start Menu & Desktop dibuat otomatis). Jika muncul Windows SmartScreen, pilih "More info" lalu "Run anyway".',
      'Siap dipakai dengan iOS 27 Liquid Glass Motion UI, tata letak responsif segala ukuran jendela, FFmpeg bawaan, Dengar Bersama lintas OS, dan pengingat update otomatis ke web.',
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
  version: string;
  summary: string;
  points: string[];
}

export const RELEASE_HIGHLIGHTS_V150: ReleaseHighlight[] = [
  {
    platform: 'Android',
    version: AURORA_VERSION,
    summary:
      'Putar lagu tanpa jeda saat main game atau scroll sosmed, Acak Pintar sesuai suasana lagu, dan menu kaca lentur 1:1 iOS.',
    points: [
      'Musik tetap jalan tanpa ke-pause sendiri saat main game, scroll TikTok/Instagram, atau pindah aplikasi, plus suara mengecil halus saat jeda ala Spotify.',
      'Acak Pintar kini benar-benar paham suasana & tema lagu (Phonk, Galau, Santai, Anime, dll) tanpa memutar lagu itu-itu saja.',
      'Menu bawah & mini-player kaca makin lentur seperti WhatsApp/Instagram iOS dengan tampilan lebih bersih, bebas pop-up shuffle yang mengganggu, dan tetap ringan di RAM 4–6 GB.',
      'Pustaka jauh lebih lengkap (cari di pustaka, tab Artis, sematkan playlist, daftar mingguan/bulanan asli) serta lirik karaoke jauh lebih akurat & bisa atur jeda waktu.',
    ],
  },
  {
    platform: 'Windows',
    version: AURORA_WINDOWS_VERSION,
    summary:
      'Ekosistem iOS 27 Liquid Glass + Liquid Toggle 120fps, Pusat Kontrol Cepat, tata letak responsif segala ukuran jendela, installer resmi .msi, dan auto-update ke web.',
    points: [
      'Material iOS 27 Liquid Glass yang ringan di GPU lengkap dengan Liquid Toggle elastis saat diklik, Ambient Artwork Aura, dan floating dock kaca.',
      'Pusat Kontrol Cepat di titlebar (Spatial 8D, Autoplay, SponsorBlock, Timer Tidur, Kualitas Audio, Efek Suara Instan) serta overlay Pintasan Keyboard (tombol ?).',
      'Tata letak adaptif penuh dari jendela ringkas 760px hingga layar lebar: Sidebar otomatis menyusut ke icon-rail, panel kanan melayang, dan kontrol pemutar menyesuaikan.',
      'Penginstalan resmi berbasis Windows Installer (.msi) dengan shortcut Start Menu & Desktop otomatis, serta pengecekan update berkala yang langsung mengarahkan ke web resmi.',
    ],
  },
  {
    platform: 'iOS',
    version: AURORA_VERSION,
    summary:
      'Pemutaran jauh lebih cepat & antikeluh, musik tetap jalan di aplikasi lain, navigasi kaca elastis ala WhatsApp/IG, dan Pustaka lebih mewah.',
    points: [
      'Perbaikan besar mesin putar iOS: lagu terbuka jauh lebih cepat, lebih banyak lagu langsung bisa diputar, dan otomatis lanjut lancar dengan suara jeda halus ala Spotify.',
      'Bisa tetap dengar musik tanpa ke-pause saat scroll TikTok, Instagram, atau main game, dengan pemulihan suara otomatis selesai telepon.',
      'Menu bawah & mini-player kaca makin elastis dan nyaman seperti WhatsApp/Instagram iOS, bebas pop-up shuffle yang mengganggu.',
      'Acak Pintar paham suasana lagu, Pustaka makin kaya (pencarian, tab Artis, sematkan playlist), serta sinkronisasi lirik lebih mulus dengan pengatur timing.',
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
    shortLabel: 'iOS 27 Liquid',
    title: 'Liquid Glass iOS 27, Liquid Toggle 120fps & Dynamic Island',
    subtitle: 'Tetesan kaca cair elastis saat diklik, Pusat Kontrol Cepat di Windows, dan Dynamic Island sistem di Android.',
    description:
      'Di Windows v1.7.0, seluruh shell memakai material iOS 27 Liquid Glass ringan dengan Liquid Toggle yang memanjang seperti tetesan kaca cair saat ditekan, Pusat Kontrol Cepat (Spatial 8D, Timer Tidur, Audio FX), dan layout responsif dari 760px hingga 4K. Di iOS & Android, dock melengkung 120fps turun ke 0% beban GPU saat diam.',
    specs: ['Liquid Toggle iOS 27', 'Pusat Kontrol Cepat', '0% GPU saat diam', 'Responsif & MSI'],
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
    feature: 'Liquid Glass iOS 27 & Dynamic Island',
    aurora: 'Liquid Toggle iOS 27 + Metal Glass + Dynamic Island',
    freeStream: 'UI standar berbeda tiap platform',
    modApps: 'Tambalan UI tidak konsisten',
  },
  {
    feature: 'Audio FX, Pusat Kontrol & lirik multi-sumber',
    aurora: '12 DSP, Pusat Kontrol Cepat, lirik & SponsorBlock',
    freeStream: 'EQ dasar & lirik dibatasi',
    modApps: 'Sering tidak sinkron',
  },
  {
    feature: 'Installer MSI, Sync V2 & selalu terupdate',
    aurora: 'Windows MSI resmi, Sync V2 3 OS & redirect web',
    freeStream: 'Unduh offline terkunci langganan',
    modApps: 'Harus cari file manual di situs luar',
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
      'Desktop Windows (.msi Installer) dengan iOS 27 Liquid Glass & Liquid Toggle, Pusat Kontrol Cepat, FFmpeg bawaan, Live Photo 3D, Dengar Bersama, dan auto-update web.',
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
      'Halo Hanan! Gue habis cobain Aurora Music v1.7.0, keren banget gratis & bebas iklan. Mau jajanin cemilan / es teh nih buat semangatin update berikutnya, kirim QRIS / rekeningnya ya!',
  },
  {
    id: 'makan',
    label: 'Traktir Makan / Mie',
    hint: 'Support tenaga ngoding rilis selanjutnya',
    preview:
      'Halo Hanan! Aurora Music v1.7.0 mantap parah, fitur Live Photo 3D, Dengar Bersama, sama Audio FX-nya kepake banget. Gue mau jajanin makan siang / mie nih buat support project Aurora, boleh minta info QRIS / e-wallet-nya?',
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
