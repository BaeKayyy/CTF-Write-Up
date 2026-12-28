# merry christmast please dont call (bleachers)

**Category:** Cryptography 
**Difficulty:** Medium
**Challenge File:*encrypt.py* *output.txt* 

## 1. Analisis Deskripsi
Di challenge ini bagian deskripsi cuman ada "still on ur side..............." nah saya coba melakukan analisis dlu kedalam file py dan juga txt 

## 2. Source Code

disini saya mencurigai didalam codenya
```text
encrypt.py
Parameter 

A = 1103515245
C = 12345
M = 2 ** 32
class LCG:
    def __init__(self, seed):
        self.state = seed & 0xFFFFFFFF

    def next_bytes(self):
        self.state = (self.state * A + C) % M
        return self.state.to_bytes(4, 'little')


def encrypt(data: bytes, seed: int) -> bytes:
    lcg = LCG(seed)
    out = bytearray()
    for i in range(0, len(data), 4):
        block = data[i:i + 4]
        ks = lcg.next_bytes()[:len(block)]
        out += bytes(a ^ b for a, b in zip(block, ks))
    return bytes(out)


output.txt
b1f000474581b3fce8dc8d458e146a1881bd1245220ce64ad883d77b879dda784c(semacam sejenis key/seed)
```
disini saya menggunakan gemini untuk analisis dan setelah tau itu adalah enkripsi XOR dan XOR nya bersifat simetris maka saya disini meminta membuatkan  script solver nya  
Gemini Share:https://share.gemini.google/twGZCnAPFWqM

## 3. Hasil
solver.py


```text\python solver.py
[+] prefix=b'HF10{}' seed=1576823232 -> b'HF10{w3_w0n_but_4t_wh4t_c0st_-_-}'
```

## 4. Flag

```text
HF10{w3_w0n_but_4t_wh4t_c0st_-_-}
```
