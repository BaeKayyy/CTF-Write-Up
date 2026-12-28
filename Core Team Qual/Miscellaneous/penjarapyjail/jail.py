#!/usr/bin/env python3
import ast
import sys

BANNER = """
========================================
   CCUG CORE TEAM EVALUATION CONSOLE
========================================
Masukkan satu ekspresi Python yang valid.
Ketik 'exit' untuk keluar.
"""

MAX_LEN = 512

BLOCKED_TOKENS = (
    "__",
    "import",
    "eval",
    "exec",
    "open",
    "flag",
    "os",
    "sys",
    "builtins",
    "read",
    "system",
    "subprocess",
    "popen",
    "globals",
    "locals",
    "breakpoint",
)

BLOCKED_NODES = (
    ast.Import,
    ast.ImportFrom,
    ast.Attribute,
    ast.Subscript,
    ast.Lambda,
    ast.NamedExpr,
    ast.JoinedStr,
)

SAFE_BUILTINS = {
    "getattr": getattr,
    "next": next,
    "iter": iter,
    "chr": chr,
    "ord": ord,
    "tuple": tuple,
    "list": list,
    "dict": dict,
    "str": str,
    "int": int,
    "len": len,
    "print": print,
    "type": type,
    "filter": filter,
    "map": map,
    "any": any,
    "all": all,
    "enumerate": enumerate,
    "zip": zip,
    "repr": repr,
    "dir": dir,
    "sum": sum,
    "min": min,
    "max": max,
    "bool": bool,
}


def validate(expr: str) -> ast.Expression:
    if not expr or len(expr) > MAX_LEN:
        raise ValueError("Panjang ekspresi tidak valid.")
    if not all(32 <= ord(ch) <= 126 for ch in expr):
        raise ValueError("Hanya karakter ASCII standar yang diperbolehkan.")

    lowered = expr.lower()
    for token in BLOCKED_TOKENS:
        if token in lowered:
            raise ValueError(f"Kata terlarang terdeteksi: {token}")

    tree = ast.parse(expr, mode="eval")
    for node in ast.walk(tree):
        if isinstance(node, BLOCKED_NODES):
            raise ValueError(f"Sintaks tidak diizinkan: {type(node).__name__}")
    return tree


def main() -> None:
    print(BANNER, flush=True)
    env = {"__builtins__": SAFE_BUILTINS}
    while True:
        try:
            sys.stdout.write("core> ")
            sys.stdout.flush()
            line = sys.stdin.readline()
            if not line:
                break
            expr = line.strip()
            if expr == "exit":
                break
            tree = validate(expr)
            code = compile(tree, "<core>", "eval")
            result = eval(code, env, {})
            if result is not None:
                print(result, flush=True)
        except Exception as err:
            print(f"[!] Ditolak: {err}", flush=True)


if __name__ == "__main__":
    main()
