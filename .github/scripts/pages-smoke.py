"""Stamp the Pages artifact and verify the same revision on the live site."""

import argparse
import json
import re
import time
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlencode, urlsplit
from urllib.request import Request, urlopen
from xml.etree import ElementTree

PAGES = (
    "/blog/",
    "/blog/handle-version-skew-after-new-deployment-with-vite-and-vue-router/",
)
SHA_META = "build-sha"
FEED_ROUTE = Path("server/routes/rss.xml.get.ts")


class PageHead(HTMLParser):
    def __init__(self):
        super().__init__()
        self.shas = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "meta" and attrs.get("name") == SHA_META:
            self.shas.append(attrs.get("content"))


def stamp(output, sha):
    feed = FEED_ROUTE.is_file()
    required = [output / "sitemap.xml", output / "robots.txt"]
    if feed:
        required.append(output / "rss.xml")
    for file in required:
        if not file.is_file():
            raise ValueError(f"Missing Pages artifact: {file}")
    for page in PAGES:
        file = output / page.strip("/") / "index.html"
        html = file.read_text(encoding="utf-8")
        if not re.search(r"</body>\s*</html>\s*\Z", html, re.I):
            raise ValueError(f"Expected {file} to end with a closing HTML tag")
        tag = f'<meta name="{SHA_META}" content="{sha}">'
        html, count = re.subn(r"</head>", tag + "</head>", html, count=1, flags=re.I)
        if count != 1:
            raise ValueError(f"No closing head tag in {file}")
        file.write_text(html, encoding="utf-8")
    (output / "build-info.json").write_text(
        json.dumps({"sha": sha, "rss": feed}) + "\n", encoding="utf-8"
    )


def verify(base, sha):
    def fetch(path):
        url = base + path
        query = urlencode({"deploy": sha, "check": time.time_ns()})
        request = Request(f"{url}?{query}", headers={"Cache-Control": "no-cache"})
        try:
            with urlopen(request, timeout=8) as response:
                actual = urlsplit(response.url)
                expected = urlsplit(url)
                actual_location = (actual.scheme, actual.netloc, actual.path)
                expected_location = (expected.scheme, expected.netloc, expected.path)
                if response.status != 200 or actual_location != expected_location:
                    raise ValueError(f"unexpected response from {response.url}")
                return response.read()
        except (OSError, ValueError) as error:
            raise ValueError(f"{path}: {error}") from error

    def xml(path):
        try:
            return ElementTree.fromstring(fetch(path))
        except ElementTree.ParseError as error:
            raise ValueError(f"{path}: invalid XML ({error})") from error

    try:
        info = json.loads(fetch("/build-info.json"))
    except json.JSONDecodeError as error:
        raise ValueError(f"/build-info.json: invalid JSON ({error})") from error
    if not isinstance(info, dict) or not isinstance(info.get("rss"), bool):
        raise ValueError("/build-info.json: invalid build manifest")
    if info.get("sha") != sha:
        raise ValueError(f"/build-info.json: expected {sha}, got {info.get('sha')!r}")

    for page in PAGES:
        head = PageHead()
        head.feed(fetch(page).decode("utf-8"))
        if head.shas != [sha]:
            raise ValueError(f"{page}: expected {sha}, got {head.shas!r}")

    sitemap = xml("/sitemap.xml")
    namespace = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
    urls = {item.text for item in sitemap.findall(f"{namespace}url/{namespace}loc")}
    for page in PAGES:
        if base + page not in urls:
            raise ValueError(f"/sitemap.xml: missing {base + page}")

    lines = fetch("/robots.txt").decode("utf-8").splitlines()
    if f"Sitemap: {base}/sitemap.xml" not in lines:
        raise ValueError("/robots.txt: missing the expected sitemap URL")

    if info.get("rss") is True:
        feed = xml("/rss.xml")
        if feed.tag != "rss" or not feed.findall("./channel/item"):
            raise ValueError("/rss.xml: expected an RSS feed with at least one item")

    print(f"Verified deployed revision {sha} at {base}", flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("command", choices=("stamp", "check"))
    parser.add_argument("sha")
    parser.add_argument("--output", type=Path, default=Path(".output/public"))
    parser.add_argument("--url")
    parser.add_argument("--attempts", type=int, default=5)
    parser.add_argument("--delay", type=float, default=10)
    args = parser.parse_args()
    if not re.fullmatch(r"[0-9a-f]{40}", args.sha):
        parser.error("expected a full Git commit SHA")
    if args.command == "stamp":
        stamp(args.output, args.sha)
        return
    if not args.url or args.attempts < 1 or args.delay < 0:
        parser.error("check requires --url, positive --attempts and nonnegative --delay")
    for attempt in range(1, args.attempts + 1):
        try:
            verify(args.url.rstrip("/"), args.sha)
            return
        except (OSError, ValueError) as error:
            print(f"Attempt {attempt}/{args.attempts}: {error}", flush=True)
            if attempt == args.attempts:
                raise SystemExit(1) from error
            time.sleep(args.delay)


if __name__ == "__main__":
    main()
