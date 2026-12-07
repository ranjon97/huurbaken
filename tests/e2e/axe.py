import os, asyncio, json
from playwright.async_api import async_playwright

LAUNCH = {"args": ["--no-sandbox"]}
if os.environ.get("CHROME_PATH"):
    LAUNCH["executable_path"] = os.environ["CHROME_PATH"]
BASE=os.environ.get("BASE_URL","http://localhost:3100").rstrip("/")
pages=["nl","nl/zo-werkt-het","nl/over-ons","nl/veelgestelde-vragen","nl/contact","nl/privacy","nl/colofon","en","en/how-it-works","en/about","en/faq","en/contact","en/privacy","en/imprint"]
async def main():
    total=0
    async with async_playwright() as p:
        b=await p.chromium.launch(**LAUNCH)
        for w,h in ((390,844),(1440,900)):
            ctx=await b.new_context(viewport={"width":w,"height":h}); page=await ctx.new_page()
            for path in pages:
                await page.goto(f"{BASE}/{path}", wait_until="networkidle")
                await page.add_script_tag(path="node_modules/axe-core/axe.min.js")
                res=await page.evaluate("axe.run(document, {runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa','best-practice']}})")
                for v in res["violations"]:
                    total+=1
                    print(f"[{w}] /{path}: {v['id']} ({v['impact']}) x{len(v['nodes'])} -> {v['nodes'][0]['target']} :: {v['nodes'][0].get('failureSummary','')[:160]!r}")
            await ctx.close()
        await b.close()
    print("axe violations:", total)
asyncio.run(main())
