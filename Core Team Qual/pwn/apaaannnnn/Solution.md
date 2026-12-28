# APAANNNNNNNN

**Category:** Binary Exploitation\
**Difficulty:** Easy\
**Challenge File:** *chall*

## 1. Analisis Deskripsi

Pada challenge ini terdapat hint
ada bagian program yang nerima input terus langsung dipake buat nge-print, coba perhatiin formatnya
format string kayak gitu bisa disalahgunain buat baca atau nulis ke alamat memory


## 2. Analisis code 
untuk analisis saya chmod +x terlebih dahulu, lalu saya menganalisis dengan file dan juga checksec lalu saya menjalankan dengan pwndbg dan juga gdb dan menemukan entry point
Entry point: 0x401130
selanjutnya dibawah karna saya masih tidak pro di pwn dan juga reverse mff kan sy yh, janji final improve
chatgpt: https://chatgpt.com/c/6b329415-c01c-83ec-b246-fac11a46dd09

## 3. Eksploitasi Challenge
solver.py
## 4. Flag

``` text
HF10{w0y_s3rius_lo_curhat_k3_b0t_fmtstr_apaaaaannnnn}

```
