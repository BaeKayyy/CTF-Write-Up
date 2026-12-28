# tiramisaks vs. lyocs

**Category:** Binary Exploitation\
**Difficulty:** Easy\
**Challenge File:** *chall*

## 1. Analisis Deskripsi

Pada challenge ini terdapat deskripsi:
nih ret buat eluh makasih ya ret atas 2 tahunnya
terlihat kalau chall ini adalah ret2win 

## 2. Analisis code 

Pertama, saya menggunakan **Dogbolt** untuk melakukan decompile binary
agar lebih mudah memahami alur program dan menemukan fungsi yang
berpotensi menghasilkan flag

Dari hasil decompile, saya menemukan fungsi `print_flag()` dan `main()` yg dimana merujuk pada flag
disini saya melakukan analisis di gpt agar lebih mudah mengetahui kerentanan nya gimana 
chatgpt: https://chatgpt.com/share/6b327be2-e698-83ec-916f-a1842da8166f

## 3. Eksploitasi Challenge
reedem.png

## 4. Flag

``` text
reedem.png
```
.