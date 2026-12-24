#!/usr/bin/env python3
"""
Local headless-Chromium visual QA helper for Tua's Random Walk.

Runs via:
  npm run check:ui                     # starts local wrangler dev, saves temp PNGs to /tmp/tua-website-qa
  npm run check:ui -- --no-screenshots # DOM/image/overflow assertions only (no PNGs written)
  npm run check:ui:clean               # deletes /tmp/tua-website-qa after PR merge/review

One-time setup on a new machine:
  uv run --with playwright python3 -m playwright install chromium-headless-shell
  uv run --with playwright python3 -m playwright install-deps chromium-headless-shell  # Linux
"""

from __future__ import annotations

import argparse
import os
import shutil
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

DEFAULT_PORT = 8787
DEFAULT_OUT_DIR = Path("/tmp/tua-website-qa")
IGNORED_EXTERNAL_HOSTS = (
    "google-analytics.com",
    "googletagmanager.com",
    "googlesyndication.com",
    "gist.github.com",
    "plot.ly",
)

ROUTES = [
    ("home", "/"),
    ("coding", "/coding/"),
    ("optics", "/optics/"),
    ("talks", "/talks/"),
    ("random", "/random/"),
    ("post-math-th", "/coding/recommender-system-with-python"),
    ("post-optics-math", "/optics/nearfield-optical-chirality"),
    ("post-game", "/random/fast-clicking-javascript"),
]


def start_dev_server(port: int) -> subprocess.Popen:
    env = os.environ.copy()
    env.setdefault("WRANGLER_SEND_METRICS", "false")
    env.setdefault("WRANGLER_HIDE_BANNER", "true")
    env.setdefault("XDG_CONFIG_HOME", "/tmp/xdg-config")

    cmd = ["bash", "scripts/wrangler.sh", "dev", "--ip", "127.0.0.1", "--port", str(port)]
    proc = subprocess.Popen(
        cmd,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.PIPE,
        env=env,
        text=True,
    )

    url = f"http://127.0.0.1:{port}/"
    for _ in range(30):
        if proc.poll() is not None:
            err = proc.stderr.read() if proc.stderr else ""
            raise RuntimeError(f"wrangler dev exited early:\n{err}")
        try:
            with urllib.request.urlopen(url, timeout=1) as resp:
                if resp.status == 200:
                    return proc
        except Exception:
            time.sleep(1)

    proc.terminate()
    raise RuntimeError(f"Timed out waiting for wrangler dev on {url}")


def check_page(
    browser,
    base_url: str,
    route_name: str,
    route_path: str,
    viewport_name: str,
    width: int,
    height: int,
    scale: int,
    is_mobile: bool,
    dark_mode: bool,
    out_dir: Path | None,
) -> list[str]:
    issues: list[str] = []
    context = browser.new_context(
        viewport={"width": width, "height": height},
        device_scale_factor=scale,
        is_mobile=is_mobile,
        color_scheme="dark" if dark_mode else "light",
    )
    page = context.new_page()
    console_errors: list[str] = []
    page_errors: list[str] = []
    failed_requests: list[str] = []

    page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
    page.on("pageerror", lambda err: page_errors.append(str(err)))
    page.on(
        "requestfailed",
        lambda req: (
            None
            if any(host in req.url for host in IGNORED_EXTERNAL_HOSTS)
            else failed_requests.append(f"{req.url} ({req.failure})")
        ),
    )

    full_url = base_url.rstrip("/") + route_path
    resp = page.goto(full_url, wait_until="networkidle", timeout=30000)
    if resp is None or resp.status >= 400:
        issues.append(f"{route_name} [{viewport_name}]: HTTP {resp.status if resp else 'None'} for {full_url}")

    page.evaluate("() => document.fonts.ready")
    page.wait_for_timeout(350)

    # Scroll through page so lazy-loaded images load before assertion
    total_height = page.evaluate("() => document.body.scrollHeight")
    y = 0
    while y < total_height:
        page.evaluate(f"window.scrollTo({{ top: {y}, behavior: 'instant' }})")
        page.wait_for_timeout(120)
        y += int(height * 0.8)
    page.evaluate("window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' })")
    page.wait_for_timeout(350)
    page.evaluate("window.scrollTo({ top: 0, behavior: 'instant' })")
    page.wait_for_timeout(250)

    if out_dir is not None:
        suffix = "-dark" if dark_mode else ""
        page.screenshot(path=str(out_dir / f"{route_name}-{viewport_name}{suffix}.png"), full_page=False)

    diag = page.evaluate(
        """() => {
            const imgs = Array.from(document.querySelectorAll('img'))
                .filter(img => img.id !== 'image-lightbox-img')
                .map(img => ({
                    src: img.getAttribute('src'),
                    complete: img.complete,
                    naturalWidth: img.naturalWidth,
                }));
            return {
                overflowX: document.documentElement.scrollWidth > window.innerWidth,
                scrollWidth: document.documentElement.scrollWidth,
                innerWidth: window.innerWidth,
                brokenImages: imgs.filter(i => !i.complete || i.naturalWidth === 0),
                imageCount: imgs.length,
                katexNodes: document.querySelectorAll('.katex').length,
                codeCopyBtns: document.querySelectorAll('.code-copy-btn').length,
                hasGameControls: Boolean(document.getElementById('startButton') && document.getElementById('frame')),
            };
        }"""
    )

    mode_tag = "dark" if dark_mode else "light"
    print(
        f"  [{viewport_name:7s}/{mode_tag:5s}] {route_name:17s} | "
        f"overflow={diag['overflowX']} ({diag['scrollWidth']}/{diag['innerWidth']}) | "
        f"imgs={diag['imageCount']} (broken={len(diag['brokenImages'])}) | "
        f"katex={diag['katexNodes']} | errors={len(console_errors) + len(page_errors) + len(failed_requests)}"
    )

    if route_name == "post-game" and not diag["hasGameControls"]:
        issues.append(f"{route_name} [{viewport_name}/{mode_tag}]: missing #startButton or #frame game elements")

    if diag["overflowX"]:
        issues.append(f"{route_name} [{viewport_name}/{mode_tag}]: horizontal overflow ({diag['scrollWidth']} > {diag['innerWidth']})")
    if diag["brokenImages"]:
        issues.append(f"{route_name} [{viewport_name}/{mode_tag}]: broken images: {diag['brokenImages']}")
    for err in console_errors:
        issues.append(f"{route_name} [{viewport_name}/{mode_tag}] console error: {err}")
    for err in page_errors:
        issues.append(f"{route_name} [{viewport_name}/{mode_tag}] page error: {err}")
    for req in failed_requests:
        issues.append(f"{route_name} [{viewport_name}/{mode_tag}] failed request: {req}")

    context.close()
    return issues


def check_http_contracts(base_url: str) -> list[str]:
    issues: list[str] = []

    class NoRedirect(urllib.request.HTTPRedirectHandler):
        def redirect_request(self, req, fp, code, msg, headers, newurl):
            return None

    opener = urllib.request.build_opener(NoRedirect)

    redirect_cases = [
        ("/blog/basic-stock-analysis", "/coding/basic-stock-analysis"),
        ("/blog/blockchain-DIY-with-python", "/coding/blockchain-DIY-with-python"),
        ("/blog/nearfield-optical-chirality_note", "/optics/supp/2017-04-22-nearfield-optical-chirality_note"),
    ]
    for src, expected in redirect_cases:
        url = base_url.rstrip("/") + src
        try:
            resp = opener.open(url, timeout=5)
            issues.append(f"Expected 301 redirect for {src}, got HTTP {resp.status}")
        except urllib.error.HTTPError as e:
            loc = e.headers.get("Location", "")
            if e.code != 301 or expected not in loc:
                issues.append(f"Redirect {src}: expected 301 -> {expected}, got {e.code} -> {loc}")
            else:
                print(f"  [redirect 301] {src} -> {loc}")

    ok_paths = [
        "/ads.txt",
        "/rss.xml",
        "/robots.txt",
        "/sitemap-index.xml",
        "/coding/blockchain-DIY-with-python",
        "/optics/supp/2017-04-22-nearfield-optical-chirality_note",
    ]
    for p in ok_paths:
        url = base_url.rstrip("/") + p
        try:
            with urllib.request.urlopen(url, timeout=5) as resp:
                if resp.status != 200:
                    issues.append(f"Expected 200 for {p}, got {resp.status}")
                else:
                    print(f"  [HTTP 200] {p}")
        except Exception as exc:
            issues.append(f"Failed fetching {p}: {exc}")

    return issues


def main() -> int:
    parser = argparse.ArgumentParser(description="Run local Playwright visual QA checks.")
    parser.add_argument("--url", help="Check an existing URL instead of starting wrangler dev.")
    parser.add_argument("--port", type=int, default=DEFAULT_PORT, help="Local wrangler dev port.")
    parser.add_argument("--out-dir", type=Path, default=DEFAULT_OUT_DIR, help="Temporary screenshot directory.")
    parser.add_argument("--no-screenshots", action="store_true", help="Skip writing PNG files.")
    parser.add_argument("--clean", action="store_true", help="Delete the temporary screenshot directory and exit.")
    args = parser.parse_args()

    if args.clean:
        if args.out_dir.exists():
            shutil.rmtree(args.out_dir)
            print(f"Cleaned {args.out_dir}")
        else:
            print(f"Nothing to clean ({args.out_dir} does not exist)")
        return 0

    out_dir: Path | None = None
    if not args.no_screenshots:
        out_dir = args.out_dir
        out_dir.mkdir(parents=True, exist_ok=True)

    dev_proc: subprocess.Popen | None = None
    base_url = args.url or f"http://127.0.0.1:{args.port}"
    all_issues: list[str] = []

    try:
        if not args.url:
            dev_proc = start_dev_server(args.port)

        print("=== Checking Cloudflare Workers redirects & endpoints ===")
        all_issues.extend(check_http_contracts(base_url))

        from playwright.sync_api import sync_playwright

        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            print("=== Running Playwright QA across routes ===")
            for route_name, route_path in ROUTES:
                all_issues.extend(
                    check_page(browser, base_url, route_name, route_path, "desktop", 1440, 900, 1, False, False, out_dir)
                )
                all_issues.extend(
                    check_page(browser, base_url, route_name, route_path, "mobile", 390, 844, 2, True, False, out_dir)
                )

            # Spot-check dark mode on home & math post
            all_issues.extend(
                check_page(browser, base_url, "home", "/", "desktop", 1440, 900, 1, False, True, out_dir)
            )
            all_issues.extend(
                check_page(
                    browser,
                    base_url,
                    "post-math-th",
                    "/coding/recommender-system-with-python",
                    "desktop",
                    1440,
                    900,
                    1,
                    False,
                    True,
                    out_dir,
                )
            )
            browser.close()
    finally:
        if dev_proc is not None:
            dev_proc.terminate()
            try:
                dev_proc.wait(timeout=5)
            except subprocess.TimeoutExpired:
                dev_proc.kill()

    if out_dir is not None:
        print(f"\nTemporary screenshots saved in: {out_dir}")
        print("Clean up after review with: npm run check:ui:clean")

    if all_issues:
        print("\nQA ISSUES FOUND:")
        for issue in all_issues:
            print(f"  - {issue}")
        return 1

    print("\nAll automated UI checks passed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
