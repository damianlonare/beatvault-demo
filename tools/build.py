"""Build the BeatVault showcase demo from the Stitch exports.

Usage: python3 build.py <site_dir> <out_dir>
"""
import html
import re
import shutil
import subprocess
import sys
from pathlib import Path

SITE = Path(sys.argv[1])
OUT = Path(sys.argv[2])
TW = Path(sys.argv[3])  # folder with tailwindcss@3 installed

# (stitch folder name, output file, menu label, menu group)
PAGES = [
    ("home", "index.html", "Home", "Storefront"),
    ("beats", "beats.html", "Beats catalog", "Storefront"),
    ("item_details", "beat.html", "Beat details & licenses", "Storefront"),
    ("packs", "packs.html", "Sample packs", "Storefront"),
    ("services", "services.html", "Services", "Storefront"),
    ("checkout_payment", "checkout.html", "Checkout", "Storefront"),
    ("order_confirmation_stems_unpacker", "order-confirmation.html", "Order confirmation & stems", "Storefront"),
    ("my_purchases_license_vault", "purchases.html", "Purchases & license vault", "Client area"),
    ("mixing_service_intake_stem_upload", "mixing-intake.html", "Mixing intake & stem upload", "Client area"),
    ("mixing_session_confirmed_engineering_queue", "mixing-queue.html", "Mixing session queue", "Client area"),
    ("custom_beat_commission_producer_collaboration", "custom-beat.html", "Custom beat commission", "Client area"),
    ("mix_audition_revision_feedback", "mix-revisions.html", "Mix audition & revisions", "Client area"),
    ("approve_mix_final_delivery_package_1", "approve-delivery.html", "Approve final delivery", "Client area"),
    ("approve_mix_final_delivery_package_2", "approve-delivery-v2.html", "Approve final delivery (v2)", "Client area"),
    ("upload_release", "upload-release.html", "Upload release", "Studio admin"),
    ("catalog_moderation_rights_governance", "catalog-moderation.html", "Catalog moderation & rights", "Studio admin"),
    ("studio_operations_escrow_command_center", "studio-ops.html", "Studio operations & escrow", "Studio admin"),
    ("__invoices__", "invoices.html", "Invoices & fiscal vault", "Studio admin"),
]

DATA_PATH = {
    "home": "index.html",
    "beats": "beats.html",
    "packs": "packs.html",
    "services": "services.html",
    "cart": "checkout.html",
    "checkout-payment": "checkout.html",
    "commissions": "custom-beat.html",
    "catalog-moderation": "catalog-moderation.html",
    "escrow-studio-ops": "studio-ops.html",
    "studio-operations-&amp;-escrow-command-center": "studio-ops.html",
    "invoices-&amp;-fiscal-vault": "invoices.html",
    "my-purchases-&amp;-license-vault": "purchases.html",
    "approve-mix-&amp;-final-delivery-package": "approve-delivery.html",
    "login": "purchases.html",
    "profile": "purchases.html",
    # producer-roster has no screen: left as "#" so the demo toast explains it
}


def find_source(folder):
    if folder == "__invoices__":
        return next(SITE.glob("912d5305*/code.html"))
    return next(SITE.glob(f"*/stitch_beatvault_producer_marketplace/{folder}/code.html"))


def menu_html(current):
    groups = {}
    for _, out, label, group in PAGES:
        groups.setdefault(group, []).append((out, label))
    parts = []
    for group, items in groups.items():
        parts.append(f'<div class="dmo-grp">{html.escape(group)}</div>')
        for out, label in items:
            cls = ' class="dmo-cur"' if out == current else ""
            parts.append(f'<a href="{out}"{cls}>{html.escape(label)}</a>')
    return "".join(parts)


HEAD_INJECT = Path(__file__).with_name("head.html").read_text()
BODY_TOP = Path(__file__).with_name("banner.html").read_text()
BODY_END = Path(__file__).with_name("tail.html").read_text()


def build():
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir(parents=True)
    for folder, out, label, _ in PAGES:
        src = find_source(folder).read_text(encoding="utf-8")

        # Wire navigation: data-path="x" ... href="#"  ->  href="page.html"
        def wire(m):
            tag = m.group(0)
            dp = re.search(r'data-path="([^"]*)"', tag)
            if dp and dp.group(1) in DATA_PATH:
                tag = tag.replace('href="#"', f'href="{DATA_PATH[dp.group(1)]}"', 1)
            return tag

        src = re.sub(r"<a\b[^>]*>", wire, src)

        # Page title
        src = re.sub(
            r"<title>.*?</title>",
            f"<title>{html.escape(label)} · BeatVault Demo</title>",
            src,
            count=1,
            flags=re.S,
        )

        src = src.replace("</head>", HEAD_INJECT + "</head>", 1)
        banner = BODY_TOP.replace("{{MENU}}", menu_html(out)).replace(
            "{{CURRENT}}", html.escape(label)
        )
        src = re.sub(r"(<body\b[^>]*>)", lambda m: m.group(1) + banner, src, count=1)
        idx = src.rfind("</body>")
        src = src[:idx] + BODY_END + src[idx:]

        # Replace the Tailwind Play CDN with a compiled stylesheet
        cfg = re.search(
            r'<script id="tailwind-config">\s*tailwind\.config\s*=\s*(\{.*?\});?\s*</script>',
            src,
            flags=re.S,
        )
        stem = out[:-5]
        tmp = TW / f"{stem}"
        tmp.mkdir(exist_ok=True)
        (tmp / "page.html").write_text(src, encoding="utf-8")
        (tmp / "tailwind.config.js").write_text(
            f"const c = {cfg.group(1)};\nc.content = [{str(tmp / 'page.html')!r}];\nmodule.exports = c;\n"
        )
        (tmp / "in.css").write_text("@tailwind base;\n@tailwind components;\n@tailwind utilities;\n")
        (OUT / "css").mkdir(exist_ok=True)
        subprocess.run(
            [str(TW / "node_modules/.bin/tailwindcss"), "-c", str(tmp / "tailwind.config.js"),
             "-i", str(tmp / "in.css"), "-o", str(OUT / "css" / f"{stem}.css"), "--minify"],
            check=True, capture_output=True, cwd=TW,
        )
        src = src.replace(cfg.group(0), "", 1)
        src = src.replace(
            '<script src="https://cdn.tailwindcss.com"></script>',
            f'<link rel="stylesheet" href="css/{stem}.css"/>',
            1,
        )
        (OUT / out).write_text(src, encoding="utf-8")
        print("built", out)


build()
