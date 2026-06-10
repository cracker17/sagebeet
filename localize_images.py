#!/usr/bin/env python3
"""
Sagebeet - make the site fully self-contained.

This downloads every Pexels stock photo used across the site into the
assets/ folder, then rewrites each .html file to point at the local copy
instead of the remote URL. Run it once, on a machine with internet access:

    python3 localize_images.py

After it finishes, the site no longer depends on Pexels at load time.
Safe to run more than once. A backup of each HTML file is saved as
<name>.html.bak the first time it changes that file.
"""

import os
import re
import sys
import urllib.request

ROOT = os.path.dirname(os.path.abspath(__file__))
ASSETS = os.path.join(ROOT, "assets")
URL_RE = re.compile(r"https://images\.pexels\.com/[^\"')]+")
ID_RE = re.compile(r"/photos/(\d+)/")
W_RE = re.compile(r"[?&]w=(\d+)")
UA = {"User-Agent": "Mozilla/5.0 (Sagebeet localizer)"}


def filename_for(url):
    pid = ID_RE.search(url)
    w = W_RE.search(url)
    pid = pid.group(1) if pid else "img"
    w = w.group(1) if w else "x"
    return f"pexels-{pid}-{w}.jpg"


def main():
    os.makedirs(ASSETS, exist_ok=True)
    html_files = [f for f in os.listdir(ROOT) if f.endswith(".html")]

    # collect every unique remote URL
    urls = set()
    for f in html_files:
        with open(os.path.join(ROOT, f), encoding="utf-8") as fh:
            urls.update(URL_RE.findall(fh.read()))
    if not urls:
        print("No remote Pexels URLs found. Nothing to do.")
        return

    print(f"Found {len(urls)} image(s) to download.\n")
    mapping = {}
    for url in sorted(urls):
        name = filename_for(url)
        dest = os.path.join(ASSETS, name)
        mapping[url] = "assets/" + name
        if os.path.exists(dest) and os.path.getsize(dest) > 1024:
            print(f"  skip (have)  {name}")
            continue
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=30) as r:
                data = r.read()
            with open(dest, "wb") as out:
                out.write(data)
            print(f"  saved        {name}  ({len(data)//1024} KB)")
        except Exception as e:
            print(f"  FAILED       {name}  ({e})")
            print("  Stopping so your pages are not left pointing at missing files.")
            sys.exit(1)

    # rewrite html
    print("\nRewriting pages to use local images...")
    for f in html_files:
        path = os.path.join(ROOT, f)
        with open(path, encoding="utf-8") as fh:
            html = fh.read()
        original = html
        for url, local in mapping.items():
            html = html.replace(url, local)
        if html != original:
            if not os.path.exists(path + ".bak"):
                with open(path + ".bak", "w", encoding="utf-8") as b:
                    b.write(original)
            with open(path, "w", encoding="utf-8") as fh:
                fh.write(html)
            print(f"  updated      {f}")
        else:
            print(f"  no change    {f}")

    print("\nDone. The site is now self-contained. Open index.html to check.")


if __name__ == "__main__":
    main()
