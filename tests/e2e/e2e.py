import os, asyncio, json, re
from playwright.async_api import async_playwright

LAUNCH = {"args": ["--no-sandbox"]}
if os.environ.get("CHROME_PATH"):
    LAUNCH["executable_path"] = os.environ["CHROME_PATH"]

BASE = os.environ.get("BASE_URL", "http://localhost:3100").rstrip("/")
results = []
def check(name, ok, detail=""):
    results.append((name, bool(ok), detail))
    print(("PASS" if ok else "FAIL"), name, detail)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(**LAUNCH)

        # ---------- form: client validation, then real submit ----------
        ctx = await b.new_context(viewport={"width": 1440, "height": 900})
        page = await ctx.new_page()
        errors = []
        api_calls = []
        page.on("request", lambda r: api_calls.append(r.url) if "/api/lead" in r.url else None)
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        await page.goto(BASE + "/nl", wait_until="networkidle")
        await page.wait_for_timeout(1800)

        await page.click("form button[type=submit]")
        summary = page.locator(".form__summary")
        check("empty submit shows error summary", await summary.is_visible())
        focused_name = await page.evaluate("document.activeElement && document.activeElement.name")
        check("summary names each field", "Naam:" in await summary.inner_text() and "E-mailadres:" in await summary.inner_text())
        check("focus moves to first invalid field (postcode)", focused_name == "postcode", focused_name)
        check("invalid fields flagged aria-invalid", await page.locator("[aria-invalid=true]").count() >= 4)
        check("no API request sent when client validation fails", len(api_calls) == 0, str(api_calls))
        await page.screenshot(path=os.environ.get("SHOT_DIR","screenshots")+"/form-errors-desktop.png", clip={"x":790,"y":90,"width":520,"height":640})

        await page.fill("input[name=postcode]", "1011ab")
        await page.fill("input[name=houseNumber]", "12A")
        await page.fill("input[name=name]", "Test Eigenaar")
        await page.fill("input[name=email]", "test@example.nl")
        await page.click("input[name=consent]")
        async with page.expect_response("**/api/lead") as resp_info:
            await page.click("form button[type=submit]")
        resp = await resp_info.value
        body = await resp.json()
        check("API accepted real submit", resp.status == 200 and body.get("ok") is True, str(resp.status))
        await page.wait_for_selector(".form-success")
        check("success panel shown with title", "Bedankt" in await page.inner_text(".form-success"))
        check("reference code shown", re.search(r"[0-9A-F]{8}", await page.inner_text(".form-success")) is not None)
        check("success panel receives focus", await page.evaluate("document.activeElement.classList.contains('form-success')"))
        await page.wait_for_timeout(1800)
        check("skyline wave class applied", "skyline--wave" in (await page.get_attribute("svg.skyline", "class")))
        fills = await page.evaluate("""() => [...document.querySelectorAll('.skyline__window[data-wave=true]')].map(e => getComputedStyle(e).fill)""")
        lit = sum(1 for f in fills if f == "rgb(244, 194, 31)")
        check("wave windows turned signal yellow", lit == len(fills) and len(fills) > 10, f"{lit}/{len(fills)}")
        await page.evaluate("window.scrollTo(0, 560)")
        await page.wait_for_timeout(300)
        await page.screenshot(path=os.environ.get("SHOT_DIR","screenshots")+"/skyline-after-submit.png")
        check("no console/page errors during form flow", not errors, str(errors))
        await ctx.close()

        # ---------- server-side error surfaces in UI (422 mapped) ----------
        ctx = await b.new_context(viewport={"width": 1440, "height": 900})
        page = await ctx.new_page()
        await page.route("**/api/lead", lambda r: r.fulfill(status=502, content_type="application/json", body=json.dumps({"ok": False, "code": "delivery"})))
        await page.goto(BASE + "/en/contact", wait_until="networkidle")
        await page.wait_for_timeout(1800)
        await page.fill("input[name=postcode]", "1011 AB"); await page.fill("input[name=houseNumber]", "1")
        await page.fill("input[name=name]", "Test Owner"); await page.fill("input[name=email]", "t@example.com")
        await page.click("input[name=consent]"); await page.click("form button[type=submit]")
        await page.wait_for_selector(".form__problem")
        txt = await page.inner_text(".form__problem")
        check("502 shows delivery problem, not a fake success", "couldn’t pass on" in txt and await page.locator(".form-success").count() == 0, txt)
        check("form data kept after failure", await page.input_value("input[name=name]") == "Test Owner")
        await page.unroute("**/api/lead")
        await page.route("**/api/lead", lambda r: r.abort())
        await page.click("form button[type=submit]")
        await page.wait_for_selector(".form__problem")
        check("network failure message", "No connection" in await page.inner_text(".form__problem"))
        await ctx.close()

        # ---------- language switch + cookie + root redirect ----------
        ctx = await b.new_context(viewport={"width": 1440, "height": 900}, locale="nl-NL")
        page = await ctx.new_page()
        await page.goto(BASE + "/nl/over-ons", wait_until="networkidle")
        await page.click(".lang__link[hreflang=en]")
        await page.wait_for_url("**/en/about")
        check("switch keeps you on the same page (nl/over-ons -> en/about)", page.url.endswith("/en/about"))
        check("html lang updated", await page.get_attribute("html", "lang") == "en")
        check("h1 translated", "About Huurbaken" in await page.inner_text("h1"))
        cookies = {c["name"]: c["value"] for c in await ctx.cookies()}
        check("language cookie stored", cookies.get("NEXT_LOCALE") == "en", str(cookies))
        await page.goto(BASE + "/", wait_until="networkidle")
        check("root now remembers English despite nl browser", page.url.endswith("/en"), page.url)
        check("current language marked aria-current", await page.get_attribute(".lang__link[hreflang=en]", "aria-current") == "true")
        await ctx.close()

        # ---------- mobile menu ----------
        ctx = await b.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
        page = await ctx.new_page()
        await page.goto(BASE + "/en", wait_until="networkidle")
        check("desktop nav hidden on phone", not await page.locator(".nav__list").is_visible())
        await page.tap(".menu-button")
        check("menu opens", await page.locator(".nav__list").is_visible() and await page.get_attribute(".menu-button", "aria-expanded") == "true")
        await page.screenshot(path=os.environ.get("SHOT_DIR","screenshots")+"/mobile-menu-open.png")
        await page.keyboard.press("Escape")
        check("Escape closes menu", not await page.locator(".nav__list").is_visible())
        await page.tap(".menu-button"); await page.tap(".nav__link >> text=FAQ")
        await page.wait_for_url("**/en/faq")
        check("menu closes after navigating", not await page.locator(".nav__list").is_visible())
        await ctx.close()

        # ---------- keyboard: skip link + visible focus ----------
        ctx = await b.new_context(viewport={"width": 1440, "height": 900})
        page = await ctx.new_page()
        await page.goto(BASE + "/en", wait_until="networkidle")
        await page.keyboard.press("Tab")
        check("first Tab stop is skip link", await page.evaluate("document.activeElement.className") == "skip-link")
        await page.keyboard.press("Enter")
        check("skip link moves focus to main", await page.evaluate("document.activeElement.id") == "content")
        for _ in range(3): await page.keyboard.press("Tab")
        await page.screenshot(path=os.environ.get("SHOT_DIR","screenshots")+"/focus-ring.png", clip={"x":0,"y":0,"width":1440,"height":120})
        await ctx.close()

        # ---------- no horizontal overflow on any page/viewport ----------
        pages = ["nl","nl/zo-werkt-het","nl/over-ons","nl/veelgestelde-vragen","nl/contact","nl/privacy","nl/colofon","en","en/how-it-works","en/about","en/faq","en/contact","en/privacy","en/imprint"]
        bad = []
        for w, h in ((360, 740), (390, 844), (820, 1100), (1440, 900)):
            ctx = await b.new_context(viewport={"width": w, "height": h})
            page = await ctx.new_page()
            for path in pages:
                await page.goto(f"{BASE}/{path}", wait_until="load")
                sw = await page.evaluate("document.documentElement.scrollWidth")
                if sw > w: bad.append(f"{path}@{w}: scrollWidth {sw}")
            await ctx.close()
        check(f"no horizontal overflow ({len(pages)} pages x 4 widths)", not bad, "; ".join(bad))
        await b.close()

    failed = [r for r in results if not r[1]]
    print(f"\n{len(results)-len(failed)}/{len(results)} checks passed")
    raise SystemExit(1 if failed else 0)
asyncio.run(main())
