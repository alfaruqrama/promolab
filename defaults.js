window.LAB_DEFAULTS = {
  "groups": [
    {
      "id": "Hematologi",
      "desc": "Sel-sel darah dan penanda peradangan umum"
    },
    {
      "id": "Imunologi",
      "desc": "Antibodi, penanda infeksi, alergi, dan penanda tumor"
    },
    {
      "id": "Kimia Klinik",
      "desc": "Fungsi hati, ginjal, gula darah, dan vitamin"
    },
    {
      "id": "Profil Lipid",
      "desc": "Kadar lemak darah dan risiko jantung"
    },
    {
      "id": "Urine",
      "desc": "Pemeriksaan urine"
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
      "id": "Hormon",
      "desc": "Kadar hormon"
    },
    {
      "id": "Faeces",
      "desc": "Pemeriksaan tinja"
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
      "sort_order": 101,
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
      "sort_order": 502,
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
      "sort_order": 103,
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
      "sort_order": 304,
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
      "sort_order": 305,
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
      "sort_order": 306,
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
      "sort_order": 307,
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
      "sort_order": 308,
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
      "sort_order": 309,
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
      "sort_order": 310,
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
      "sort_order": 311,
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
      "sort_order": 312,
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
      "sort_order": 313,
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
      "sort_order": 314,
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
      "sort_order": 415,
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
      "sort_order": 416,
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
      "sort_order": 417,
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
      "sort_order": 418,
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
      "sort_order": 319,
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
      "sort_order": 220,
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
      "sort_order": 221,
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
      "sort_order": 222,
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
      "sort_order": 223,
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
      "sort_order": 224,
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
      "sort_order": 225,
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
      "sort_order": 626,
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
      "sort_order": 227,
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
      "sort_order": 728,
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
      "sort_order": 1029,
      "active": 1
    }
  ],
  "theme": {
    "green": "#00875A",
    "greenHover": "#006E49",
    "greenTint": "#E6F5EF",
    "blue": "#0052CC",
    "blueTint": "#EAF2FF",
    "orange": "#F59E0B",
    "ink": "#0F172A",
    "muted": "#475569",
    "surface": "#F8FAFC",
    "border": "#E2E8F0"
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
    },
    {
      "name": "Skrining Vitamin D",
      "price": "Rp 225.000",
      "old": "Rp 500.000",
      "badge": "Hemat 55%",
      "items": [
        "Pemeriksaan Kadar Vitamin D Total",
        "Deteksi Defisiensi & Imunitas Tubuh"
      ]
    },
    {
      "name": "Pemeriksaan Antigen Influenza (A & B)",
      "price": "Rp 200.000",
      "old": "Rp 300.000",
      "badge": "Hasil 15–30 Menit",
      "items": [
        "Deteksi Virus Influenza Tipe A & B",
        "Hasil Cepat 15–30 Menit"
      ]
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
      ]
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
      ]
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
      ]
    }
  ]
};
