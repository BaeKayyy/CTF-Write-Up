# Capybara nya mau ke utara

**Category:** Cryptography  
**Difficulty:** Easy  
**Remote:** `chall.nusahack.id:62749`

## 1. Connect ke server

Jalankan:

```bash
nc chall.nusahack.id 62749
```
Terdapat beberapa menu:

```text
1. Lihat Peta Perjalanan
2. Minta Otorisasi Pergerakan
3. Kirim Packet Pergerakan
4. Lihat Status
5. Keluar
```
Pertama, pilih menu `1` untuk melihat peta. Capybara berada di bawah dan tujuan berada di Utara, jadi arah yang dibutuhkan adalah `N`.

## 2. Ambil packet otorisasi

Pilih menu `2`.

Server memberikan packet:

```json
{
  "direction": "N",
  "nonce": 100,
  "hmac": "ca76e3f98e7b35c0f2cbc6165a747012bd69947ac355e18fa3867c6202ce715c"
}
```
Simpan packet tersebut dan saya mencari analaisi hmac.png dan hmac1.png disitu terdapat ada replay attack yg dimana diberitahu kalau Server menerima pesan + HMAC yang sama berulang kali tanpa timestamp atau nonce. ,karna server sudah memberikan HMAC yang valid, kita bisa langsung menggunakannya untuk menguji pergerakan, dan saya menggunakan gpt untuk analisis tambahan 

Chatgpt:https://chatgpt.com/share/6b32270e-f72c-83ec-a2b8-ae4a8af9ea68

## 3. Kirim packet
Pilih menu `3`, lalu masukkan packet yang didapat sebelumnya:

```json
{"direction":"N","nonce":100,"hmac":"ca76e3f98e7b35c0f2cbc6165a747012bd69947ac355e18fa3867c6202ce715c"}
```

Server menerima packet:

```text
[CAPYBARA] Tanda tangan digital terverifikasi.
[CAPYBARA] Otorisasi diterima.
[CAPYBARA] Capybara berhasil bergerak!
[CAPYBARA] Posisi sekarang: (2, 1)
```
## 4. Replay Attack

Selanjutnya, saya coba kirim ulang packet yang sama tanpa meminta otorisasi baru

```json
{"direction":"N","nonce":100,"hmac":"ca76e3f98e7b35c0f2cbc6165a747012bd69947ac355e18fa3867c6202ce715c"}
```
Ternyata server masih menerima packet tersebut

```text
[CAPYBARA] Tanda tangan digital terverifikasi.
[CAPYBARA] Otorisasi diterima.
[CAPYBARA] Capybara berhasil bergerak!
[CAPYBARA] Posisi sekarang: (2, 2)
```

Saya mencoba mengirim packet identik beberapa kali lagi. Posisi Capybara terus berubah menjadi `(2, 3)` lalu `(2, 4)`.Dari percobaan ini terlihat bahwa packet yang sudah pernah digunakan masih bisa diterima kembali

## 5. Flag
Karena packet yang sama bisa digunakan berulang kali, kirim kembali packet tersebut melalui menu `3` sampai Capybara mencapai Utara
Server menampilkan:

```text
===================================
CAPYBARA BERHASIL SAMPAI DI UTARA!
MOSY DAN DRE4MER PUN BAHAGIA!
===================================

HF10{y3y_capybara_udh_di_utara!!!!!}
```

**Flag:**

```text
HF10{y3y_capybara_udh_di_utara!!!!!}
```
