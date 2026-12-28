
from math import isqrt

# RSA public values
n = 11285080042208165496722683791245792702550100514374572662161929222941031682646202708438324308905728449329306941739159915778815214318368133819159147132492051

e = 65537

c = 9652030139310260589268801243329914911537374094305665180169160756626290727098804264435052955098684295393294672509800753593398437612000482692484113426415680

# Step 1: Fermat Factorization
a = isqrt(n)

if a * a < n:
    a += 1

iterations = 0

while True:
    b2 = a * a - n
    b = isqrt(b2)

    if b * b == b2:
        p = a - b
        q = a + b
        break

    a += 1
    iterations += 1

print("[+] Factorization successful")
print("p =", p)
print("q =", q)
print("Iterations:", iterations)

# Step 2: Validate factors
assert p * q == n

print("[+] p * q == n: OK")

# Step 3: Calculate private exponent
phi = (p - 1) * (q - 1)
d = pow(e, -1, phi)

# Step 4: RSA decryption
m = pow(c, d, n)

# Step 5: Convert integer to bytes
plaintext = m.to_bytes(
    (m.bit_length() + 7) // 8,
    byteorder="big"
)

print("[+] Decrypted plaintext:", plaintext.decode())

# Step 6: Validate encryption round-trip
assert pow(m, e, n) == c

print("[+] RSA round-trip validation: OK")

# Step 7: Validate flag format
flag = plaintext.decode()

assert flag.startswith("HF10{")
assert flag.endswith("}")

print("[+] Valid HF10 flag:", flag)
