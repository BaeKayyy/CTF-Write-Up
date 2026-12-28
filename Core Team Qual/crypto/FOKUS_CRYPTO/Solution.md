# FOKUS CRYPTO

**Category:** Cryptography 
**Difficulty:** Easy
**Challenge File:*challenge.py* *README.txt* 

## 1. Analisis Deskripsi
Di challenge ini bagian deskripsi Terimakasih banyak Bu Ana, saya jadi pandai cryptography, lalu saya melakukan analis terhadap challenge.py dan terdapat clue yaitu RSA VAULT


## 2. Source Code

disini saya menggunakan gpt untuk analisis dan setelah tau RSA VAULT dan saya disini meminta membuatkan  script solver nya  
Gpt:https://chatgpt.com/share/6b323967-a7dc-83ec-b53b-fc05bf438669

## 3. Hasil
solver.py


```text
python solver.py
[+] Factorization successful
p = 106231257369044472289962930888921775428753329020419819435882404557492622757383
q = 106231257369044472289962930888921775453096301083115674375701149976768348117397
Iterations: 697
[+] p * q == n: OK
[+] Decrypted plaintext: HF10{b4ru_permul44n_b0s_weekend_jgn_tidur_kerja}
[+] RSA round-trip validation: OK
[+] Valid HF10 flag: HF10{b4ru_permul44n_b0s_weekend_jgn_tidur_kerja}
```

## 4. Flag

```text
HF10{b4ru_permul44n_b0s_weekend_jgn_tidur_kerja}
```
