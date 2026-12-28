#!/usr/bin/env python3
# This is the exact script used to produce output.txt.
# The flag and the seed are secret. Everything else here is public.

import os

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


if __name__ == "__main__":
    flag = open("flag.txt", "rb").read().strip()
    seed = int.from_bytes(os.urandom(4), "little")
    ct = encrypt(flag, seed)
    with open("output.txt", "w") as f:
        f.write(ct.hex())
