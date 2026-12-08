"""Rebuild thedevpers.zip from the current project files.

Usage (from the project folder):  npm run zip
Skips node_modules, build output and the zip itself. Files go under a
top-level "thedevpers/" folder, same layout as the original zip.
"""
import os
import sys
import zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "thedevpers.zip")
SKIP_DIRS = {"node_modules", "dist", ".vite", "coverage", ".claude"}
SKIP_FILES = {"thedevpers.zip", "thedevpers.zip.tmp"}

tmp = OUT + ".tmp"
count = 0
with zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as z:
    for folder, dirs, files in os.walk(ROOT):
        dirs[:] = sorted(d for d in dirs if d not in SKIP_DIRS)
        for name in sorted(files):
            if name in SKIP_FILES:
                continue
            full = os.path.join(folder, name)
            rel = os.path.relpath(full, ROOT).replace(os.sep, "/")
            z.write(full, "thedevpers/" + rel)
            count += 1
os.replace(tmp, OUT)
print(f"Updated {OUT} ({count} files, {os.path.getsize(OUT) / 1e6:.1f} MB)")
sys.exit(0)
