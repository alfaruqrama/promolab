window.LAB_DEFAULTS = {
  "groups": [
    {
      "id": "Hematologi",
      "desc": "Sel-sel darah dan penanda peradangan umum"
    },
    {
      "id": "Koagulasi",
      "desc": "Pembekuan darah dan risiko perdarahan"
    },
    {
      "id": "Imunologi",
      "desc": "Antibodi, penanda infeksi, alergi, dan penanda tumor"
    },
    {
      "id": "Torch",
      "desc": "Infeksi TORCH, penting pada masa kehamilan"
    },
    {
      "id": "Kimia Klinik",
      "desc": "Fungsi hati, ginjal, gula darah, dan vitamin"
    },
    {
      "id": "Elektrolit",
      "desc": "Mineral dan keseimbangan cairan tubuh"
    },
    {
      "id": "Profil Lipid",
      "desc": "Kadar lemak darah dan risiko jantung"
    },
    {
      "id": "Hormon",
      "desc": "Hormon tiroid dan reproduksi"
    },
    {
      "id": "Urine",
      "desc": "Pemeriksaan urine"
    },
    {
      "id": "Faeces",
      "desc": "Pemeriksaan tinja dan saluran cerna"
    },
    {
      "id": "Mikrobiologi",
      "desc": "Deteksi kuman penyebab infeksi"
    },
    {
      "id": "Fertilitas",
      "desc": "Evaluasi kesuburan"
    },
    {
      "id": "Patologi",
      "desc": "Sitologi dan pemeriksaan cairan tubuh"
    },
    {
      "id": "Umum",
      "desc": "Istilah umum pada paket"
    }
  ],
  "marks": {
    "*": {
      "label": "Puasa",
      "desc": "Puasa sebelum pengambilan darah, durasi mengikuti tiap tes"
    },
    "**": {
      "label": "Sampel khusus",
      "desc": "Perlu waktu atau cara pengambilan sampel tertentu"
    },
    "***": {
      "label": "Tanya soal obat",
      "desc": "Tanyakan dulu ke dokter/petugas lab, jangan berhenti sendiri"
    },
    "†": {
      "label": "Pantangan lain",
      "desc": "Ada pantangan aktivitas, makanan, atau minuman tertentu"
    }
  },
  "tests": [
    {
      "id": 1,
      "name": "Darah Lengkap",
      "abbr": "Hematologi Lengkap",
      "group_name": "Hematologi",
      "definition": "Pemeriksaan darah yang menilai kondisi sel-sel darah, antara lain hemoglobin, hematokrit, jumlah eritrosit, leukosit, dan trombosit. Tes ini menjadi skrining awal untuk membantu dokter menilai anemia, infeksi atau peradangan, dan kelainan sel darah.",
      "prep": [
        {
          "t": "Umumnya tidak perlu puasa dari tes ini sendiri. Tetap beri tahu petugas obat rutin yang sedang dikonsumsi."
        }
      ],
      "sort_order": 1000,
      "active": 1
    },
    {
      "id": 3,
      "name": "Laju Endap Darah",
      "abbr": "LED / ESR",
      "group_name": "Hematologi",
      "definition": "Tes yang mengukur seberapa cepat sel darah merah mengendap dalam tabung khusus. Nilai yang berubah membantu dokter melihat adanya peradangan atau infeksi secara umum, dan biasanya dibaca bersama tes lain.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas bila sedang infeksi, demam, atau mengonsumsi obat tertentu."
        }
      ],
      "sort_order": 1010,
      "active": 1
    },
    {
      "id": 30,
      "name": "Haemoglobin",
      "abbr": "",
      "group_name": "Hematologi",
      "definition": "Mengukur kadar protein dalam sel darah merah; indikator utama kapasitas angkut oksigen dan diagnosis tingkat anemia.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 1020,
      "active": 1
    },
    {
      "id": 31,
      "name": "Lekosit",
      "abbr": "",
      "group_name": "Hematologi",
      "definition": "Menghitung jumlah total sel darah putih; peningkatan (leukositosis) menandakan respon imun terhadap infeksi atau inflamasi.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 1030,
      "active": 1
    },
    {
      "id": 32,
      "name": "Hitung Jenis",
      "abbr": "",
      "group_name": "Hematologi",
      "definition": "Evaluasi proporsi 5 jenis sel darah putih untuk membedakan penyebab infeksi (bakteri, virus, atau alergi).",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 1040,
      "active": 1
    },
    {
      "id": 33,
      "name": "Hematokrit",
      "abbr": "",
      "group_name": "Hematologi",
      "definition": "Mengukur persentase volume sel darah merah terhadap volume darah; krusial untuk memantau derajat dehidrasi atau perdarahan.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 1050,
      "active": 1
    },
    {
      "id": 34,
      "name": "Trombosit",
      "abbr": "",
      "group_name": "Hematologi",
      "definition": "Komponen utama hemostasis; jumlah yang rendah (trombositopenia) berisiko menyebabkan perdarahan spontan.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 1060,
      "active": 1
    },
    {
      "id": 35,
      "name": "Eritrosit",
      "abbr": "",
      "group_name": "Hematologi",
      "definition": "Penghitungan jumlah sel darah merah untuk menilai efisiensi produksi sumsum tulang dan sirkulasi oksigen.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 1070,
      "active": 1
    },
    {
      "id": 36,
      "name": "Retikulosit",
      "abbr": "",
      "group_name": "Hematologi",
      "definition": "Menghitung sel darah merah muda; digunakan untuk membedakan tipe anemia berdasarkan aktivitas produksi di sumsum tulang.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 1080,
      "active": 1
    },
    {
      "id": 37,
      "name": "Eosinofil",
      "abbr": "",
      "group_name": "Hematologi",
      "definition": "Jenis lekosit spesifik yang meningkat pada kondisi reaksi alergi, asma, atau infeksi parasit.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 1090,
      "active": 1
    },
    {
      "id": 38,
      "name": "Hapusan Darah",
      "abbr": "",
      "group_name": "Hematologi",
      "definition": "Evaluasi morfologi sel darah di bawah mikroskop untuk mendeteksi kelainan bentuk sel (seperti pada leukemia atau malaria).",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 1100,
      "active": 1
    },
    {
      "id": 39,
      "name": "Malaria",
      "abbr": "",
      "group_name": "Hematologi",
      "definition": "Prosedur identifikasi parasit Plasmodium dalam sel darah merah melalui sediaan tetes tipis atau tebal.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 1110,
      "active": 1
    },
    {
      "id": 40,
      "name": "Golongan Darah",
      "abbr": "",
      "group_name": "Hematologi",
      "definition": "Identifikasi antigen permukaan sel darah merah (A, B, O) untuk keperluan transfusi atau prosedur medis.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 1120,
      "active": 1
    },
    {
      "id": 41,
      "name": "Rhesus",
      "abbr": "",
      "group_name": "Hematologi",
      "definition": "Penentuan faktor antigen D pada sel darah merah untuk menilai kompatibilitas darah, terutama penting pada kehamilan.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 1130,
      "active": 1
    },
    {
      "id": 42,
      "name": "Bleeding Time",
      "abbr": "",
      "group_name": "Koagulasi",
      "definition": "Uji fungsi vaskular dan trombosit dalam membentuk sumbat perdarahan awal pada luka kecil di permukaan kulit.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 2000,
      "active": 1
    },
    {
      "id": 43,
      "name": "Clotting Time",
      "abbr": "",
      "group_name": "Koagulasi",
      "definition": "Mengukur durasi waktu yang dibutuhkan darah untuk membeku secara intrinsik tanpa penambahan reagen luar.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 2010,
      "active": 1
    },
    {
      "id": 44,
      "name": "PT",
      "abbr": "Prothrombin Time",
      "group_name": "Koagulasi",
      "definition": "Plasma Prothrombin Time; mengevaluasi jalur ekstrinsik pembekuan darah dan pemantauan terapi obat pengencer darah.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 2020,
      "active": 1
    },
    {
      "id": 45,
      "name": "APTT",
      "abbr": "Activated Partial Thromboplastin Time",
      "group_name": "Koagulasi",
      "definition": "Activated Partial Thromboplastin Time; mengevaluasi jalur intrinsik pembekuan dan mendeteksi defisiensi faktor pembekuan.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 2030,
      "active": 1
    },
    {
      "id": 46,
      "name": "D-Dimer Kuantitatif",
      "abbr": "",
      "group_name": "Koagulasi",
      "definition": "Mengukur produk pemecahan fibrin; digunakan untuk menyingkirkan kemungkinan penggumpalan darah (seperti DVT atau emboli paru) dan memantau koagulasi intravaskular.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 2040,
      "active": 1
    },
    {
      "id": 20,
      "name": "CEA",
      "abbr": "Carcinoembryonic Antigen",
      "group_name": "Imunologi",
      "definition": "CEA adalah protein yang kadarnya dapat meningkat pada beberapa jenis kanker, terutama kanker saluran cerna. Tes ini terutama dipakai untuk memantau perjalanan penyakit dan respons terapi, bukan sebagai tes diagnosis yang berdiri sendiri.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas riwayat pengobatan dan kebiasaan merokok."
        }
      ],
      "sort_order": 3000,
      "active": 1
    },
    {
      "id": 21,
      "name": "PSA",
      "abbr": "Prostate-Specific Antigen",
      "group_name": "Imunologi",
      "definition": "PSA adalah protein yang dihasilkan kelenjar prostat. Tes ini membantu skrining dan pemantauan kesehatan prostat, dengan catatan kadar dapat meningkat juga pada pembesaran prostat jinak atau peradangan.",
      "prep": [
        {
          "m": "†",
          "t": "Hindari ejakulasi, bersepeda lama, dan aktivitas yang menekan area prostat sekitar 24–48 jam sebelum tes, sesuai anjuran dokter."
        }
      ],
      "sort_order": 3010,
      "active": 1
    },
    {
      "id": 22,
      "name": "CA-125",
      "abbr": "",
      "group_name": "Imunologi",
      "definition": "CA-125 adalah protein yang kadarnya dapat meningkat pada gangguan indung telur dan beberapa kondisi lain. Tes ini terutama dipakai dokter untuk membantu pemantauan penyakit dan respons terapi secara berkesinambungan.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu dokter bila sedang menstruasi, hamil, atau punya riwayat penyakit kandungan."
        }
      ],
      "sort_order": 3020,
      "active": 1
    },
    {
      "id": 23,
      "name": "HBsAg",
      "abbr": "Hepatitis B Surface Antigen",
      "group_name": "Imunologi",
      "definition": "HBsAg adalah penanda infeksi hepatitis B yang aktif. Tes ini dipakai untuk skrining hepatitis B, misalnya sebelum kehamilan, operasi, atau keperluan administrasi kesehatan.",
      "prep": [
        {
          "t": "Umumnya tidak perlu puasa. Beri tahu petugas riwayat vaksinasi hepatitis B yang pernah diterima."
        }
      ],
      "sort_order": 3030,
      "active": 1
    },
    {
      "id": 24,
      "name": "Anti-HIV",
      "abbr": "",
      "group_name": "Imunologi",
      "definition": "Tes skrining antibodi terhadap HIV di darah. Hasil reaktif pada tes skrining selalu perlu dipastikan dengan tes konfirmasi sebelum diagnosis ditegakkan, dan prosesnya dijaga kerahasiaannya.",
      "prep": [
        {
          "t": "Umumnya tidak perlu puasa. Petugas akan menjelaskan alur pemeriksaan dan konseling bila diperlukan."
        }
      ],
      "sort_order": 3040,
      "active": 1
    },
    {
      "id": 25,
      "name": "IgM Toksoplasma & Rubella",
      "abbr": "Toxo & Rubella IgM",
      "group_name": "Imunologi",
      "definition": "Tes antibodi IgM terhadap parasit Toksoplasma dan virus rubella. IgM menandakan respons imun yang baru terbentuk, sehingga tes ini membantu dokter menilai paparan infeksi yang baru atau sedang berlangsung, penting terutama pada masa pra-nikah dan kehamilan.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu dokter keluhan saat ini dan riwayat paparan hewan atau makanan yang dicurigai."
        }
      ],
      "sort_order": 3050,
      "active": 1
    },
    {
      "id": 27,
      "name": "Panel Alergi 55 Alergen",
      "abbr": "Alergen Spesifik IgE",
      "group_name": "Imunologi",
      "definition": "Tes darah untuk mengukur antibodi IgE terhadap 55 alergen khas Indonesia, yang dapat mencakup makanan dan alergen hirup seperti debu dan tungau. Hasilnya membantu menelusuri penyebab alergi yang belum jelas.",
      "prep": [
        {
          "m": "***",
          "t": "Obat antihistamin atau obat alergi dapat memengaruhi beberapa tes alergi. Tanyakan dulu ke laboratorium sebelum menghentikan obat apa pun."
        }
      ],
      "sort_order": 3060,
      "active": 1
    },
    {
      "id": 54,
      "name": "HBeAg",
      "abbr": "",
      "group_name": "Imunologi",
      "definition": "Menilai tingkat replikasi virus Hepatitis B dan derajat penularan (infektivitas) pasien.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 3070,
      "active": 1
    },
    {
      "id": 55,
      "name": "HBV DNA Kuantitatif",
      "abbr": "",
      "group_name": "Imunologi",
      "definition": "Mengukur jumlah virus Hepatitis B (viral load) dalam darah; digunakan untuk memantau aktivitas replikasi virus dan menilai efektivitas terapi antivirus.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 3080,
      "active": 1
    },
    {
      "id": 56,
      "name": "Anti HAV Total",
      "abbr": "",
      "group_name": "Imunologi",
      "definition": "Mendeteksi antibodi total (IgG & IgM) terhadap virus Hepatitis A; menunjukkan adanya kekebalan atau riwayat infeksi.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 3090,
      "active": 1
    },
    {
      "id": 57,
      "name": "IgM Anti HAV",
      "abbr": "",
      "group_name": "Imunologi",
      "definition": "Penanda spesifik untuk diagnosis infeksi virus Hepatitis A fase akut/baru saja terjadi.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 3100,
      "active": 1
    },
    {
      "id": 75,
      "name": "CRP Kuantitatif",
      "abbr": "C-Reactive Protein",
      "group_name": "Imunologi",
      "definition": "Pengukuran presisi konsentrasi C-Reactive Protein untuk memantau aktivitas peradangan, infeksi bakteri berat, atau respon terapi.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 3110,
      "active": 1
    },
    {
      "id": 76,
      "name": "Ns1 Ag",
      "abbr": "NS1 Antigen Dengue",
      "group_name": "Imunologi",
      "definition": "Deteksi protein virus Dengue; efektif untuk diagnosis demam berdarah di fase awal (hari 1-3).",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 3120,
      "active": 1
    },
    {
      "id": 77,
      "name": "IgM Salmonella Tubex",
      "abbr": "Tubex TF",
      "group_name": "Imunologi",
      "definition": "Uji antibodi IgM terhadap antigen O9 Salmonella typhi; indikator cepat dan spesifik untuk Demam Tifoid akut.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 3130,
      "active": 1
    },
    {
      "id": 78,
      "name": "TPHA",
      "abbr": "Treponema Pallidum Hemagglutination",
      "group_name": "Imunologi",
      "definition": "Uji spesifik Treponema Pallidum untuk mendeteksi antibodi bakteri penyebab Sifilis.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 3140,
      "active": 1
    },
    {
      "id": 79,
      "name": "VDRL",
      "abbr": "Venereal Disease Research Laboratory",
      "group_name": "Imunologi",
      "definition": "Uji skrining non-spesifik untuk penyakit menular seksual Sifilis.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 3150,
      "active": 1
    },
    {
      "id": 80,
      "name": "IgG Toxoplasma",
      "abbr": "",
      "group_name": "Torch",
      "definition": "Menunjukkan adanya kekebalan atau riwayat infeksi masa lalu terhadap Toxoplasma gondii.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 4000,
      "active": 1
    },
    {
      "id": 81,
      "name": "IgG Rubella",
      "abbr": "",
      "group_name": "Torch",
      "definition": "Menilai status imunitas tubuh terhadap virus Rubella.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 4010,
      "active": 1
    },
    {
      "id": 82,
      "name": "IgM CMV",
      "abbr": "",
      "group_name": "Torch",
      "definition": "Mendeteksi infeksi aktif Cytomegalovirus yang dapat membahayakan sistem imun atau janin.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 4020,
      "active": 1
    },
    {
      "id": 83,
      "name": "IgG CMV",
      "abbr": "",
      "group_name": "Torch",
      "definition": "Menunjukkan riwayat paparan atau infeksi masa lampau terhadap Cytomegalovirus.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 4030,
      "active": 1
    },
    {
      "id": 4,
      "name": "SGOT",
      "abbr": "AST",
      "group_name": "Kimia Klinik",
      "definition": "SGOT adalah enzim yang banyak ditemukan di hati, tetapi juga ada di jantung dan otot. Enzim ini dapat naik bila sel-sel tersebut rusak, sehingga tes SGOT membantu dokter menilai kondisi hati dan organ terkait.",
      "prep": [
        {
          "m": "†",
          "t": "Hindari olahraga berat dan alkohol sekitar 24 jam sebelum tes."
        },
        {
          "m": "***",
          "t": "Beri tahu petugas obat, jamu, atau suplemen yang rutin dikonsumsi. Jangan menghentikan obat tanpa arahan dokter."
        }
      ],
      "sort_order": 5000,
      "active": 1
    },
    {
      "id": 5,
      "name": "SGPT",
      "abbr": "ALT",
      "group_name": "Kimia Klinik",
      "definition": "SGPT adalah enzim yang terutama terdapat di hati. Kadar yang meningkat membantu dokter menilai adanya kerusakan atau peradangan sel hati, misalnya akibat infeksi virus, lemak hati, atau obat tertentu.",
      "prep": [
        {
          "m": "†",
          "t": "Hindari olahraga berat dan alkohol sekitar 24 jam sebelum tes."
        },
        {
          "m": "***",
          "t": "Beri tahu petugas obat, jamu, atau suplemen yang rutin dikonsumsi. Jangan menghentikan obat tanpa arahan dokter."
        }
      ],
      "sort_order": 5010,
      "active": 1
    },
    {
      "id": 6,
      "name": "Bilirubin Total",
      "abbr": "",
      "group_name": "Kimia Klinik",
      "definition": "Bilirubin adalah pigmen kuning hasil penguraian sel darah merah tua yang diproses hati dan dibuang lewat empedu. Tes ini membantu dokter menilai fungsi hati dan aliran empedu, dan berkaitan dengan keluhan mata atau kulit menguning.",
      "prep": [
        {
          "m": "*",
          "t": "Puasa mengikuti instruksi laboratorium sebelum pengambilan darah."
        },
        {
          "m": "†",
          "t": "Hindari alkohol sebelum tes dan beri tahu petugas obat yang sedang dikonsumsi."
        }
      ],
      "sort_order": 5020,
      "active": 1
    },
    {
      "id": 7,
      "name": "Bilirubin Direct & Indirect",
      "abbr": "Bilirubin Direk & Indirek",
      "group_name": "Kimia Klinik",
      "definition": "Rincian bilirubin total menjadi dua fraksi: direct yang sudah diproses hati dan indirect yang belum. Perbandingannya membantu dokter menelusuri penyebab kadar bilirubin tinggi, dari sisi hati, empedu, maupun pemecahan sel darah.",
      "prep": [
        {
          "m": "*",
          "t": "Puasa mengikuti instruksi laboratorium sebelum pengambilan darah."
        },
        {
          "m": "†",
          "t": "Hindari alkohol sebelum tes dan beri tahu petugas obat yang sedang dikonsumsi."
        }
      ],
      "sort_order": 5030,
      "active": 1
    },
    {
      "id": 8,
      "name": "Ureum",
      "abbr": "BUN",
      "group_name": "Kimia Klinik",
      "definition": "Ureum adalah sisa protein dari makanan yang disaring ginjal lalu dibuang lewat urine. Kadarnya membantu dokter menilai fungsi ginjal dan keseimbangan cairan tubuh.",
      "prep": [
        {
          "m": "†",
          "t": "Minum seperti biasa dan hindari dehidrasi atau diet sangat tinggi protein tepat sebelum tes."
        },
        {
          "m": "***",
          "t": "Beri tahu petugas obat yang dikonsumsi, terutama obat ginjal atau diuretik."
        }
      ],
      "sort_order": 5040,
      "active": 1
    },
    {
      "id": 9,
      "name": "Kreatinin",
      "abbr": "",
      "group_name": "Kimia Klinik",
      "definition": "Kreatinin adalah zat sisa dari otot yang disaring ginjal. Kadarnya di darah menjadi bahan utama untuk memperkirakan seberapa baik ginjal menyaring darah.",
      "prep": [
        {
          "m": "†",
          "t": "Hindari olahraga sangat berat dan daging matang porsi besar sekitar 24 jam sebelum tes."
        },
        {
          "m": "***",
          "t": "Beri tahu petugas suplemen, terutama kreatin dan obat yang sedang dikonsumsi."
        }
      ],
      "sort_order": 5050,
      "active": 1
    },
    {
      "id": 10,
      "name": "eGFR",
      "abbr": "Estimasi Laju Filtrasi Glomerulus",
      "group_name": "Kimia Klinik",
      "definition": "eGFR adalah perkiraan kecepatan ginjal menyaring darah, dihitung dari kadar kreatinin bersama usia dan jenis kelamin. Hasilnya membantu dokter menggolongkan fungsi ginjal secara keseluruhan.",
      "prep": [
        {
          "t": "Tidak ada sampel terpisah. Ikuti persiapan tes kreatinin karena eGFR dihitung dari hasil tersebut."
        }
      ],
      "sort_order": 5060,
      "active": 1
    },
    {
      "id": 11,
      "name": "Asam Urat",
      "abbr": "Uric Acid",
      "group_name": "Kimia Klinik",
      "definition": "Asam urat adalah zat hasil penguraian purin dari makanan dan sel tubuh yang dibuang ginjal. Kadar yang tinggi dalam jangka panjang berkaitan dengan nyeri sendi gout dan batu ginjal.",
      "prep": [
        {
          "m": "†",
          "t": "Hindari jeroan, makanan laut berlebih, dan alkohol sekitar 24 jam sebelum tes."
        },
        {
          "m": "*",
          "t": "Jalani puasa bila asam urat diperiksa bersama panel lain yang mengharuskan puasa."
        },
        {
          "m": "***",
          "t": "Beri tahu petugas obat rutin, misalnya diuretik atau aspirin dosis rendah."
        }
      ],
      "sort_order": 5070,
      "active": 1
    },
    {
      "id": 12,
      "name": "Gula Darah Puasa",
      "abbr": "GDP",
      "group_name": "Kimia Klinik",
      "definition": "Tes kadar gula darah setelah tidak makan dan minum berkalori selama beberapa jam. Tes ini dipakai untuk skrining dan pemantauan diabetes.",
      "prep": [
        {
          "m": "*",
          "t": "Puasa 8–12 jam. Air putih tawar tetap boleh. Hindari kopi/teh manis dan rokok pada pagi hari tes."
        },
        {
          "m": "***",
          "t": "Pada pagi hari tes, tanyakan dulu ke dokter apakah obat diabetes pagi tetap diminum. Jangan mengatur sendiri."
        }
      ],
      "sort_order": 5080,
      "active": 1
    },
    {
      "id": 13,
      "name": "Gula Darah Sewaktu",
      "abbr": "GDS / Acak",
      "group_name": "Kimia Klinik",
      "definition": "Tes kadar gula darah yang diambil pada waktu kapan pun, tanpa syarat puasa dan tanpa melihat jadwal makan terakhir. Tes ini berguna untuk pemeriksaan cepat, terutama bila ada keluhan gula darah tinggi.",
      "prep": [
        {
          "t": "Tidak perlu puasa. Beri tahu petugas jam makan terakhir dan obat diabetes yang sudah diminum hari itu."
        }
      ],
      "sort_order": 5090,
      "active": 1
    },
    {
      "id": 14,
      "name": "HbA1c",
      "abbr": "Hemoglobin A1c",
      "group_name": "Kimia Klinik",
      "definition": "HbA1c adalah hemoglobin yang telah terikat gula, mencerminkan rata-rata gula darah sekitar 2–3 bulan terakhir. Tes ini membantu dokter menilai pengendalian gula darah jangka panjang, bukan gula sesaat.",
      "prep": [
        {
          "t": "Tidak perlu puasa."
        },
        {
          "m": "***",
          "t": "Beri tahu petugas bila ada riwayat transfusi darah, anemia, atau kehamilan, karena kondisi ini dapat memengaruhi beberapa metode pemeriksaan."
        }
      ],
      "sort_order": 5100,
      "active": 1
    },
    {
      "id": 19,
      "name": "Vitamin D Total",
      "abbr": "25(OH)D",
      "group_name": "Kimia Klinik",
      "definition": "Tes kadar vitamin D bentuk simpanan dalam darah. Vitamin D berperan pada penyerapan kalsium untuk tulang dan gigi, serta mendukung fungsi otot dan daya tahan tubuh.",
      "prep": [
        {
          "t": "Umumnya tidak perlu puasa. Beri tahu petugas dosis suplemen vitamin D atau kalsium yang sedang dikonsumsi."
        }
      ],
      "sort_order": 5110,
      "active": 1
    },
    {
      "id": 47,
      "name": "Glukosa 2 JPP",
      "abbr": "",
      "group_name": "Kimia Klinik",
      "definition": "Evaluasi kemampuan insulin dalam memproses gula setelah beban makan; tes penting untuk mendeteksi intoleransi glukosa.",
      "prep": [
        {
          "m": "**",
          "t": "Sampel diambil atau dikumpulkan oleh petugas sesuai jenis pemeriksaan."
        }
      ],
      "sort_order": 5120,
      "active": 1
    },
    {
      "id": 48,
      "name": "CKMB",
      "abbr": "Creatine Kinase-MB",
      "group_name": "Kimia Klinik",
      "definition": "Enzim spesifik otot jantung; peningkatan kadarnya mengindikasikan adanya kerusakan atau cedera otot jantung (infark miokard).",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 5130,
      "active": 1
    },
    {
      "id": 49,
      "name": "Troponin I",
      "abbr": "",
      "group_name": "Kimia Klinik",
      "definition": "Protein yang dilepaskan ke aliran darah saat terjadi kerusakan otot jantung; penanda paling spesifik dan sensitif untuk serangan jantung akut.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 5140,
      "active": 1
    },
    {
      "id": 50,
      "name": "Bilirubin Direk",
      "abbr": "",
      "group_name": "Kimia Klinik",
      "definition": "Mengukur bilirubin yang telah diproses hati; peningkatan menandakan adanya hambatan saluran empedu atau kerusakan sel hati.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 5150,
      "active": 1
    },
    {
      "id": 51,
      "name": "Alkali Fosfatase",
      "abbr": "",
      "group_name": "Kimia Klinik",
      "definition": "Enzim yang berhubungan dengan sel empedu dan tulang; meningkat pada penyumbatan saluran empedu (kolestasis).",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 5160,
      "active": 1
    },
    {
      "id": 52,
      "name": "Total Protein",
      "abbr": "",
      "group_name": "Kimia Klinik",
      "definition": "Mengukur konsentrasi protein total dalam plasma untuk menilai status nutrisi dan keseimbangan cairan tubuh.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 5170,
      "active": 1
    },
    {
      "id": 53,
      "name": "Albumin",
      "abbr": "",
      "group_name": "Kimia Klinik",
      "definition": "Protein utama penyusun plasma; mencerminkan kemampuan produksi hati dan status gizi jangka panjang.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 5180,
      "active": 1
    },
    {
      "id": 58,
      "name": "Natrium",
      "abbr": "",
      "group_name": "Elektrolit",
      "definition": "Kation ekstraseluler utama; menjaga tekanan osmotik dan keseimbangan cairan.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 6000,
      "active": 1
    },
    {
      "id": 59,
      "name": "Kalium",
      "abbr": "",
      "group_name": "Elektrolit",
      "definition": "Elektrolit vital untuk fungsi saraf, otot, and menjaga detak jantung tetap stabil.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 6010,
      "active": 1
    },
    {
      "id": 60,
      "name": "Klorida",
      "abbr": "",
      "group_name": "Elektrolit",
      "definition": "Membantu menjaga keseimbangan asam-basa dan volume cairan tubuh.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 6020,
      "active": 1
    },
    {
      "id": 61,
      "name": "Magnesium",
      "abbr": "",
      "group_name": "Elektrolit",
      "definition": "Kofaktor enzim vital; penting untuk kesehatan saraf, otot, dan metabolisme kalsium.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 6030,
      "active": 1
    },
    {
      "id": 62,
      "name": "Kalsium",
      "abbr": "",
      "group_name": "Elektrolit",
      "definition": "Penting untuk struktur tulang, pembekuan darah, and fungsi otot jantung.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 6040,
      "active": 1
    },
    {
      "id": 63,
      "name": "Fosfor",
      "abbr": "",
      "group_name": "Elektrolit",
      "definition": "Mineral yang bekerja bersama kalsium untuk pembentukan tulang; juga berperan dalam penyimpanan energi seluler.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 6050,
      "active": 1
    },
    {
      "id": 15,
      "name": "Kolesterol Total",
      "abbr": "",
      "group_name": "Profil Lipid",
      "definition": "Tes jumlah keseluruhan kolesterol dalam darah. Kolesterol dibutuhkan tubuh untuk hormon dan membran sel, tetapi kadar yang tinggi meningkatkan risiko penyakit jantung dan stroke, sehingga hasilnya selalu dibaca bersama HDL, LDL, dan trigliserida.",
      "prep": [
        {
          "m": "*",
          "t": "Puasa 8–12 jam. Air putih tawar tetap boleh."
        },
        {
          "m": "†",
          "t": "Hindari makan sangat berlemak dan alkohol pada malam sebelum tes."
        }
      ],
      "sort_order": 7000,
      "active": 1
    },
    {
      "id": 16,
      "name": "HDL",
      "abbr": "High-Density Lipoprotein",
      "group_name": "Profil Lipid",
      "definition": "HDL adalah jenis kolesterol yang membawa kelebihan kolesterol dari pembuluh darah kembali ke hati untuk dibuang. Kadar HDL yang baik umumnya bersifat melindungi jantung.",
      "prep": [
        {
          "m": "*",
          "t": "Puasa 8–12 jam. Air putih tawar tetap boleh."
        },
        {
          "m": "†",
          "t": "Hindari makan sangat berlemak dan alkohol pada malam sebelum tes."
        }
      ],
      "sort_order": 7010,
      "active": 1
    },
    {
      "id": 17,
      "name": "LDL",
      "abbr": "Low-Density Lipoprotein",
      "group_name": "Profil Lipid",
      "definition": "LDL adalah jenis kolesterol yang membawa kolesterol dari hati ke sel-sel tubuh. Bila kadarnya tinggi, LDL dapat menumpuk di dinding pembuluh darah dan meningkatkan risiko penyakit jantung koroner.",
      "prep": [
        {
          "m": "*",
          "t": "Puasa 8–12 jam. Air putih tawar tetap boleh."
        },
        {
          "m": "†",
          "t": "Hindari makan sangat berlemak dan alkohol pada malam sebelum tes."
        }
      ],
      "sort_order": 7020,
      "active": 1
    },
    {
      "id": 18,
      "name": "Trigliserida",
      "abbr": "",
      "group_name": "Profil Lipid",
      "definition": "Trigliserida adalah bentuk lemak utama dalam darah yang menjadi cadangan energi. Kadar yang tinggi berkaitan dengan metabolisme gula dan risiko penyakit jantung, dan sangat dipengaruhi makanan terakhir.",
      "prep": [
        {
          "m": "*",
          "t": "Puasa 8–12 jam. Air putih tawar tetap boleh."
        },
        {
          "m": "†",
          "t": "Hindari alkohol beberapa hari sebelum tes dan makan sangat berlemak pada malam sebelumnya."
        }
      ],
      "sort_order": 7030,
      "active": 1
    },
    {
      "id": 64,
      "name": "TSHs",
      "abbr": "Thyroid Stimulating Hormone sensitive",
      "group_name": "Hormon",
      "definition": "Thyroid Stimulating Hormone Sensitive; tes paling sensitif untuk menilai gangguan fungsi kelenjar tiroid.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 8000,
      "active": 1
    },
    {
      "id": 65,
      "name": "T3 Total",
      "abbr": "",
      "group_name": "Hormon",
      "definition": "Mengukur kadar total hormon triiodothyronine dalam sirkulasi darah.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 8010,
      "active": 1
    },
    {
      "id": 66,
      "name": "T4 Total",
      "abbr": "",
      "group_name": "Hormon",
      "definition": "Mengukur kadar total hormon tiroksin untuk menilai aktivitas tiroid.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 8020,
      "active": 1
    },
    {
      "id": 67,
      "name": "Free T3",
      "abbr": "",
      "group_name": "Hormon",
      "definition": "Mengukur hormon T3 yang aktif dan tidak terikat protein darah.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 8030,
      "active": 1
    },
    {
      "id": 68,
      "name": "Free T4",
      "abbr": "",
      "group_name": "Hormon",
      "definition": "Mengukur hormon T4 bebas; indikator paling akurat untuk fungsi tiroid.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 8040,
      "active": 1
    },
    {
      "id": 69,
      "name": "Beta hCG",
      "abbr": "Human Chorionic Gonadotropin",
      "group_name": "Hormon",
      "definition": "Kadar hormon kehamilan kuantitatif dalam darah; lebih akurat untuk deteksi dini kehamilan.",
      "prep": [
        {
          "m": "**",
          "t": "Sampel diambil atau dikumpulkan oleh petugas sesuai jenis pemeriksaan."
        }
      ],
      "sort_order": 8050,
      "active": 1
    },
    {
      "id": 70,
      "name": "FSH",
      "abbr": "",
      "group_name": "Hormon",
      "definition": "Follicle Stimulating Hormone; mengatur siklus reproduksi dan produksi sel telur/sperma.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 8060,
      "active": 1
    },
    {
      "id": 71,
      "name": "LH",
      "abbr": "",
      "group_name": "Hormon",
      "definition": "Luteinizing Hormone; berperan penting dalam proses ovulasi dan produksi testosteron.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 8070,
      "active": 1
    },
    {
      "id": 72,
      "name": "Prolactin",
      "abbr": "",
      "group_name": "Hormon",
      "definition": "Hormon pengatur laktasi; gangguan kadarnya dapat mempengaruhi kesuburan.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 8080,
      "active": 1
    },
    {
      "id": 73,
      "name": "Testosteron",
      "abbr": "",
      "group_name": "Hormon",
      "definition": "Hormon seks pria; penting untuk evaluasi libido dan karakteristik seksual.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 8090,
      "active": 1
    },
    {
      "id": 74,
      "name": "Free Testosteron",
      "abbr": "",
      "group_name": "Hormon",
      "definition": "Mengukur bagian aktif dari hormon testosteron dalam tubuh.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 8100,
      "active": 1
    },
    {
      "id": 2,
      "name": "Urine Lengkap",
      "abbr": "Urinalisis",
      "group_name": "Urine",
      "definition": "Pemeriksaan sampel urine secara fisik, kimia, dan mikroskopik. Tes ini membantu dokter menilai fungsi ginjal dan saluran kemih, serta melihat petunjuk gula, protein, darah, atau infeksi pada urine.",
      "prep": [
        {
          "m": "**",
          "t": "Sampel urine pagi hari, ambil bagian tengah alur (midstream) setelah membersihkan area kemaluan."
        },
        {
          "m": "†",
          "t": "Jangan minum berlebihan sesaat sebelum tes. Bila sedang menstruasi, tanyakan dulu ke petugas apakah perlu menunda."
        }
      ],
      "sort_order": 9000,
      "active": 1
    },
    {
      "id": 94,
      "name": "Albumin Urine",
      "abbr": "",
      "group_name": "Urine",
      "definition": "Mendeteksi kebocoran protein melalui ginjal; indikator awal adanya gangguan filtrasi pada glomerulus ginjal.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 9010,
      "active": 1
    },
    {
      "id": 95,
      "name": "Reduksi",
      "abbr": "",
      "group_name": "Urine",
      "definition": "Uji kualitatif untuk mendeteksi adanya glukosa dalam urine yang biasanya menandakan ambang batas gula darah terlampaui.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 9020,
      "active": 1
    },
    {
      "id": 96,
      "name": "Bilirubin",
      "abbr": "",
      "group_name": "Urine",
      "definition": "Mendeteksi produk pemecahan hem dalam urine; menandakan adanya gangguan fungsi hati atau obstruksi empedu.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 9030,
      "active": 1
    },
    {
      "id": 97,
      "name": "Urobilin",
      "abbr": "",
      "group_name": "Urine",
      "definition": "Parameter untuk menilai keseimbangan metabolisme empedu; peningkatan terjadi pada gangguan hati atau pemecahan darah berlebih.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 9040,
      "active": 1
    },
    {
      "id": 98,
      "name": "Sedimen Urine",
      "abbr": "",
      "group_name": "Urine",
      "definition": "Analisis mikroskopis untuk menemukan kristal, silinder, sel epitel, atau bakteri yang merupakan penanda penyakit ginjal.",
      "prep": [
        {
          "m": "**",
          "t": "Sampel diambil atau dikumpulkan oleh petugas sesuai jenis pemeriksaan."
        }
      ],
      "sort_order": 9050,
      "active": 1
    },
    {
      "id": 99,
      "name": "Tes Kehamilan",
      "abbr": "",
      "group_name": "Urine",
      "definition": "Deteksi hormon hCG (human Chorionic Gonadotropin) dalam urine yang diproduksi setelah proses pembuahan.",
      "prep": [
        {
          "m": "**",
          "t": "Sampel diambil atau dikumpulkan oleh petugas sesuai jenis pemeriksaan."
        }
      ],
      "sort_order": 9060,
      "active": 1
    },
    {
      "id": 100,
      "name": "Faeces Lengkap",
      "abbr": "",
      "group_name": "Faeces",
      "definition": "Analisis feses untuk mendeteksi gangguan pencernaan, keberadaan parasit (cacing/protozoa), sisa makanan yang tidak tercerna, atau indikasi perdarahan tersembunyi pada saluran cerna.",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 10000,
      "active": 1
    },
    {
      "id": 101,
      "name": "Fecal Calprotectin",
      "abbr": "Calprotectin Feses",
      "group_name": "Faeces",
      "definition": "Penanda protein yang dilepaskan oleh sel darah putih di usus; digunakan untuk mendeteksi peradangan usus (IBD) dan membedakannya dari sindrom iritasi usus fungsional (IBS).",
      "prep": [
        {
          "t": "Umumnya tidak ada persiapan khusus. Beri tahu petugas obat rutin yang dikonsumsi."
        }
      ],
      "sort_order": 10010,
      "active": 1
    },
    {
      "id": 26,
      "name": "Influenza A/B",
      "abbr": "Rapid Antigen Influenza",
      "group_name": "Mikrobiologi",
      "definition": "Tes cepat antigen influenza A dan B dari sampel usap saluran napas. Hasilnya membantu dokter membedakan flu influenza dari batuk pilek biasa dan memutuskan terapi lebih awal.",
      "prep": [
        {
          "m": "**",
          "t": "Sampel diambil dengan usap hidung/tenggorok oleh petugas. Datanglah saat gejala masih awal bila memungkinkan, sesuai anjuran dokter."
        }
      ],
      "sort_order": 11000,
      "active": 1
    },
    {
      "id": 84,
      "name": "Kultur Darah",
      "abbr": "",
      "group_name": "Mikrobiologi",
      "definition": "Prosedur inkubasi darah untuk mengidentifikasi keberadaan bakteri atau jamur dalam aliran darah (sepsis).",
      "prep": [
        {
          "m": "**",
          "t": "Sampel diambil atau dikumpulkan oleh petugas sesuai jenis pemeriksaan."
        }
      ],
      "sort_order": 11010,
      "active": 1
    },
    {
      "id": 85,
      "name": "Kultur Urine",
      "abbr": "",
      "group_name": "Mikrobiologi",
      "definition": "Pembiakan sampel urine untuk menentukan jenis bakteri penyebab ISK dan uji sensitivitas antibiotik.",
      "prep": [
        {
          "m": "**",
          "t": "Sampel diambil atau dikumpulkan oleh petugas sesuai jenis pemeriksaan."
        }
      ],
      "sort_order": 11020,
      "active": 1
    },
    {
      "id": 86,
      "name": "Kultur Pus",
      "abbr": "",
      "group_name": "Mikrobiologi",
      "definition": "Identifikasi mikroorganisme penyebab infeksi pada luka melalui pembiakan sampel nanah.",
      "prep": [
        {
          "m": "**",
          "t": "Sampel diambil atau dikumpulkan oleh petugas sesuai jenis pemeriksaan."
        }
      ],
      "sort_order": 11030,
      "active": 1
    },
    {
      "id": 87,
      "name": "Kultur Sputum",
      "abbr": "",
      "group_name": "Mikrobiologi",
      "definition": "Pembiakan sampel dahak untuk mendeteksi bakteri penyebab infeksi saluran pernapasan seperti pneumonia.",
      "prep": [
        {
          "m": "**",
          "t": "Sampel diambil atau dikumpulkan oleh petugas sesuai jenis pemeriksaan."
        }
      ],
      "sort_order": 11040,
      "active": 1
    },
    {
      "id": 88,
      "name": "Kultur Faeces",
      "abbr": "",
      "group_name": "Mikrobiologi",
      "definition": "Identifikasi bakteri patogen (seperti Salmonella atau Shigella) dalam feses untuk mendiagnosis penyebab diare berat atau keracunan makanan.",
      "prep": [
        {
          "m": "**",
          "t": "Sampel diambil atau dikumpulkan oleh petugas sesuai jenis pemeriksaan."
        }
      ],
      "sort_order": 11050,
      "active": 1
    },
    {
      "id": 89,
      "name": "TMC Dahak",
      "abbr": "Tes Molekuler Cepat TBC",
      "group_name": "Mikrobiologi",
      "definition": "Tes Molekuler Cepat; metode berbasis DNA untuk mendeteksi kuman TBC (Mycobacterium tuberculosis) dan resistensi terhadap antibiotik Rifampisin secara cepat.",
      "prep": [
        {
          "m": "**",
          "t": "Sampel diambil atau dikumpulkan oleh petugas sesuai jenis pemeriksaan."
        }
      ],
      "sort_order": 11060,
      "active": 1
    },
    {
      "id": 90,
      "name": "Pewarnaan BTA",
      "abbr": "",
      "group_name": "Mikrobiologi",
      "definition": "Pewarnaan spesifik untuk mendeteksi bakteri Mycobacterium tuberculosis pada sampel dahak.",
      "prep": [
        {
          "m": "**",
          "t": "Sampel diambil atau dikumpulkan oleh petugas sesuai jenis pemeriksaan."
        }
      ],
      "sort_order": 11070,
      "active": 1
    },
    {
      "id": 91,
      "name": "Pewarnaan Gram",
      "abbr": "",
      "group_name": "Mikrobiologi",
      "definition": "Klasifikasi bakteri menjadi Gram Positif atau Negatif sebagai panduan awal terapi antibiotik.",
      "prep": [
        {
          "m": "**",
          "t": "Sampel diambil atau dikumpulkan oleh petugas sesuai jenis pemeriksaan."
        }
      ],
      "sort_order": 11080,
      "active": 1
    },
    {
      "id": 28,
      "name": "Analisa Sperma",
      "abbr": "Analisis Semen",
      "group_name": "Fertilitas",
      "definition": "Pemeriksaan sampel air mani untuk menilai jumlah, gerak, dan bentuk sel sperma. Tes ini menjadi langkah awal evaluasi kesuburan pria dan biasanya diulang bila hasil pertama belum dapat disimpulkan.",
      "prep": [
        {
          "m": "**",
          "t": "Tidak ejakulasi selama 2–5 hari sebelum tes. Kumpulkan seluruh sampel ke wadah steril dari lab dan antar ke laboratorium segera, umumnya kurang dari 1 jam, sesuai petunjuk petugas."
        },
        {
          "m": "†",
          "t": "Hindari pelumas apa pun saat pengambilan sampel dan beri tahu petugas bila sampel tidak terkumpul lengkap."
        }
      ],
      "sort_order": 12000,
      "active": 1
    },
    {
      "id": 92,
      "name": "Analisa Cairan Pleura",
      "abbr": "",
      "group_name": "Patologi",
      "definition": "Evaluasi makroskopis, kimia, dan mikroskopis cairan paru untuk membedakan penyebab efusi (infeksi/keganasan).",
      "prep": [
        {
          "m": "**",
          "t": "Sampel diambil atau dikumpulkan oleh petugas sesuai jenis pemeriksaan."
        }
      ],
      "sort_order": 13000,
      "active": 1
    },
    {
      "id": 93,
      "name": "FNAB",
      "abbr": "",
      "group_name": "Patologi",
      "definition": "Fine Needle Aspiration Biopsy; pengambilan sampel sel tumor menggunakan jarum halus untuk analisis sitologi.",
      "prep": [
        {
          "m": "**",
          "t": "Sampel diambil atau dikumpulkan oleh petugas sesuai jenis pemeriksaan."
        }
      ],
      "sort_order": 13010,
      "active": 1
    },
    {
      "id": 29,
      "name": "Laboratorium Lengkap",
      "abbr": "Panel Lab Sesuai Paket",
      "group_name": "Umum",
      "definition": "Istilah ini berarti rangkaian tes laboratorium sesuai isi paket yang dipilih, yang rinciannya berbeda-beda. Rincian tes pada paketmu dapat dilihat pada kartu paket di katalog halaman ini.",
      "prep": [
        {
          "m": "*",
          "t": "Bila di dalam paket ada tes yang mewajibkan puasa, jalani puasa mengikuti tes tersebut."
        },
        {
          "m": "***",
          "t": "Tanyakan petugas obat rutin yang perlu diinformasikan sebelum pengambilan darah."
        }
      ],
      "sort_order": 14000,
      "active": 1
    },
    {
      "id": 102,
      "name": "Narkoba",
      "abbr": "",
      "group_name": "Umum",
      "definition": "Skrining zat adiktif dalam urine untuk keperluan medis atau hukum.",
      "prep": [
        {
          "m": "**",
          "t": "Sampel diambil atau dikumpulkan oleh petugas sesuai jenis pemeriksaan."
        }
      ],
      "sort_order": 14010,
      "active": 1
    }
  ],
  "theme": {
    "green": "#00875A",
    "greenHover": "#006E49",
    "greenTint": "#E6F5EF",
    "blue": "#00A99D",
    "blueTint": "#E6F8F5",
    "orange": "#A8CF38",
    "ink": "#142B46",
    "muted": "#556A66",
    "surface": "#F5F9F8",
    "border": "#E1ECE9"
  },
  "promos": [
    {
      "name": "Paket Sahabat Diabetes",
      "price": "Rp 419.000",
      "old": "",
      "badge": "Sahabat Sehat",
      "items": [
        "Darah Lengkap",
        "HbA1c",
        "Gula Darah (Sewaktu-waktu)",
        "Konsultasi Dokter"
      ],
      "img": "assets/promos/sahabat.jpg"
    },
    {
      "name": "Paket Sahabat Ginjal",
      "price": "Rp 209.000",
      "old": "",
      "badge": "Sahabat Sehat",
      "items": [
        "Ureum",
        "Kreatinin",
        "Asam Urat",
        "Konsultasi Dokter"
      ],
      "img": "assets/promos/sahabat.jpg"
    },
    {
      "name": "Paket Sahabat Jantung (Basic)",
      "price": "Rp 314.000",
      "old": "",
      "badge": "Sahabat Sehat",
      "items": [
        "Kolesterol Total",
        "HDL & LDL",
        "Trigliserida",
        "Konsultasi Dokter"
      ],
      "img": "assets/promos/sahabat.jpg"
    },
    {
      "name": "Paket Sahabat Hati",
      "price": "Rp 284.000",
      "old": "",
      "badge": "Sahabat Sehat",
      "items": [
        "SGOT & SGPT",
        "Bilirubin Total",
        "Bilirubin Direct & Indirect",
        "Konsultasi Dokter"
      ],
      "img": "assets/promos/sahabat.jpg"
    },
    {
      "name": "Mini MCU (Stik)",
      "price": "Rp 85.000",
      "old": "Rp 185.000",
      "badge": "Hemat 54%",
      "items": [
        "Gula Darah Acak",
        "Kolesterol",
        "Asam Urat"
      ],
      "img": "assets/promos/mini-mcu.jpg"
    },
    {
      "name": "Skrining Vitamin D",
      "price": "Rp 225.000",
      "old": "Rp 500.000",
      "badge": "Hemat 55%",
      "items": [
        "Pemeriksaan Kadar Vitamin D Total",
        "Deteksi Defisiensi & Imunitas Tubuh"
      ],
      "img": "assets/promos/vitamin-d.jpg"
    },
    {
      "name": "Pemeriksaan Antigen Influenza (A & B)",
      "price": "Rp 200.000",
      "old": "Rp 300.000",
      "badge": "Hasil 15–30 Menit",
      "items": [
        "Deteksi Virus Influenza Tipe A & B",
        "Hasil Cepat 15–30 Menit"
      ],
      "img": "assets/promos/antigen-influenza.jpg"
    },
    {
      "name": "Tes Alergi IgE Atopy (55 Panel Lokal)",
      "price": "Rp 2.193.000",
      "old": "Rp 3.000.000",
      "badge": "Free Konsul Spesialis",
      "items": [
        "55 Panel Alergen Khas Indonesia",
        "Deteksi Makanan, Debu, Tungau & Serangga",
        "Free Konsultasi Dokter Spesialis"
      ],
      "img": "assets/promos/alergi-ige.jpg"
    },
    {
      "name": "Skrining HIV",
      "price": "Rp 250.000",
      "old": "Rp 650.000",
      "badge": "Hemat 62% • Privasi",
      "items": [
        "Tes Anti-HIV",
        "Pembacaan Hasil oleh Dokter Umum",
        "Bonus Free Merchandise"
      ],
      "img": "assets/promos/hiv.jpg"
    },
    {
      "name": "Sunday Promo — Cek Lab Let's Go (Diskon 10%)",
      "price": "Diskon 10% Semua Tes Lab",
      "old": "",
      "badge": "Khusus Hari Minggu",
      "items": [
        "Diskon 10% seluruh item pemeriksaan laboratorium hari Minggu",
        "Layanan Laboratorium Buka 24 Jam",
        "Tidak dapat digabung dengan promo paket lainnya"
      ],
      "img": "assets/promos/sunday-promo.jpg"
    }
  ]
};
