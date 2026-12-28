# ADBShell

**Category:** Reverse Engineering  
**Difficulty:** Medium  
**File:** `DebugTrap.apk`

## 1. Analisis APK

Saya melakukan decompile APK menggunakan di apk decompiler lalu zip nya saya ekstrak, nah disini saya membuka melewati Code-oss lalu mencari source code  yg dimana menampilkan flag

## 2. Analisis code 
di Debug.png saya mencoba search untuk kata HF10{} namun disana terdapat tulisan fake flag yg kemungkinan itu decoy dr lyocs  tpi ada hal menarik disana yaitu bagian private final byte[] encodedFlag  jadi karna jarang main apk saya meminta bantuan my gemini untuk menganalisis dan membuatkan script tersebut
gemini: https://share.gemini.google/e1Uy4FzUTTRy


## 3. Decode Flag
ada di script Debug.py

Hasilnya:

```text
python Debug.py 
XOR 1-byte (k=90): HF10{Fr1d4_Byp4ss_4nT1_D3bug}
XOR key b'ZZZZZ': HF10{Fr1d4_Byp4ss_4nT1_D3bug}
```

## 4. Flag

```text
HF10{Fr1d4_Byp4ss_4nT1_D3bu}
```

