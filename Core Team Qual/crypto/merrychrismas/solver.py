A = 1103515245
C = 12345
M = 1 << 32

ct_hex = "b1f000474581b3fce8dc8d458e146a1881bd1245220ce64ad883d77b879dda784c"
ct = bytes.fromhex(ct_hex)


class LCG:
    def __init__(self, seed: int):
        self.state = seed & 0xFFFFFFFF

    def next_bytes(self) -> bytes:
        self.state = (self.state * A + C) % M
        return self.state.to_bytes(4, "little")


def decrypt_with_seed(data: bytes, seed: int) -> bytes:
    lcg = LCG(seed)
    out = bytearray()
    for i in range(0, len(data), 4):
        block = data[i:i + 4]
        ks = lcg.next_bytes()[:len(block)]
        out += bytes(a ^ b for a, b in zip(block, ks))
    return bytes(out)


def prev_state(state: int) -> int:
    inv_a = pow(A, -1, M)
    return ((state - C) * inv_a) % M


def candidate_seeds_from_prefix(prefix: bytes) -> list[int]:
    prefix = prefix[:4]  # Ambil 4 byte pertama saja
    if len(prefix) < 4:
        raise ValueError("Prefix minimal harus 4 karakter/byte!")
    ks0 = bytes(a ^ b for a, b in zip(ct[:4], prefix))
    s1 = int.from_bytes(ks0, "little")
    s0 = prev_state(s1)
    return [s0]


def main():
    prefixes = [
        b"HF10{",
    ]

    for p in prefixes:
        for seed in candidate_seeds_from_prefix(p):
            pt = decrypt_with_seed(ct, seed)
            if all(32 <= b < 127 or b in (9, 10, 13) for b in pt):
                print(f"[+] prefix={p!r} seed={seed} -> {pt!r}")
                return

    # Fallback: kalau prefix 4 byte pertama bukan salah satu di atas,
    # coba cek byte pertama saja (masih 32-bit, jadi ini cuma kerangka)
    print("[-] Belum ketemu dari daftar prefix. Sesuaikan `prefixes` atau cek format flag.")


if __name__ == "__main__":
    main()