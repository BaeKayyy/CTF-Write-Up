ENCODED = [
    18, 28, 107, 106, 33, 28, 40, 107, 62, 110, 5, 24, 35, 42, 110,
    41, 41, 5, 110, 52, 14, 107, 5, 30, 105, 56, 47, ord("="), 39,
]

# 1. Coba XOR 1 byte (0..255)
for k in range(256):
    out = bytes(b ^ k for b in ENCODED)
    if out.startswith(b"HF10{") and out.endswith(b"}"):
        print(f"XOR 1-byte (k={k}):", out.decode(errors="ignore"))

# 2. Coba XOR multi-byte pakai prefix "HF10{"
prefix = b"HF10{"
key = bytes(ENCODED[i] ^ prefix[i] for i in range(len(prefix)))
out = bytes(ENCODED[i] ^ key[i % len(key)] for i in range(len(ENCODED)))
print(f"XOR key {key}:", out.decode(errors="ignore"))