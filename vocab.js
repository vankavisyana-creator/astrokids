/*
 * AstroKids: Space Word Explorer
 * Tahap 1 memakai AREA_DATA untuk peta. Bank materi di bawah sudah disiapkan
 * agar Tahap 2-4 dapat memakai satu sumber data yang sama.
 */
window.ASTRO_DATA = {
  areas: [
    { id: 'base', name: 'Markas Utama', shortName: 'Markas', icon: '🏠', subtitle: 'Space Base', color: '#273c79', description: 'Tempat astronaut memulai petualangan.' },
    { id: 'observatory', name: 'Dek Teleskop', shortName: 'Teleskop', icon: '🔭', subtitle: 'Star Observatory', color: '#4b3a83', description: 'Tempat mengamati benda-benda langit.' },
    { id: 'gear', name: 'Ruang Perlengkapan', shortName: 'Ruang Gear', icon: '🧰', subtitle: 'Gear Lab', color: '#236b79', description: 'Tempat menyimpan perlengkapan astronaut.' },
    { id: 'launch', name: 'Arena Gravitasi & Peluncuran', shortName: 'Launch Pad', icon: '🚀', subtitle: 'Launch Pad', color: '#7a477f', description: 'Tempat berlatih gerakan dan menyiapkan roket.' }
  ],

  npcs: [
    {
      id: 'captain', name: 'Kapten Astro', title: 'Pemandu Markas', area: 'base', x: 635, y: 420,
      emoji: '👨‍🚀', color: '#ffc66e', phase: 0.2, completeOnAccept: true,
      english: 'Hello, astronaut! Welcome to Space Base. Explore the station and talk to my friends. Let’s learn English together!',
      indonesian: 'Halo, astronaut! Selamat datang di Markas Utama. Jelajahi stasiun dan temui teman-temanku. Ayo belajar bahasa Inggris bersama!',
      lesson: 'Kita akan belajar kata-kata luar angkasa dan membuat kalimat sederhana.',
      questTitle: 'Mulai Petualangan', objective: 'Temui tiga teman Kapten Astro di area galaksi yang berbeda.',
      reward: 'Kamu siap menjelajahi galaksi!'
    },
    {
      id: 'roboEye', name: 'Robo-Eye', title: 'Ahli Pengamat Bintang', area: 'observatory', x: 1815, y: 565,
      emoji: '🤖', color: '#77e7ef', phase: 1.4, completeOnAccept: false,
      english: 'Look at the sky! I see a star. I see the moon. I see a planet. We use “I see” when we look at something.',
      indonesian: 'Lihat langit! I see a star artinya saya melihat bintang. Kita memakai pola “I see” saat melihat sesuatu.',
      lesson: 'Pola kalimat: I see... = Saya melihat...',
      questTitle: 'Mata Elang Astronaut', objective: 'Cari benda berkilau di Dek Teleskop. Pelajari kata-katanya dan kumpulkan minimal 4 benda langit ke tas radar.',
      reward: 'Kamu belajar pola kalimat I see...'
    },
    {
      id: 'botGear', name: 'Bot-Gear', title: 'Penjaga Perlengkapan', area: 'gear', x: 690, y: 1180,
      emoji: '🛠️', color: '#8ce2bb', phase: 2.2, completeOnAccept: false,
      english: 'This is my helmet. I have a helmet. I have boots. We use “I have” to tell what we own or carry.',
      indonesian: 'Ini helm saya. I have a helmet artinya saya punya helm. Kita memakai pola “I have” untuk menceritakan benda yang kita punya.',
      lesson: 'Pola kalimat: I have... = Saya punya...',
      questTitle: 'Perlengkapan Antariksa', objective: 'Temukan dan kumpulkan 7 perlengkapan astronaut. Setelah itu, buka Lab Kalimat untuk menyusun 6 kalimat.',
      reward: 'Kamu belajar pola kalimat I have...'
    },
    {
      id: 'jumpBot', name: 'Jump-Bot', title: 'Pelatih Gravitasi', area: 'launch', x: 2165, y: 1230,
      emoji: '🦾', color: '#ffadcb', phase: 3.1, completeOnAccept: false,
      english: 'Ready to move? I can jump. I can fly. I can float. We use “I can” to tell what we are able to do.',
      indonesian: 'Siap bergerak? I can jump artinya saya bisa melompat. Kita memakai pola “I can” untuk menceritakan kemampuan.',
      lesson: 'Pola kalimat: I can... = Saya bisa...',
      questTitle: 'Latihan Gravitasi', objective: 'Temukan 7 kata aksi di Arena Gravitasi. Setelah 6 latihan selesai, gunakan kata-kata aksi untuk menyalakan 3 mesin roket.',
      reward: 'Kamu belajar pola kalimat I can...'
    }
  ],

  vocabulary: {
    celestial: [
      { word: 'Star', translation: 'Bintang', emoji: '⭐' },
      { word: 'Moon', translation: 'Bulan', emoji: '🌙' },
      { word: 'Sun', translation: 'Matahari', emoji: '☀️' },
      { word: 'Planet', translation: 'Planet', emoji: '🪐' },
      { word: 'Rocket', translation: 'Roket', emoji: '🚀' },
      { word: 'Alien', translation: 'Alien', emoji: '👽' },
      { word: 'Sky', translation: 'Langit', emoji: '🌌' }
    ],
    equipment: [
      { word: 'Helmet', translation: 'Helm', emoji: '🪖' },
      { word: 'Suit', translation: 'Baju astronot', emoji: '👨‍🚀' },
      { word: 'Boots', translation: 'Sepatu bot', emoji: '🥾' },
      { word: 'Gloves', translation: 'Sarung tangan', emoji: '🧤' },
      { word: 'Bag', translation: 'Tas', emoji: '🎒' },
      { word: 'Flag', translation: 'Bendera', emoji: '🚩' },
      { word: 'Map', translation: 'Peta', emoji: '🗺️' }
    ],
    actions: [
      { word: 'Jump', translation: 'Melompat', emoji: '🦘' },
      { word: 'Fly', translation: 'Terbang', emoji: '🪽' },
      { word: 'Run', translation: 'Berlari', emoji: '🏃' },
      { word: 'Walk', translation: 'Berjalan', emoji: '🚶' },
      { word: 'Float', translation: 'Melayang', emoji: '🪂' },
      { word: 'Look', translation: 'Melihat', emoji: '👀' },
      { word: 'Wave', translation: 'Melambai', emoji: '👋' }
    ]
  },

  sentences: {
    see: [
      'I see a star.',
      'I see the moon.',
      'I see the sun.',
      'I see a rocket.',
      'I see a planet.',
      'I see a green alien.'
    ],
    have: [
      'I have a helmet.',
      'I have a suit.',
      'I have boots.',
      'I have a flag.',
      'I have a map.',
      'I have a red bag.'
    ],
    can: [
      'I can jump.',
      'I can fly.',
      'I can run.',
      'I can walk.',
      'I can float.',
      'I can wave.'
    ]
  },

  puzzles: [
    { id: 1, level: 'easy', target: 'I can jump.', words: ['jump', 'I', 'can'], hint: 'Mulai dari kata I (Saya), lalu kata can (bisa) ya!', pattern: 'can' },
    { id: 2, level: 'easy', target: 'I can fly.', words: ['fly', 'can', 'I'], hint: 'Cari kata I dulu di kotak pertama!', pattern: 'can' },
    { id: 3, level: 'easy', target: 'I have boots.', words: ['boots', 'I', 'have'], hint: 'Kata have (punya) selalu berada setelah I.', pattern: 'have' },
    { id: 4, level: 'medium', target: 'I see a star.', words: ['star', 'I', 'a', 'see'], hint: 'Urutannya: I → see → a → nama benda!', pattern: 'see' },
    { id: 5, level: 'medium', target: 'I see the moon.', words: ['moon', 'the', 'I', 'see'], hint: 'Gunakan the tepat sebelum kata moon.', pattern: 'see' },
    { id: 6, level: 'medium', target: 'I have a helmet.', words: ['a', 'helmet', 'have', 'I'], hint: 'Mulai dari I have, lalu a, baru nama benda.', pattern: 'have' },
    { id: 7, level: 'boss', target: 'I see a rocket.', words: ['rocket', 'see', 'a', 'I'], hint: 'Mesin 1 butuh kalimat melihat: I see a...', pattern: 'see', machine: 1 },
    { id: 8, level: 'boss', target: 'I have a flag.', words: ['flag', 'I', 'a', 'have'], hint: 'Mesin 2 butuh kalimat memiliki: I have a...', pattern: 'have', machine: 2 },
    { id: 9, level: 'boss', target: 'I can float.', words: ['float', 'I', 'can'], hint: 'Mesin 3 butuh kalimat aksi: I can...', pattern: 'can', machine: 3 }
  ]
};
