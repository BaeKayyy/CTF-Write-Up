
# wordline divergence

**Category:** Forensics 
**Difficulty:** Very Easy
**Challenge File:*/Data* 

## 1. Analisis Deskripsi

Setelah saya mengekstrak file ZIP, saya melakukan analisis terhadap file yang tersedia dan menemukan dua file yang menarik

-   `WifiConfigStore.xml`
-   `laporan_tim.pdf.locked`

saya mencurigai file `.pdf.locked` menyimpan flag. Karena itu, saya memeriksa konfigurasi Wi-Fi terlebih dahulu

Dan ditemukan informasi berikut:

``` xml
<string name="ConfigKey">&quot;LeadOps-5G&quot;WPA_PSK</string>
<string name="SSID">&quot;LeadOps-5G&quot;</string>
<string name="PreSharedKey">&quot;all1n4ena2024&quot;</string>
```
Password Wi-Fi tersebut saya jadikan kandidat key untuk menguji file
`laporan_tim.pdf.locked`. Dikarnakan password tersebut terlihat abnormal

## 2. Analisis with my chatgpt

Saya menggunakan gpt untuk membantu menganalisis kemungkinan hubunganantara password Wi-Fi dan file `.locked`, serta mengidentifikasi metode
dekripsinya dan ebelum membuat solver, saya memeriksa dulu isi dr file pdf.locked itu

``` bash
file laporan_tim.pdf.locked
xxd -l 128 laporan_tim.pdf.locked
ls -lh laporan_tim.pdf.locked
```
dan saya melanjutkan nya di gpt ini 
https://chatgpt.com/share/6b3246f1-1de8-83ec-8338-29c91ba6d32b

Jalankan solver:

``` text
python3 decrypt.py
hasil_deskripsi.bin
```

## 3. Hasil

``` text
HF10{wifi_kantor_jadi_kunci_rahasia_dimas_995b91da}
```

## 4. Flag

``` text
HF10{wifi_kantor_jadi_kunci_rahasia_dimas_995b91da}
```


