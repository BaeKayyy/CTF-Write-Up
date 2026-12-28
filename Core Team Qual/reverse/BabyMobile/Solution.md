# Baby Mobile

**Category:** Reverse Engineering  
**Difficulty:** Medium  
**File:** `XorShift`

## 1. Analisis APK

Saya melakukan decompile APK menggunakan di apk decompiler lalu zip nya saya ekstrak, nah disini saya membuka melewati Code-oss dan juga jadx
## 2. Analisis code 
Disini saya membaca android manifest yang dimana ada temuan menarik tentang com.ctf.xorshift.MainActivity, saya langsung menuju ke file main activity dan membaca file tersebut, dan di jadx dan membuka ctf xorshift disana ada dua file yg mencurigakan yaitu ActivityMainBinding dan juga a lalu saya mencoba analisis melewati
gpt:https://chatgpt.com/c/6b328900-2c28-83ec-ae9b-f1e76969d8d7


## 3. Decode Flag
Hasil dari gpt menemukan angka xor yg di temukan di file a dan generate gpt melakukan xor tersebut dan menghasil kan 0bfusc4t3d, menurut saya ini hanya setengah dan gpt meminta file strings yg dimana tertuju ke valid_user hasil temuan dr valid_user adalah XorShift lalu di gabungkan dengan hasil xor tadi menghasil kan flag HF10{XorShift_0bfusc4t3d} untuk temuan source code saya lampirkan dalam gambar
## 4. Flag

```text
HF10{XorShift_0bfusc4t3d}
```

