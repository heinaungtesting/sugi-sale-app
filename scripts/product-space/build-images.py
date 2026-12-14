#!/usr/bin/env python3
"""Builds the product gallery images and manifest from a folder of product photos.

Usage: python3 scripts/product-space/build-images.py <photo folder>

The folder holds files named ``NN_<export id>_<Japanese name>.jpg`` plus an
``index.txt`` (tab-separated: file, Japanese name, package size, bytes).
Every export id must exist in data/product-space/products.json.

Writes, replacing what was there:
  public/product-images/thumb/<id>.webp   (fits 360x360, gallery grid)
  public/product-images/full/<id>.webp    (fits 720x1440, detail page)
  data/product-space/gallery.json         (order, names, size, image sizes)

Needs Pillow (python3 -m pip install Pillow).
"""
import json
import re
import sys
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[2]
OUT_DIR = ROOT / 'public' / 'product-images'
MANIFEST = ROOT / 'data' / 'product-space' / 'gallery.json'
PRODUCTS = ROOT / 'data' / 'product-space' / 'products.json'
FILE_PATTERN = re.compile(r'^(\d+)_([a-z0-9-]+)_(.+)\.jpe?g$', re.IGNORECASE)
SIZES = {'thumb': (360, 360, 72), 'full': (720, 1440, 80)}


def read_index(folder: Path) -> dict[str, str]:
    """file name -> package size ('' when the index leaves it blank)."""
    sizes: dict[str, str] = {}
    index = folder / 'index.txt'
    if not index.exists():
        return sizes
    for line in index.read_text(encoding='utf-8').splitlines():
        parts = line.split('\t')
        if len(parts) >= 3:
            sizes[parts[0].strip()] = parts[2].strip()
    return sizes


def save(image: Image.Image, target: Path, box: tuple[int, int, int]) -> dict[str, int]:
    width, height, quality = box
    copy = image.copy()
    copy.thumbnail((width, height), Image.Resampling.LANCZOS)
    target.parent.mkdir(parents=True, exist_ok=True)
    copy.save(target, 'WEBP', quality=quality, method=6)
    return {'width': copy.width, 'height': copy.height}


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    folder = Path(sys.argv[1]).resolve()
    products = {item['id']: item for item in json.loads(PRODUCTS.read_text(encoding='utf-8'))}
    package_sizes = read_index(folder)

    entries = []
    for path in sorted(folder.iterdir()):
        if path.is_symlink() or not path.is_file():
            continue
        match = FILE_PATTERN.match(path.name)
        if not match:
            continue
        order, export_id, name_ja = int(match.group(1)), match.group(2), match.group(3)
        product = products.get(export_id)
        if product is None:
            sys.exit(f'{path.name}: "{export_id}" is not in products.json')
        with Image.open(path) as opened:
            image = ImageOps.exif_transpose(opened).convert('RGB')
        images = {kind: save(image, OUT_DIR / kind / f'{export_id}.webp', box) for kind, box in SIZES.items()}
        entries.append({
            'id': export_id,
            'order': order,
            'nameJa': name_ja.strip(),
            'nameEn': product.get('nameEn') or '',
            'category': product.get('cat') or '',
            'size': package_sizes.get(path.name, ''),
            'thumb': images['thumb'],
            'full': images['full'],
        })

    entries.sort(key=lambda entry: entry['order'])
    ids = [entry['id'] for entry in entries]
    if len(set(ids)) != len(ids):
        sys.exit('duplicate export ids in the photo folder')
    MANIFEST.write_text(json.dumps(entries, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'{len(entries)} products written to {MANIFEST.relative_to(ROOT)} and {OUT_DIR.relative_to(ROOT)}/')


if __name__ == '__main__':
    main()
