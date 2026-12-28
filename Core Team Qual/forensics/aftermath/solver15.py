import base64

xor_key = b"aftermath26"

payload_b64 = "AhMHER0ABAY3QFMCCQYBAVBQQFoCDQQeBAoAGT4dDA9zOTZZXEJVU08bRlcVEwdYEx8CHAFEUwU="

decoded = base64.b64decode(payload_b64)

plaintext = bytes(
    b ^ xor_key[i % len(xor_key)]
    for i, b in enumerate(decoded)
)

print(plaintext.decode("utf-8", errors="replace"))