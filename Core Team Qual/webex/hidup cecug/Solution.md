# hidup cecug

**Category:** Web Exploit 
**Difficulty:** Medium  
**Challenge instance:** 

## 1. Analisis Deskripsi

Dibagian Deskripsi berisikan 
```
"hai aku cecug, inih ada cookie bwt kamu"
```
Nah karna ini berkaitan sebuah cookie, saya langsung menyalakan instance dan langsung menuju ke web nya, dan di (webpage.png) terdapapat your player card dan juga info dari card kita sendiri namun disini terdapat ada card dari founder yang  setelah saya mengecek page /vault disana terdapat founder room yg memungkinkan terdapatnya flag (founder.png), dan karna ini challenge tentang cookie, dan saya coba search engine dlu untuk membaca nya (searchcookie.png) lalu saya menggunakan cookie editor untuk mengambil cookie nya dan saya menggunakan tools online base64 encode dan juga decode 
## 2. Eksekusi Program

Pertama tama di Cookieeditor.png saya mengambil value nya untuk di decode terlebih dahulu di base644 decode, dan di Decode.png terlihat ada name, role dan juga member id, karna di web bagian card sudah terlihat jelas adaa nama tira, role nya adalah founder, memberID nya 0001, makan akan saya ubah dulu di bagian Decode.png lalu saya ke Encode base64 untuk melakukan perubahan value yg akan di gunakan di cookie editor (encode.png), setelah berhasil di encode saya memperbarui dan menyimpan value base64 baru dan saya merefresh ulang page nya dan saya menuju ke vault yg dimana terdapat flag (flag.png)

## 3. Hasil


```text
HF10{josgandos123}
```

## 4. Flag

```text
HF10{josgandos123}
```
