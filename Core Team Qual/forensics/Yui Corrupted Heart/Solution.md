# Yui Corrupt

**Category:** Forensics 
**Difficulty:** Medium 
**File:** `cardinal-5.6.0tar.gz`

## 1. Analisis tar.gz
disini saya mengekstrak kedua file tersebut didalam folder upstream
dan disini saya membandingan kedua file itu apakah ada perbedaan
diff -ru upstream/cardinal-5.6.0 release/cardinal-5.6.0
setelah keluar hasil nya di tarjet.png

https://chatgpt.com/c/6b32a316-e54c-83ec-8aff-9aa6b33fba42
## 2. Analisis code


## 3. Analisis flag
setelah saya berbincang dengan gpt, ternyata saya hanya menjalankan saja decoding nya sesuai petunjuk
LC_ALL=C tr 'A-Za-z' 'N-ZA-Mn-za-m' \
< cardinal-5.6.0/tests/bad-3-corrupt_lzma2.xz \
| xz -dc > recovered.bin
lalu saya membuka recovered.bin

## 4. Flag

```text
Recovered build note: HF10{c4rd1n4l_w4s_b4ckd00r3d}
```

