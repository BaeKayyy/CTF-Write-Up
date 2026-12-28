# Audit Integritas: `ccug - Nadhiifa` dan `CCUG - AMSAL`

**INTERNAL PANITIA. Berisi alamat IP dan flag, jangan disebar ke peserta.**

| | |
|---|---|
| Event | HACKFEST 0X10, ronde Quals |
| Periode yang diaudit | 27 Des 2026 09:00:00 sampai 28 Des 2026 09:00:00 WIB (satu ronde penuh) |
| Diperiksa pada | 28 Des 2026, sekitar 12:00 WIB |
| Kasus | [`d9c8bfe2-1c46-43eb-96f7-18f21781a8bf`](https://app.nusahack.id/organizer/events/hackfest-0x10/integrity/d9c8bfe2-1c46-43eb-96f7-18f21781a8bf), status `open`, belum ada keputusan |
| Cara | Read-only. Tidak ada data production yang diubah |

| Party | Akun | Solve Quals | Poin | Posisi |
|---|---|---:|---:|---:|
| `ccug - Nadhiifa` | `nadhiifahsyahna` | 14 | 6.762 | 4 |
| `CCUG - AMSAL` | `amsal` | 11 | 5.930 | 5 |

Semua jam di dokumen ini WIB, kecuali yang ditulis UTC. Poin dan posisi dihitung langsung dari data solve.

---

## 1. Kesimpulan

| # | Temuan | Party | Kekuatan bukti |
|---|---|---|---|
| T1 | Mengirim flag dinamis milik instance AMSAL di **Holder Worldcoin**, dua kali | Nadhiifa | **Terbukti** |
| T2 | Solve **Naruto Sign** tanpa pernah mengunduh file soal, dan baru menyentuh instance 38 detik sebelum submit | AMSAL | **Indikasi kuat**, perlu klarifikasi |
| T3 | Solve **Dooms Day** hanya berjarak 19 detik | Keduanya | **Indikasi lemah** |

**Yang terbukti:** Nadhiifa memegang flag yang hanya pernah dibuat untuk instance AMSAL.

**Yang belum terbukti:**

- Siapa yang memberikan flag itu, dan lewat jalur apa.
- Bahwa AMSAL sengaja membagikannya.
- Bahwa ada solve bernilai poin yang didapat dari menyalin flag. Percobaan di T1 ditolak dan bernilai 0 poin.

Selain tiga temuan di atas, tidak ada solve lain dari kedua party yang datanya menunjukkan penyalinan. Untuk soal dengan flag statis, data platform memang tidak bisa membuktikan ataupun membantahnya, karena flag semua party sama.

---

## 2. T1: Flag milik AMSAL dikirim oleh Nadhiifa (terbukti)

Soal: **Holder Worldcoin** (crypto, flag dinamis). Flag yang dikirim:

```
HF10{n0nc3_pendek_bukan_hemat_tap1_bocor_lewat_lattice_022b200b}
```

### Kronologi, 27 Desember

| Jam | Party | Kejadian | Request ID |
|---|---|---|---|
| 11:23:43 | AMSAL | Mengunduh `holder-worldcoin.zip` | `8e754b8fdfef75a0ebfc255573d73f0c` |
| 11:30:12 | AMSAL | Menyalakan instance (run 576) | `cbbc541359108d9f56c70fcfaf7a8479` |
| 11:37:53 | AMSAL | Koneksi pertama ke instance, total 3 koneksi | |
| 11:49:28 | AMSAL | Mengirim flag di atas, **benar** (submission 766) | `0ec0d87f856d3659409cab2dbba108d0` |
| 22:45:14 | Nadhiifa | Mengunduh `holder-worldcoin.zip` | `877de96e35c2dcc27e15373db4ef5b1a` |
| 22:45:35 | Nadhiifa | Menyalakan instance sendiri (run 711) | `7e644a0504fb989c1405490af6fcad24` |
| 22:47:44 | Nadhiifa | Satu-satunya koneksi ke instance miliknya | |
| **23:11:20** | **Nadhiifa** | **Mengirim flag AMSAL, ditolak** (submission 960) | `8f6191d5cd25583609b4f4613ba74d49` |
| **23:12:28** | **Nadhiifa** | **Mengirim flag yang sama lagi, ditolak** (submission 961) | `93d63f52129eb03bddc617647a2533b0` |
| 23:45:40 | Nadhiifa | Instance habis waktu, soal tidak pernah selesai | |

### Kenapa ini bukan kebetulan

- Flag dinamis punya akhiran berbeda untuk setiap instance (di sini `022b200b`). Dari 12 run soal ini yang flag-nya tercatat, ada 12 flag yang berbeda.
- Sistem mencocokkan flag itu dengan run 576, yaitu instance AMSAL.
- Instance milik Nadhiifa punya flag lain, dan flag itu tidak pernah dia kirim.
- Seluruh 64 karakternya sama persis.

### Jalur yang sudah diperiksa

| Kemungkinan | Hasil |
|---|---|
| Nadhiifa masuk ke instance AMSAL | Tidak terlihat. Instance AMSAL hanya menerima koneksi dari IP AMSAL, dan sudah mati sejak 11:49 |
| Kedua akun memakai koneksi internet yang sama | Tidak. IP keduanya berbeda di seluruh ronde |
| Bocor dari panitia | **Belum bisa disingkirkan.** Halaman Submissions organizer menampilkan flag yang dikirim, dan halaman itu dibuka akun `ccug` dan `chjwoo` di antara 11:49 dan 23:12. Tidak ada tanda flag diteruskan dari sana |
| Dibagikan lewat chat atau orang ketiga | **Tidak bisa dicek** dari data platform |

Catatan: skor kasus 0,99 berasal dari **satu flag yang dikirim dua kali**, bukan dua kejadian terpisah.

---

## 3. T2: AMSAL di Naruto Sign (indikasi kuat)

Soal: **Naruto Sign** (web, flag dinamis). Ada file soal `naruto-sign.zip`. AMSAL mendapat **371 poin** dari sini.

### Kronologi, 27 Desember

| Jam | Kejadian | Request ID |
|---|---|---|
| 18:07:37 | Pertama kali membuka soal | |
| 18:07:42 | Menyalakan instance, 5 detik kemudian | `316ab78a633de9d49046495982b6d284` |
| 18:07:48 sampai 18:20:37 | Tidak ada aktivitas di platform, tidak ada koneksi ke instance | |
| **18:22:19** | **Koneksi pertama ke instance** | |
| 18:22:45 | Koneksi kedua dan terakhir | |
| **18:22:57** | **Mengirim flag, benar** (submission 913) | `adff0acc8da92c23942b4b533bfeffca` |

### Dibandingkan semua solver

| Party | Solve | Unduh file | Koneksi sebelum solve | Koneksi pertama sampai solve |
|---|---|---|---:|---:|
| ccug - Nadhiifa | 27 Des 13:53 | Ya | 5 | 34,0 menit |
| ccug - Cyrin | 27 Des 15:30 | Ya | 38 | 23,1 menit |
| pengenJoinCoreTeam | 27 Des 15:32 | Ya | 32 | 62,4 menit |
| siapa_tau_lolos | 27 Des 17:20 | Ya | 21 | 7,5 menit |
| mau bawa han soo hee(my istri) ke final | 27 Des 17:38 | Ya | 19 | 30,4 menit |
| **CCUG - AMSAL** | **27 Des 18:22** | **Tidak** | **2** | **0,6 menit** |
| mascarpone | 28 Des 04:59 | Ya | 70 | 946,4 menit |

AMSAL satu-satunya dari 7 solver yang tidak mengunduh file. Dia juga yang paling sedikit dan paling singkat berinteraksi dengan web-nya. Pola ini cocok dengan **solusi yang sudah siap sebelum web-nya dibuka**.

Pada 22:41:53 dia menyalakan lagi soal yang sama dan membuat 34 koneksi, jauh lebih banyak daripada waktu solve. Ini bisa saja untuk menyiapkan write-up.

### Batas buktinya

- Flag-nya berasal dari instance AMSAL sendiri. Jadi yang dipertanyakan **cara mendapat solusinya**, bukan flag-nya disalin.
- File soal bisa saja didapat dari orang lain. Itu tetap perlu dijelaskan, tapi berbeda dengan menerima solusi.
- Satu koneksi bisa membawa banyak request, jadi angka 2 bukan berarti hanya 2 request.
- Lima party sudah solve sebelum AMSAL. Data ini **tidak menunjuk siapa sumbernya**.

---

## 4. T3: Dooms Day berjarak 19 detik (indikasi lemah)

Soal: **Dooms Day** (forensics, flag statis).

| | AMSAL | Nadhiifa |
|---|---|---|
| Unduh file | 09:00:55 | 09:08:50 |
| Solve | 09:17:08 (pertama) | 09:17:27 (kedua) |
| Request ID submit | `133281cd510df3a002bce5bd63f56426` | `cb21ad537f5e571830d5930ff53c12fa` |

Solver ketiga baru muncul 11:52, lebih dari dua setengah jam kemudian. Jarak 19 detik ini juga yang **paling rapat** di antara semua pasangan solve Quals.

Ini tetap tidak cukup sebagai bukti:

- Jarak rapat juga terjadi pada party lain, misalnya 36 detik dan 41 detik di wordline divergence, dan 42 detik di FOKUS CRYPTO!.
- Kedua party sama-sama mulai di awal ronde, dan soalnya easy.

---

## 5. Semua soal yang di-solve keduanya

| Soal | Flag | Nadhiifa | AMSAL | Yang duluan | Catatan |
|---|---|---|---|---|---|
| Dooms Day | statis | 27 Des 09:17:27 | 27 Des 09:17:08 | AMSAL | T3 |
| FOKUS CRYPTO! | statis | 27 Des 09:42:58 | 27 Des 10:59:21 | Nadhiifa | Tidak ada yang janggal |
| Baby Mobile Rev | statis | 27 Des 13:05:00 | 27 Des 15:03:48 | Nadhiifa | Sangat cepat, lihat di bawah |
| Naruto Sign | dinamis | 27 Des 13:53:20 | 27 Des 18:22:57 | Nadhiifa | T2 |
| The Greatest of All Time | statis | 28 Des 08:38:31 | 27 Des 13:52:39 | AMSAL | Tidak ada yang janggal |
| merry christmast please dont call | statis | 27 Des 22:13:32 | 27 Des 14:25:55 | AMSAL | Sangat cepat, lihat di bawah |
| Uzumaki Hackfest | dinamis | 28 Des 07:24:12 | 27 Des 19:16:19 | AMSAL | Nadhiifa 39 koneksi, 46 menit di instance sendiri. Wajar |

Semua flag dinamis yang **benar** dari kedua party berbeda satu sama lain dan tidak pernah dikirim party lain, kecuali flag AMSAL di T1.

### Solve yang sangat cepat

Dihitung dari unduhan pertama sampai solve:

| Soal | Nadhiifa | AMSAL | Solver lain yang tercepat |
|---|---:|---:|---:|
| Baby Mobile Rev | 3,0 menit | 3,5 menit | 21,2 menit |
| merry christmast please dont call | 5,0 menit | 4,3 menit | 217,3 menit |

Keduanya jauh lebih cepat dari yang lain di dua soal ini, tapi **ini bukan bukti berbagi flag**. Solver lain mungkin mengunduh dulu lalu mengerjakannya belakangan. Solve di bawah 6 menit juga dimiliki 6 party lain di soal-soal lain.

Dua soal ini bagus ditanyakan saat klarifikasi, sekaligus untuk mengecek aturan AI di rules Hackfest. Dari data platform, **pemakaian AI tidak bisa dibuktikan**.

---

## 6. Yang terlihat janggal tapi ternyata wajar

| Dugaan | Hasil pengecekan |
|---|---|
| AMSAL menyalakan ulang Uzumaki dan Naruto Sign jam 22:41 sampai 23:04, tepat sebelum T1 | 7 party lain juga menyalakan ulang soal yang sudah di-solve, dan rules mewajibkan write-up. Yang dinyalakan juga bukan Holder Worldcoin |
| AMSAL salah 4 kali di The Lead Buy ENA dengan flag yang sama | Instance-nya dia matikan 14:39:24, baru mengirim 14:40:33. Flag itu tidak terdeteksi milik party lain. Kemungkinan besar flag miliknya sendiri yang sudah tidak berlaku |
| Nadhiifa solve The Lead Buy ENA dengan 1 koneksi | Solver satu-satunya yang lain, `siapa_tau_lolos`, juga hanya 1 koneksi. Flag-nya dari instance sendiri |
| Nadhiifa mengirim `HF10{test_flag_for_local_verification_only}` di Uzumaki | Dari isinya terlihat seperti flag contoh untuk tes lokal. Dikirim lima menit setelah dia mengunduh file soalnya, dan bukan flag party lain |
| Nadhiifa punya banyak jawaban salah yang sama dengan party lain (kasus lain, skor sampai 0,99) | Hampir semuanya tebakan nama di Lost Santa 2 (warm-up), sisanya jebakan yang juga dimakan party lain. Tidak ada satu pun yang sama dengan AMSAL |
| IP Nadhiifa berubah | Dari `158.140.191.91` ke `158.140.191.66` antara 13:53 dan 17:42. Keduanya di rentang jaringan yang sama |

---

## 7. Aktivitas sepanjang Quals

| | Nadhiifa | AMSAL |
|---|---|---|
| Request tercatat dari akun | 1.888 | 2.922 |
| Aktivitas pertama | 27 Des 09:08 | 27 Des 09:00 |
| Aktivitas terakhir | 28 Des 08:38 | 28 Des 07:54 |
| Jeda terpanjang | 27 Des 23:16 sampai 28 Des 06:34 | 28 Des 02:06 sampai 04:59 |
| IP | `158.140.191.91`, `158.140.191.66` | `103.154.109.172` |
| Submission salah di Quals | 4 (2 di antaranya T1) | 9 |
| Membuka halaman party lawan | Tidak pernah | 5 kali |

Pada jam T1, kedua akun sama-sama sedang aktif di platform. AMSAL membuka halaman party Nadhiifa jam **23:10:42**, 38 detik sebelum Nadhiifa mengirim flag milik AMSAL.

Ini **konteks, bukan bukti**. Setelah itu AMSAL juga membuka halaman dua party lain (23:11:08 dan 23:11:16), dan sepanjang ronde dia memang sering melihat halaman party lain dari scoreboard.

---

## 8. Aturan yang relevan

Rules Hackfest di platform **tidak menyebut berbagi flag**. Acuannya [Terms of Service Nusahack](../../docs/legal/TERMS_OF_SERVICE.md) bagian 8.1:

- **(a)** dilarang membagikan atau meminta flag dan solusi selama event berjalan.
- **(b)** dilarang mendapat flag atau solusi dari user atau party lain.
- **(c)** dilarang mengirim flag yang dibuat untuk party lain.
- **(d)** dilarang bekerja sama dengan party lain.

T1 memenuhi **(c)** untuk Nadhiifa. Poin (a), (b), dan (d) butuh hasil klarifikasi.

Bagian 8.4 mewajibkan peninjauan oleh manusia sebelum sanksi. Pilihannya antara lain mencabut solve atau poin, atau diskualifikasi dari event.

---

## 9. Rekomendasi

1. **Panggil keduanya secara terpisah** di waktu yang berdekatan, sebelum daftar finalis diumumkan.
2. **Jangan tunjukkan bukti di awal.** Tanyakan dulu, baru perlihatkan datanya.
3. **Nadhiifa:** pelanggaran di T1 sudah terbukti. Bentuk sanksinya diputuskan setelah klarifikasi.
4. **AMSAL:** jangan disanksi hanya berdasarkan dokumen ini. Kalau T2 tidak bisa dijelaskan, pertimbangkan mencabut solve Naruto Sign.
5. **Periksa write-up** untuk soal di daftar pertanyaan, dan minta mereka mengulang satu solve secara langsung.

### Pertanyaan untuk Nadhiifa

- Dari mana flag Holder Worldcoin yang dikirim jam 23:11?
- Kenapa flag dari instance sendiri tidak dikirim? Minta tunjukkan script solver-nya.
- Jelaskan langkah solve Dooms Day, Baby Mobile Rev, dan merry christmast.

### Pertanyaan untuk AMSAL

- Pernah mengirim flag, script, atau write-up Holder Worldcoin ke siapa saja sebelum 23:11?
- Bagaimana solve Naruto Sign tanpa mengunduh file soal? Dari mana tahu kerentanannya sebelum membuka web-nya?
- Minta tunjukkan script atau request yang dipakai jam 18:22.

### Dampak ke daftar finalis (top 15)

| Keputusan | Akibat |
|---|---|
| Solve Naruto Sign AMSAL dicabut | 5.930 jadi 5.559 poin, turun dari posisi 5 ke 6, tetap lolos. Poin solver lain bisa ikut berubah |
| Satu party didiskualifikasi | `nicetry` (posisi 16) masuk top 15 |
| Dua-duanya didiskualifikasi | `nicetry` dan `FlyrafKahidna` masuk top 15 |

---

## 10. Sumber data dan batasannya

**Sumber:** database production (submission, solve, instance, koneksi instance, akses soal, sinyal integritas, audit event) dan log request API.

**Batasan:**

- Percakapan di Discord, WhatsApp, atau tempat lain tidak terlihat oleh platform.
- Unduhan tercatat per akun. File yang didapat di luar akun itu tidak terlihat.
- Isi trafik ke instance tidak direkam, hanya IP, jumlah, dan waktu koneksi.
- Log isi container dari instance kedua party tidak ditemukan saat diperiksa.
- Party lain hanya dipakai sebagai pembanding, tidak diaudit satu per satu.
