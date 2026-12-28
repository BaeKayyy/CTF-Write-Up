# Naruto Sign

**Category:** Web Exploit 
**Difficulty:** easy 
**Challenge File:*naruto-sign.zip* 

## 1. Analisis Deskripsi
Di challenge ini bagian deskripsi tidak memberikan petunjuk apa pun, jadi saya langsung mencoba membuka web yang sudah disediakan oleh challenge, setelah web berhasil dibuka, saya mencoba melakukan login menggunakan credential secara random. Namun, hasilnya muncul pesan Invalid credentials(signin.png)

Karena login biasa tidak berhasil, saya mulai mengecek source code dari file naruto-sign.zip untuk mencari tahu bagaimana proses autentikasi di backend bekerja dan saya juga menggunakan ai gemini dan gpt untuk membantu memahami source code dan login 

Gemini Share:https://share.gemini.google/mEj219NX09db
ChatGpt: https://chatgpt.com/c/6b320a03-d980-83ec-9983-030d9b5806fb

## 2. Source Code
Setelah melakukan analisis bersama gemini  dan membahas nya lebih lanjut saya menemukan bagian yg unik di autentikasi dan middleware dan kerentanan yg saya temukan adalah NoSql Injection, dan saya meminta gpt untuk membuatkan script solver untuk menyelesaikan kerentanan tersebut

## 3. Hasil
solver.py


```text
python solver.py
[LOGIN] 200 {"success":true,"username":"admin"}
[ARCHIVE] 200 {"flag":"HF10{r3g3x_wh1t3l1st_byp4ss_376c43816f36_80ea677b}"}
```

## 4. Flag

```text
HF10{r3g3x_wh1t3l1st_byp4ss_376c43816f36_80ea677b}
```
