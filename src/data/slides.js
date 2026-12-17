export const deckMeta = {
  headerLabel: 'Seminar Proposal Skripsi — Ghina Firdayanti (2310412220010)',
  slides: [
    {
      id: 'slide-1',
      label: 'Sampul',
      backgroundMode: 'prominent',
      showHeaderLabel: false,
    },
    {
      id: 'slide-2',
      label: 'BAB I PENDAHULUAN',
      backgroundMode: 'calm',
      showHeaderLabel: true,
    },
    {
      id: 'slide-3',
      label: 'Rumusan Masalah & Tujuan',
      backgroundMode: 'calm',
      showHeaderLabel: true,
    },
    {
      id: 'slide-4',
      label: 'BAB II TINJAUAN PUSTAKA',
      backgroundMode: 'calm',
      showHeaderLabel: true,
    },
    {
      id: 'slide-5',
      label: 'PENELITIAN TERDAHULU',
      backgroundMode: 'calm',
      showHeaderLabel: true,
    },
    {
      id: 'slide-6',
      label: 'HIPOTESIS DAN MODEL PENELITIAN',
      backgroundMode: 'calm',
      showHeaderLabel: true,
    },
    {
      id: 'slide-7',
      label: 'BAB III METODE PENELITIAN',
      backgroundMode: 'calm',
      showHeaderLabel: true,
    },
    {
      id: 'slide-8',
      label: 'TEKNIK ANALISIS DATA',
      backgroundMode: 'calm',
      showHeaderLabel: true,
    },
    {
      id: 'slide-9',
      label: 'Penutup',
      backgroundMode: 'prominent',
      showHeaderLabel: false,
    },
  ],
};

export const slide1Data = {
  logoSrc: '/images/logo-ulm.png',
  logoAlt: 'Logo Universitas Lambung Mangkurat',
  campusLines: [
    'PROGRAM STUDI ADMINISTRASI BISNIS',
    'FAKULTAS ILMU SOSIAL DAN ILMU POLITIK',
    'UNIVERSITAS LAMBUNG MANGKURAT',
  ],
  badge: 'SEMINAR PROPOSAL SKRIPSI',
  titleParts: [
    { text: 'PENGARUH ', italic: false },
    { text: 'NEGATIVE ELECTRONIC WORD OF MOUTH', italic: true },
    { text: ' TERHADAP ', italic: false },
    { text: 'REVISIT INTENTION', italic: true },
    { text: ' WISATAWAN MELALUI ', italic: false },
    { text: 'DESTINATION IMAGE', italic: true },
    {
      text: ' SEBAGAI VARIABEL MEDIASI PADA PASAR TERAPUNG LOK BAINTAN KABUPATEN BANJAR',
      italic: false,
    },
  ],
  authorHeading: 'Oleh:',
  authorName: 'GHINA FIRDAYANTI',
  authorNim: 'NIM. 2310412220010',
  lecturers: [
    {
      role: 'Dosen Pembimbing:',
      name: 'Dr. Taharuddin, S.Sos., M.M.',
      nip: 'NIP. 197401102000031001',
    },
    {
      role: 'Dosen Penguji 1:',
      name: 'Dr. Hairudinor, S.Sos., M.M.',
      nip: 'NIP. 197306161999031003',
    },
    {
      role: 'Dosen Penguji II:',
      name: 'Hj. Nurul Wahyuni, S.Sos., M.AB.',
      nip: 'NIP. 197511052001122001',
    },
  ],
};

export const slide2Data = {
  title: 'BAB I PENDAHULUAN',
  tabs: [
    {
      id: '2A-2B',
      labelParts: [
        { text: 'Digitalisasi, Objek & Kunjungan Wisatawan', italic: false },
      ],
    },
    {
      id: '2C-2D',
      labelParts: [
        { text: 'Negative E-WOM', italic: true },
        { text: ', Pra-Survei & ', italic: false },
        { text: 'Gap', italic: true },
      ],
    },
  ],
  babak2A: {
    leftTitle: 'Perkembangan Digitalisasi',
    leftBody:
      'Perkembangan internet mengubah cara wisatawan memperoleh informasi mengenai destinasi melalui media sosial dan platform ulasan digital (Chaffey & Ellis-Chadwick, 2022).',
    dropdown: {
      trigger: 'Perkembangan Tingkat Penetrasi Internet Indonesia',
      src: '/images/chart-penetrasi-internet.png',
      caption:
        'Sumber: Asosiasi Penyelenggara Jasa Internet Indonesia (APJII), 2025.',
      alt: '2018 64,80%; 2020 73,70%; 2022 77,01%; 2023 78,19%; 2024 79,50%; 2025 80,66%.',
    },
    rightTitle: 'Objek Penelitian',
    rightBody:
      'Pasar Terapung Lok Baintan merupakan destinasi wisata budaya di Kabupaten Banjar yang mempertahankan aktivitas perdagangan tradisional di atas sungai. Namun, jumlah kunjungan wisatawan justru mengalami penurunan dalam beberapa tahun terakhir.',
  },
  babak2B: {
    title: 'Jumlah Kunjungan Wisatawan',
    leftChart: {
      src: '/images/chart-perjalanan-kalsel.png',
      alt: 'Perjalanan wisatawan nusantara Kalimantan Selatan 2021 4.506.915; 2022 5.716.978; 2023 7.553.270; 2024 12.638.829.',
    },
    rightChart: {
      src: '/images/chart-kunjungan-lok-baintan.png',
      alt: 'Kunjungan Lok Baintan 2019 66.216; 2020 27.362; 2021 47.568; 2022 117.191; 2023 79.120; 2024 61.356.',
    },
    sourceCaption: 'Sumber: Disbudporapar Kabupaten Banjar, 2025.',
    dropdown: {
      trigger: 'Penjelasan',
      body: 'Meskipun perjalanan wisatawan di Kalimantan Selatan mengalami peningkatan, jumlah kunjungan wisatawan Pasar Terapung Lok Baintan justru mengalami penurunan. Kondisi ini menunjukkan perlunya penelitian mengenai faktor yang berkaitan dengan hal tersebut.',
    },
  },
  babak2C: {
    titleParts: [
      { text: 'Fenomena ', italic: false },
      { text: 'Negative E-WOM', italic: true },
      { text: ' dan Hasil Pra-Survei', italic: false },
    ],
    body: 'Perkembangan media digital memungkinkan wisatawan membagikan pengalaman positif maupun negatif mengenai destinasi wisata. Informasi negatif diduga mempengaruhi citra destinasi dan pertimbangan wisatawan untuk berkunjung maupun niat berkunjung kembali.',
    dropdowns: [
      {
        id: 'pra-survei',
        trigger: 'Hasil pra-survei terhadap 40 wisatawan',
        src: '/images/chart-pra-survei.png',
        alt: 'Pernah mencari informasi melalui internet atau media sosial 87,5%; pernah menemukan ulasan negatif 52,5%; ulasan wisatawan lain memengaruhi gambaran destinasi 75%; persepsi destinasi menjadi pertimbangan berkunjung 72,5%.',
      },
      {
        id: 'jenis-keluhan',
        trigger: 'Jenis keluhan yang ditemukan',
        src: '/images/chart-jenis-keluhan.png',
        alt: 'Jenis keluhan yang ditemukan',
      },
      {
        id: 'bukti-ulasan',
        trigger: 'Bukti ulasan digital',
        tabs: [
          {
            label: 'Google Review',
            src: '/images/bukti-ulasan-google.png',
            alt: 'Google Review',
          },
          {
            label: 'Komentar Media Sosial',
            src: '/images/bukti-komentar-medsos.png',
            alt: 'Komentar Media Sosial',
          },
        ],
      },
    ],
    variableRationale: {
      id: 'dasar-pemilihan-variabel',
      trigger: 'Dasar Pemilihan Variabel Penelitian',
      items: [
        {
          titleParts: [
            { text: 'Negative Electronic Word of Mouth', italic: true },
            { text: ' (X)', italic: false },
          ],
          body: 'Keberadaan informasi dan ulasan negatif mengenai destinasi pada berbagai platform digital.',
        },
        {
          titleParts: [
            { text: 'Destination Image', italic: true },
            { text: ' (Z)', italic: false },
          ],
          body: 'Informasi negatif berpotensi memengaruhi persepsi, keyakinan, dan perasaan wisatawan terhadap destinasi.',
        },
        {
          titleParts: [
            { text: 'Revisit Intention', italic: true },
            { text: ' (Y)', italic: false },
          ],
          body: 'Citra destinasi yang terbentuk berpotensi memengaruhi niat wisatawan untuk berkunjung kembali.',
        },
      ],
    },
  },
  babak2D: {
    cards: [
      {
        id: 'phenomenon-gap',
        titleParts: [{ text: 'Phenomenon Gap', italic: true }],
        bodyParts: [
          {
            text: 'Terjadi penurunan jumlah kunjungan wisatawan Pasar Terapung Lok Baintan di tengah peningkatan perjalanan wisatawan Kalimantan Selatan, disertai keberadaan ulasan negatif pada berbagai platform digital.',
            italic: false,
          },
        ],
      },
      {
        id: 'research-gap',
        titleParts: [{ text: 'Research Gap', italic: true }],
        bodyParts: [
          {
            text: 'Terdapat inkonsistensi hasil penelitian terdahulu mengenai hubungan antarvariabel, baik secara langsung maupun melalui variabel mediasi.',
            italic: false,
          },
        ],
      },
      {
        id: 'novelty',
        titleParts: [
          { text: 'Novelty', italic: true },
          { text: ' (Kebaruan Penelitian)', italic: false },
        ],
        bodyParts: [
          { text: 'Pengujian pengaruh ', italic: false },
          { text: 'Negative Electronic Word of Mouth', italic: true },
          { text: ' terhadap ', italic: false },
          { text: 'Revisit Intention', italic: true },
          { text: ' melalui ', italic: false },
          { text: 'Destination Image', italic: true },
          {
            text: ' sebagai variabel mediasi dalam konteks destinasi wisata pasar terapung tradisional berbasis kearifan lokal, yaitu Pasar Terapung Lok Baintan Kabupaten Banjar.',
            italic: false,
          },
        ],
      },
      {
        id: 'urgensi',
        titleParts: [{ text: 'Urgensi Penelitian', italic: false }],
        bodyParts: [
          {
            text: 'Keberlanjutan kunjungan wisatawan memiliki peran penting dalam mendukung aktivitas ekonomi dan pelestarian budaya masyarakat setempat. Oleh karena itu, diperlukan kajian mengenai peran ulasan negatif dalam membentuk citra destinasi dan niat berkunjung kembali.',
            italic: false,
          },
        ],
      },
    ],
  },
};


export const slide3Data = {
  leftHeading: 'RUMUSAN MASALAH',
  rightHeading: 'TUJUAN PENELITIAN',
  rows: [
    {
      num: '1)',
      questionParts: [
        { text: 'Apakah ', italic: false },
        { text: 'Negative Electronic Word of Mouth', italic: true },
        { text: ' berpengaruh signifikan terhadap ', italic: false },
        { text: 'Destination Image', italic: true },
        {
          text: ' pada Pasar Terapung Lok Baintan Kabupaten Banjar?',
          italic: false,
        },
      ],
      objectiveParts: [
        { text: 'Untuk mengetahui dan menguji pengaruh signifikan ', italic: false },
        { text: 'Negative Electronic Word of Mouth', italic: true },
        { text: ' terhadap ', italic: false },
        { text: 'Destination Image', italic: true },
        {
          text: ' pada Pasar Terapung Lok Baintan Kabupaten Banjar.',
          italic: false,
        },
      ],
    },
    {
      num: '2)',
      questionParts: [
        { text: 'Apakah ', italic: false },
        { text: 'Destination Image', italic: true },
        { text: ' berpengaruh signifikan terhadap ', italic: false },
        { text: 'Revisit Intention', italic: true },
        {
          text: ' Wisatawan pada Pasar Terapung Lok Baintan Kabupaten Banjar?',
          italic: false,
        },
      ],
      objectiveParts: [
        { text: 'Untuk mengetahui dan menguji pengaruh signifikan ', italic: false },
        { text: 'Destination Image', italic: true },
        { text: ' terhadap ', italic: false },
        { text: 'Revisit Intention', italic: true },
        {
          text: ' Wisatawan pada Pasar Terapung Lok Baintan Kabupaten Banjar.',
          italic: false,
        },
      ],
    },
    {
      num: '3)',
      questionParts: [
        { text: 'Apakah ', italic: false },
        { text: 'Negative Electronic Word of Mouth', italic: true },
        { text: ' berpengaruh signifikan terhadap ', italic: false },
        { text: 'Revisit Intention', italic: true },
        {
          text: ' Wisatawan pada Pasar Terapung Lok Baintan Kabupaten Banjar?',
          italic: false,
        },
      ],
      objectiveParts: [
        { text: 'Untuk mengetahui dan menguji pengaruh signifikan ', italic: false },
        { text: 'Negative Electronic Word of Mouth', italic: true },
        { text: ' terhadap ', italic: false },
        { text: 'Revisit Intention', italic: true },
        {
          text: ' Wisatawan pada Pasar Terapung Lok Baintan Kabupaten Banjar.',
          italic: false,
        },
      ],
    },
    {
      num: '4)',
      questionParts: [
        { text: 'Apakah ', italic: false },
        { text: 'Negative Electronic Word of Mouth', italic: true },
        { text: ' berpengaruh signifikan terhadap ', italic: false },
        { text: 'Revisit Intention', italic: true },
        { text: ' Wisatawan melalui ', italic: false },
        { text: 'Destination Image', italic: true },
        {
          text: ' sebagai variabel mediasi pada Pasar Terapung Lok Baintan Kabupaten Banjar?',
          italic: false,
        },
      ],
      objectiveParts: [
        { text: 'Untuk mengetahui dan menguji pengaruh signifikan ', italic: false },
        { text: 'Negative Electronic Word of Mouth', italic: true },
        { text: ' terhadap ', italic: false },
        { text: 'Revisit Intention', italic: true },
        { text: ' Wisatawan melalui ', italic: false },
        { text: 'Destination Image', italic: true },
        {
          text: ' pada Pasar Terapung Lok Baintan Kabupaten Banjar',
          italic: false,
        },
      ],
    },
  ],
};

export const slide4Data = {
  title: 'BAB II TINJAUAN PUSTAKA',
  variables: [
    {
      id: 'X',
      headingParts: [
        { text: 'NEGATIVE ELECTRONIC WORD OF MOUTH', italic: true },
        { text: ' (X)', italic: false },
      ],
      parts: [
        {
          text: 'Bentuk komunikasi daring yang berisi ulasan negatif atau opini mengenai ketidakpuasan konsumen terhadap produk, layanan, maupun pengalaman yang diperolehnya (He et al., 2023).',
          italic: false,
        },
      ],
    },
    {
      id: 'Z',
      headingParts: [
        { text: 'DESTINATION IMAGE', italic: true },
        { text: ' (Z)', italic: false },
      ],
      parts: [
        {
          text: 'Berkaitan dengan kesan, keyakinan, pengetahuan, serta perasaan seseorang terhadap suatu destinasi (Ragb et al., 2020).',
          italic: false,
        },
      ],
    },
    {
      id: 'Y',
      headingParts: [
        { text: 'REVISIT INTENTION', italic: true },
        { text: ' (Y)', italic: false },
      ],
      parts: [
        { text: 'Bentuk niat perilaku (', italic: false },
        { text: 'behavioral intention', italic: true },
        {
          text: ') yang menunjukkan keinginan konsumen untuk melakukan kunjungan kembali berdasarkan pengalaman kunjungan sebelumnya (Zeithaml et al., 2018).',
          italic: false,
        },
      ],
    },
  ],
  theoriesHeading: 'TEORI YANG MENDUKUNG',
  centerTheory: {
    id: 'sor',
    relation: 'X → Z → Y',
    theoryParts: [
      { text: 'Stimulus–Organism–Response', italic: true },
      { text: ' (S-O-R) ', italic: false },
      { text: 'Theory', italic: true },
    ],
    author: 'Mehrabian dan Russell (1974)',
    body: 'Rangsangan dari lingkungan eksternal dapat mempengaruhi kondisi internal individu yang kemudian menghasilkan respons perilaku tertentu.',
    sorModel: [
      {
        letter: 'S',
        stage: 'Stimulus',
        variable: 'Negative e-WOM',
        description: 'Informasi negatif yang diterima melalui internet.',
        bg: '#1E56A0',
      },
      {
        letter: 'O',
        stage: 'Organism',
        variable: 'Destination Image',
        description: 'Persepsi dan perasaan wisatawan terhadap destinasi.',
        bg: '#967440',
      },
      {
        letter: 'R',
        stage: 'Response',
        variable: 'Revisit Intention',
        description: 'Niat wisatawan untuk berkunjung kembali.',
        bg: '#2D755E',
      },
    ],
  },
  branchTheories: [
    {
      id: 'iit',
      relation: 'X → Z',
      theoryParts: [{ text: 'Information Integration Theory', italic: true }],
      author: 'Anderson (1981)',
      body: 'Individu mengintegrasikan berbagai informasi yang diterima untuk membentuk suatu penilaian.',
    },
    {
      id: 'prt',
      relation: 'X → Y',
      theoryParts: [{ text: 'Perceived Risk Theory', italic: true }],
      author: 'Bauer (1960)',
      body: 'Risiko dan ketidakpastian menjadi pertimbangan individu dalam menentukan suatu keputusan.',
    },
    {
      id: 'evt',
      relation: 'Z → Y',
      theoryParts: [{ text: 'Expectancy-Value Theory', italic: true }],
      author: 'Fishbein dan Ajzen (1975)',
      body: 'Keyakinan dan evaluasi individu terhadap suatu objek mempengaruhi kecenderungan perilakunya.',
    },
  ],
};

export const slide5Data = {
  title: 'PENELITIAN TERDAHULU',
  rows: [
    {
      id: 'study-1',
      researcher: 'Putra et al. (2026)',
      xz: '—',
      zy: '+S',
      xy: 'TS',
      xzy: '—',
      titleParts: [
        { text: 'Pengaruh Citra Destinasi dan ', italic: false },
        { text: 'Negative Electronic Word of Mouth', italic: true },
        { text: ' (', italic: false },
        { text: 'Negative E-WOM', italic: true },
        {
          text: ') terhadap Niat Berkunjung Kembali ke Pantai Kuta, Kecamatan Kuta, Bali',
          italic: false,
        },
      ],
    },
    {
      id: 'study-2',
      researcher: 'Zulhajj et al. (2025)',
      xz: '—',
      zy: '+S',
      xy: '—',
      xzy: '—',
      titleParts: [
        {
          text: 'Electronic Word of Mouth and Revisit Intention: The Mediating Role of Destination Image in Goa Lawah Tourism Village, Indonesia',
          italic: true,
        },
      ],
    },
    {
      id: 'study-3',
      researcher: 'Rohmania (2022)',
      xz: '—',
      zy: 'TS',
      xy: '+S',
      xzy: '—',
      titleParts: [
        {
          text: 'Pengaruh Citra Destinasi, Motivasi Wisatawan dan E-WOM Negatif Terhadap Niat Berkunjung Ulang',
          italic: false,
        },
      ],
    },
    {
      id: 'study-4',
      researcher: 'Artuger & Cetinsoz (2017)',
      xz: '—',
      zy: 'S',
      xy: '—',
      xzy: '—',
      titleParts: [
        {
          text: 'The Impact of Destination Image and the Intention to Revisit: A Study Regarding Arab Tourists',
          italic: true,
        },
      ],
    },
    {
      id: 'study-5',
      researcher: 'Noviyani (2023)',
      xz: '+S',
      zy: '+S',
      xy: '+S',
      xzy: 'S',
      titleParts: [
        { text: 'Pengaruh ', italic: false },
        { text: 'Negative Electronic Word of Mouth', italic: true },
        {
          text: ' (N-EWOM) terhadap Citra Merek yang berdampak pada Niat Pembelian Ulang oleh ',
          italic: false,
        },
        { text: 'Followers', italic: true },
        { text: ' Twitter Indihome', italic: false },
      ],
    },
    {
      id: 'study-6',
      researcher: 'Santika et al. (2024)',
      xz: '-S',
      zy: '—',
      xy: '-S',
      xzy: 'S',
      titleParts: [
        { text: 'Pengaruh ', italic: false },
        { text: 'Negative e-WOM', italic: true },
        { text: ' terhadap ', italic: false },
        { text: 'Brand Image', italic: true },
        { text: ' dan ', italic: false },
        { text: 'Repurchase Intention', italic: true },
        { text: ' pada Konsumen Vaseline di Kota Bandung', italic: false },
      ],
    },
    {
      id: 'study-7',
      researcher: 'Khodijah (2025)',
      xz: '-S',
      zy: '+S',
      xy: '-S',
      xzy: 'S',
      titleParts: [
        { text: 'Pengaruh ', italic: false },
        { text: 'Negative E-WOM', italic: true },
        { text: ' terhadap ', italic: false },
        { text: 'Repurchase Intention', italic: true },
        { text: ' dengan ', italic: false },
        { text: 'Brand Image', italic: true },
        { text: ' sebagai Variabel ', italic: false },
        { text: 'Intervening', italic: true },
        { text: ' pada Konsumen MCDonald’s di Banjarmasin', italic: false },
      ],
    },
    {
      id: 'study-8',
      researcher: 'Irawati (2023)',
      xz: 'TS',
      zy: 'S',
      xy: 'S',
      xzy: 'TS',
      titleParts: [
        { text: 'Pengaruh ', italic: false },
        { text: 'Negative Electronic Word of Mouth', italic: true },
        { text: ' terhadap ', italic: false },
        { text: 'Repurchase Intention', italic: true },
        { text: ' dengan ', italic: false },
        { text: 'Brand Image', italic: true },
        { text: ' sebagai Variabel ', italic: false },
        { text: 'Intervening', italic: true },
        { text: ' Studi Kasus pada Ice Cream AICE', italic: false },
      ],
    },
    {
      id: 'study-9',
      researcher: 'Susanti & Pudjoprastyono (2026)',
      xz: '—',
      zy: '—',
      xy: '-S',
      xzy: '—',
      titleParts: [
        {
          text: 'The Effect of Product Quality and Negative E-WOM on Repurchase Intention of Pixy Compact Powder on Shopee in Surabaya City',
          italic: true,
        },
      ],
    },
    {
      id: 'study-10',
      researcher: 'Lo et al. (2026)',
      xz: '—',
      zy: '—',
      xy: '-S',
      xzy: '—',
      titleParts: [
        {
          text: 'The Impact of Trust and Negative E-WOM on Repurchase Intention: The Mediating Role of Satisfaction on Clarification: Study of Misleading Green Marketing on Disposable Gallon',
          italic: true,
        },
      ],
    },
    {
      id: 'study-11',
      researcher: 'Rezeki et al. (2023)',
      xz: 'TS',
      zy: 'S',
      xy: 'S',
      xzy: 'TS',
      titleParts: [
        {
          text: 'Analysis of The Influence of Brand Image and Negative Electronic Word of Mouth on Repurchase Intention of Ice Cream Aice Consumers',
          italic: true,
        },
      ],
    },
  ],
  legendLine1: 'S = Signifikan · TS = Tidak signifikan',
  legendLine2:
    '(+) Pengaruh positif · (−) Pengaruh negatif · — Tidak dicantumkan atau tidak diuji',
};

export const slide6Data = {
  title: 'HIPOTESIS DAN MODEL PENELITIAN',
  legendDirect: '──▶ : Berpengaruh secara Langsung',
  legendIndirect: '┄┄▶ : Berpengaruh secara Tidak Langsung',
  hypothesesHeading: 'Hipotesis',
  hypotheses: [
    {
      id: 'H1',
      code: 'H₁:',
      parts: [
        { text: 'Negative Electronic Word of Mouth', italic: true },
        { text: ' berpengaruh signifikan terhadap ', italic: false },
        { text: 'Destination Image', italic: true },
        {
          text: ' pada Pasar Terapung Lok Baintan Kabupaten Banjar.',
          italic: false,
        },
      ],
    },
    {
      id: 'H2',
      code: 'H₂:',
      parts: [
        { text: 'Destination Image', italic: true },
        { text: ' berpengaruh signifikan terhadap ', italic: false },
        { text: 'Revisit Intention', italic: true },
        {
          text: ' wisatawan pada Pasar Terapung Lok Baintan Kabupaten Banjar.',
          italic: false,
        },
      ],
    },
    {
      id: 'H3',
      code: 'H₃:',
      parts: [
        { text: 'Negative Electronic Word of Mouth', italic: true },
        { text: ' berpengaruh signifikan terhadap ', italic: false },
        { text: 'Revisit Intention', italic: true },
        {
          text: ' wisatawan pada Pasar Terapung Lok Baintan Kabupaten Banjar.',
          italic: false,
        },
      ],
    },
    {
      id: 'H4',
      code: 'H₄:',
      parts: [
        { text: 'Negative Electronic Word of Mouth', italic: true },
        { text: ' berpengaruh signifikan terhadap ', italic: false },
        { text: 'Revisit Intention', italic: true },
        { text: ' melalui ', italic: false },
        { text: 'Destination Image', italic: true },
        {
          text: ' sebagai variabel mediasi pada Pasar Terapung Lok Baintan Kabupaten Banjar.',
          italic: false,
        },
      ],
    },
  ],
};

export const slide7Data = {
  title: 'BAB III METODE PENELITIAN',
  cards: [
    {
      id: 'pendekatan',
      label: 'PENDEKATAN',
      valueParts: [{ text: 'Kuantitatif', italic: false }],
      body: 'Digunakan untuk mengukur persepsi responden serta menguji arah dan besarnya pengaruh antar variabel secara statistik, baik langsung maupun tidak langsung.',
    },
    {
      id: 'desain',
      label: 'DESAIN',
      valueParts: [
        { text: 'Survei (', italic: false },
        { text: 'Explanatory Research', italic: true },
        { text: ')', italic: false },
      ],
      body: 'Untuk menjelaskan hubungan pengaruh antar variabel berdasarkan hipotesis yang telah dirumuskan melalui metode survei (Sihotang, 2023)',
    },
    {
      id: 'waktu',
      label: 'WAKTU PENGUMPULAN DATA',
      valueParts: [{ text: 'Cross-sectional', italic: true }],
      body: 'Pengumpulan data dilakukan dalam satu periode dengan satu kali pengukuran pada setiap responden (Paramita et al., 2021)',
    },
    {
      id: 'lokasi',
      label: 'LOKASI',
      valueParts: [{ text: 'Pasar Terapung Lok Baintan', italic: false }],
      bodyLines: [
        'Desa Lok Baintan, Kecamatan Sungai Tabuk, Kabupaten Banjar, Kalimantan Selatan.',
        'Dipilih berdasarkan fenomena penurunan kunjungan dan ulasan negatif wisatawan di media digital.',
      ],
    },
    {
      id: 'populasi',
      label: 'POPULASI',
      valueParts: [
        {
          text: 'Wisatawan Pasar Terapung Lok Baintan',
          italic: false,
        },
      ],
      fullText:
        'Wisatawan Pasar Terapung Lok Baintan yang memiliki karakteristik sesuai dengan tujuan penelitian.',
      criteriaHeading: 'Kriteria responden:',
      criteriaList: [
        'Berusia minimal 17 tahun.',
        'Pernah berkunjung ke Pasar Terapung Lok Baintan minimal satu kali.',
        'Memiliki dan menggunakan media sosial untuk mencari informasi wisata serta pernah melihat atau membaca informasi negatif mengenai Pasar Terapung Lok Baintan di internet.',
      ],
    },
    {
      id: 'sampel',
      label: 'BESAR SAMPEL',
      valueParts: [{ text: '100 responden · Rumus Lemeshow', italic: false }],
      lead: 'Jumlah populasi yang memenuhi karakteristik penelitian belum diketahui secara pasti.',
      note: 'Target ditetapkan sebanyak 100 responden untuk mengantisipasi jawaban kuesioner yang tidak lengkap atau tidak memenuhi kriteria.',
    },
    {
      id: 'sampling',
      label: 'TEKNIK SAMPLING',
      valueParts: [
        { text: 'Non-probability Sampling', italic: true },
        { text: ' · ', italic: false },
        { text: 'Purposive sampling', italic: true },
      ],
      bodyParts: [
        {
          text: 'Teknik pengambilan sampel tanpa peluang yang sama bagi setiap anggota populasi, dengan ',
          italic: false,
        },
        { text: 'purposive sampling', italic: true },
        {
          text: ' sebagai teknik pemilihan responden berdasarkan kriteria tertentu sesuai tujuan penelitian (Paramita et al., 2021).',
          italic: false,
        },
      ],
    },
    {
      id: 'pengumpulan',
      label: 'TEKNIK PENGUMPULAN DATA',
      valueParts: [{ text: 'Data Primer · Data Sekunder', italic: false }],
      triggers: [
        {
          id: 'data-primer',
          label: 'Data Primer',
          bodyParts: [
            {
              text: 'Data Primer: Kuesioner tertutup secara langsung dan melalui ',
              italic: false,
            },
            { text: 'Google Forms', italic: true },
            { text: '.', italic: false },
          ],
        },
        {
          id: 'data-sekunder',
          label: 'Data Sekunder',
          bodyParts: [
            {
              text: 'Data Sekunder: Buku, jurnal, dokumentasi, data kunjungan wisatawan, dan ulasan digital.',
              italic: false,
            },
          ],
        },
      ],
    },
  ],
};

export const slide8Data = {
  title: 'TEKNIK ANALISIS DATA',
  parentCard: {
    titleParts: [
      {
        text: 'Partial Least Squares – Structural Equation Modeling',
        italic: true,
      },
      { text: ' (PLS-SEM) | SmartPLS 4', italic: false },
    ],
    dropdownBody:
      'Digunakan untuk menguji hubungan antar variabel laten, pengaruh langsung dan tidak langsung, serta model yang melibatkan variabel mediasi tanpa mensyaratkan distribusi normal multivariat (Hair et al., 2022).',
  },
  columns: [
    {
      titleParts: [
        { text: 'Analisis ', italic: false },
        { text: 'Outer Model', italic: true },
      ],
      lead: 'Untuk menguji kualitas hubungan antara setiap indikator dengan konstruk laten yang diwakilinya.',
      bullets: [
        [
          { text: 'Validitas konvergen: ', italic: false },
          { text: 'outer loading', italic: true },
          { text: ' ≥ 0,70 dan AVE ≥ 0,50', italic: false },
        ],
        [{ text: 'Validitas diskriminan: HTMT < 0,85', italic: false }],
        [
          { text: 'Reliabilitas: ', italic: false },
          { text: "Cronbach's Alpha, Composite Reliability", italic: true },
          { text: ' ≥ 0,70', italic: false },
        ],
      ],
    },
    {
      titleParts: [
        { text: 'Analisis ', italic: false },
        { text: 'Inner Model', italic: true },
      ],
      lead: 'Digunakan untuk menguji kekuatan dan hubungan antar variabel dalam model penelitian.',
      bullets: [
        [{ text: 'VIF: nilai < 5,00', italic: false }],
        [
          {
            text: 'R²: 0,75 = kuat; 0,50 = moderat; 0,25 = lemah.',
            italic: false,
          },
        ],
        [
          {
            text: 'f²: 0,02 = kecil; 0,15 = sedang; 0,35 = besar.',
            italic: false,
          },
        ],
        [
          { text: 'Q²predict', italic: true },
          { text: ' > 0', italic: false },
        ],
      ],
    },
    {
      titleParts: [{ text: 'Alat Uji Hipotesis', italic: false }],
      lead: 'Digunakan untuk mengetahui signifikansi pengaruh langsung dan tidak langsung antar variabel.',
      bullets: [
        [
          { text: 'Bootstrapping', italic: true },
          { text: ' 10.000 subsampel', italic: false },
        ],
        [{ text: 'Tingkat signifikansi 5%', italic: false }],
        [
          { text: 'Pengujian dua arah (', italic: false },
          { text: 'two-tailed test', italic: true },
          { text: ')', italic: false },
        ],
        [
          { text: 'P-value', italic: true },
          { text: ' < 0,05', italic: false },
        ],
        [
          { text: 'T-statistic', italic: true },
          { text: ' > 1,96', italic: false },
        ],
        [
          { text: 'Direct Effect', italic: true },
          { text: ': H1, H2, H3', italic: false },
        ],
        [
          { text: 'Specific Indirect Effect', italic: true },
          { text: ': H4', italic: false },
        ],
      ],
    },
  ],
};

export const slide9Data = {
  logoSrc: slide1Data.logoSrc,
  logoAlt: slide1Data.logoAlt,
  campusLines: slide1Data.campusLines,
  heading: 'TERIMA KASIH',
  authorHeading: slide1Data.authorHeading,
  authorName: slide1Data.authorName,
  authorNim: slide1Data.authorNim,
  lecturers: slide1Data.lecturers,
};
