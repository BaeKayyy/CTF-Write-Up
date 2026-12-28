
import requests
import re
import ast
import operator

TARGET = "http://chall.nusahack.id:31036/"

HEADERS = {
    "User-Agent": "CCUG-SafeBrowser/1.0",
    "Referer": "ccug.office.gunadarma.ac.id",
    "X-Forwarded-For": "10.32.18.11",
}

OPS = {
    ast.Add: operator.add,
    ast.Sub: operator.sub,
    ast.Mult: operator.mul,
    ast.Div: operator.truediv,
}


def calculate(expr):
    tree = ast.parse(expr, mode="eval")

    def ev(node):
        if isinstance(node, ast.Expression):
            return ev(node.body)

        if isinstance(node, ast.Constant):
            if isinstance(node.value, (int, float)):
                return node.value

        if isinstance(node, ast.BinOp):
            op = OPS.get(type(node.op))
            if not op:
                raise ValueError("Unsupported operator")
            return op(ev(node.left), ev(node.right))

        if isinstance(node, ast.UnaryOp):
            if isinstance(node.op, ast.USub):
                return -ev(node.operand)

        raise ValueError("Invalid expression")

    return ev(tree)


def extract_question(html):
    match = re.search(
        r"<code[^>]*>(.*?)</code>",
        html,
        re.I | re.S
    )
    return match.group(1).strip() if match else None


def main():
    session = requests.Session()

    print("[+] CCUG Solver Started")

    response = session.get(
        TARGET,
        headers=HEADERS,
        timeout=10
    )

    for stage in range(1, 6):

        question = extract_question(response.text)

        if not question:
            print("[!] Question not found")
            print(response.text[:2000])
            return

        answer = calculate(question)

        print(f"\n[+] Stage: {stage}/5")
        print(f"[+] Question: {question}")
        print(f"[+] Answer: {answer}")

        request = requests.Request(
            "POST",
            TARGET,
            headers=HEADERS,
            data={"answer": answer}
        )

        prepared = session.prepare_request(request)

        print("\n[DEBUG] Headers:")
        for key, value in prepared.headers.items():
            print(f"{key}: {value}")

        response = session.send(
            prepared,
            timeout=10
        )

        print(f"\n[+] HTTP: {response.status_code}")
        print(response.text[:1500])

    print("\n[+] Final response:")
    print(response.text[:4000])


if __name__ == "__main__":
    main()


