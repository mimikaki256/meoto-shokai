"""GitHub Actions から呼ばれて、今日（日本時間）の投稿を1件だけXに出す。
X_POST_ENABLED=1 のときだけ本当に投稿し、それ以外は投稿文を表示するだけ（ためし）。
鍵はGitHubのSecretsに入れる：X_API_KEY / X_API_SECRET / X_ACCESS_TOKEN / X_ACCESS_SECRET
"""
import base64
import datetime as dt
import hashlib
import hmac
import json
import os
import secrets
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

URL = "https://api.x.com/2/tweets"
q = lambda s: urllib.parse.quote(str(s), safe="~-._")


def auth_header(method, url):
    """OAuth 1.0a（ユーザーの鍵で署名）。JSONの本文は署名に入れない決まり"""
    o = {
        "oauth_consumer_key": os.environ["X_API_KEY"],
        "oauth_nonce": secrets.token_hex(16),
        "oauth_signature_method": "HMAC-SHA1",
        "oauth_timestamp": str(int(time.time())),
        "oauth_token": os.environ["X_ACCESS_TOKEN"],
        "oauth_version": "1.0",
    }
    base = "&".join([method, q(url), q("&".join(f"{q(k)}={q(v)}" for k, v in sorted(o.items())))])
    key = f'{q(os.environ["X_API_SECRET"])}&{q(os.environ["X_ACCESS_SECRET"])}'
    o["oauth_signature"] = base64.b64encode(hmac.new(key.encode(), base.encode(), hashlib.sha1).digest()).decode()
    return "OAuth " + ", ".join(f'{q(k)}="{q(v)}"' for k, v in sorted(o.items()))


def main():
    today = (dt.datetime.now(dt.timezone.utc) + dt.timedelta(hours=9)).date().isoformat()
    plan = json.loads((Path(__file__).with_name("xposts.json")).read_text(encoding="utf-8"))
    text = plan.get(today)
    if not text:
        print(f"{today}: 今日の投稿はありません")
        return
    if os.environ.get("X_POST_ENABLED") != "1":
        print(f"{today}: ためし（X_POST_ENABLED が 1 ではないので投稿しません）\n{text}")
        return
    req = urllib.request.Request(URL, data=json.dumps({"text": text}).encode(), method="POST",
                                 headers={"Authorization": auth_header("POST", URL), "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            print(f"{today}: 投稿しました", json.loads(r.read()).get("data", {}).get("id", ""))
    except urllib.error.HTTPError as e:
        print(f"{today}: 投稿できませんでした HTTP {e.code} {e.read().decode('utf-8', 'replace')[:300]}")
        sys.exit(1)


if __name__ == "__main__":
    main()
