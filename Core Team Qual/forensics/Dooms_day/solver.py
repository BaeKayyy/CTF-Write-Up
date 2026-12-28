
cipher_hex = """
292a5d0115430c08086d5b535a15031e
6e045501073e59455c5708331e500655
1607006d545b59001f3308570107575056514f
"""

key = b"all1n4ena2024"

cipher = bytes.fromhex(cipher_hex)

# Repeating-Key XOR decryption
plain = bytes(
    byte ^ key[i % len(key)]
    for i, byte in enumerate(cipher)
)

print("[+] Ciphertext length:", len(cipher))
print("[+] Key length:", len(key))
print("[+] Decrypted bytes:", len(plain))

# Tampilkan hasil tanpa membocorkan isi flag
result = plain.decode("utf-8", errors="replace")

if "{" in result and "}" in result:
    start = result.find("{")
    end = result.rfind("}") + 1
    result = result[:start + 1] + "[REDACTED]" + result[end:]

print("[+] Decryption result:", result)

# Simpan plaintext untuk analisis mandiri
with open("hasil_dekripsi.bin", "wb") as f:
    f.write(plain)

print("[+] Output saved: hasil_dekripsi.bin")

with open("hasil_dekripsi.bin", "rb") as f:
    data = f.read()

print("Header:", data[:5])
print("Valid flag format:", data.startswith(b"HF10{"))
print("Closing brace:", data.endswith(b"}"))
print("Printable:", all(32 <= b <= 126 for b in data))