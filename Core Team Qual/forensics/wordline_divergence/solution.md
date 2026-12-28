# WORDLINE DIVERGENCE

**Category:** Forensics  
**Difficulty:** Very Easy  
**Challenge File:** *future-gadget-lab*

## 1. Analisis Deskripsi

Pada challenge ini ada deskripsi

"Okabe hid traces of his D-Mails across fractured worldlines inside the repository in attachment.zip. Recover, decode all hidden fragments, and reconstruct the flag."

dari deskripsi ini terdapat petunjuk bahwa informasi tersembunyi berada di dalam repository git lalu saya langsung menyimpulkan bahwa challenge ini berhubungan dengan **Git Forensics**

## 2. Source Code / Analisis
saya menggunakan bantuan GPT untuk mengidentifikasi kemungkinan artefak yang perlu diperiksa dalam repository Git.
my gpt membantu saya  untuk merangkum command git yaitu 
- Git branches dan commit history.
- Deleted files.
- Git tags.
- Git stash.
- Git reflog.
- Unreachable Git objects menggunakan `git fsck`.

setelah menemukan direktori `.git`, langsung saya cobain untuk command nya, karna saya males ngetik panjang saya kasih gambar untuk proses alur nya 
(image1.png) menggunakan git log buat liat history nya
(image2.png) lalu bawah head->main disitu ada tag sg-1 lalu sayua coba untuk melihatnya dan menemukan potongan flag yaitu part3 berarti masih ada 2 part lgi 
(image3.png) disini saya mencari file yg kemungkin di hapus, dan saya disini menemukan ooperation_skuld.txt lalu saya pulihkan menggunakan git show
(image4.png)dan di command gpt yg belum saya coba adalah git statsh dan saya coba list dan menemukan stash@{0} ada sedikit kesalahan dan akhirnya berhasil mendapatkan part 2
(image5.png) disini saya langsung decode pakai base64 decoder
(image6.png) dan terakhir ada satu command git menarik yaitu git fsck dan saya sudah menanyakan my gpt dan fungsinya itu git yg masih kesimpan namun tidak terhubung dengan branch
gpt:https://chatgpt.com/c/6b3255fb-9000-83ec-a170-8979ca263992

## 3. Hasil
Setelah semua part1 2 dan 3 udah dapat kita gabungkan jadi satu
flag dari lokasi berbeda di dalam Git repository
HF10{el_psy_
k0ngr00_1_048596_
st31ns_g4t3}

## 4. Flag

``` text
HF10{el_psy_k0ngr00_1_048596_st31ns_g4t3}
```