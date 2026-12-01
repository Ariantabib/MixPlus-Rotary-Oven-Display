"""Cut AI pictures out of their black background and prepare them for the simulator.

    image-kit/originals/<key>.jpg|png   source picture on pure black (kept on this computer only)
 -> image-kit/cutout/<key>.png          1024 px master, real transparency
 -> assets/ui/<key>.webp                640 px light version, used by the app
 -> assets/ui/pictures.js               list of the pictures the app loads

Run:  python image-kit/make_images.py          (needs: pip install pillow numpy scipy)

Because the background is known to be black, every pixel is  seen = alpha * colour.  So the transparency of
edges and of glowing light is calculated instead of guessed, and black fringes are removed from the colours.
"""
import json
import os
import sys

import numpy as np
from PIL import Image
from scipy import ndimage as nd

KIT = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(KIT)
SRC, CUT, WEB = os.path.join(KIT, 'originals'), os.path.join(KIT, 'cutout'), os.path.join(ROOT, 'assets', 'ui')

GLOW = {'home_lamp_on', 'home_resume', 'pr_keepwarm'}  # orange / yellow light around the subject stays as soft light
GLASS = {'home_lamp_off': 100}                         # grey glass: darker than this value fades to transparent
TRIM = {'pr_dough': 95}                               # remove a thin drawn outline around a bright subject
NO_HOLES = {'home_cook'}                               # its black window belongs to the oven
PAIR = ('home_lamp_off', 'home_lamp_on')               # same bulb size and place, so switching the light does not jump
DARK = 12                                              # background including JPEG noise (0-255)


def disk(r):
    y, x = np.ogrid[-r:r + 1, -r:r + 1]
    return x * x + y * y <= r * r


def smooth(x, a, b):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def background(dark, key):
    """Black connected to the image border, plus real holes (gear centre, open frames...) but not dark details."""
    lab, _ = nd.label(dark)
    edge = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
    bg = np.isin(lab, edge[edge > 0])
    if key not in NO_HOLES:
        inner, n = nd.label(nd.binary_opening(dark & ~bg, disk(5)))
        if n:
            size = nd.sum_labels(np.ones_like(inner), inner, np.arange(1, n + 1))
            holes = np.isin(inner, 1 + np.where(size > 500)[0])
            bg |= nd.binary_propagation(holes, mask=dark)
    return bg


def cut(path, key):
    c = np.asarray(Image.open(path).convert('RGB')).astype(np.float64) / 255
    m = c.max(2) * 255
    solid = ~background(nd.gaussian_filter(m, 0.7) <= DARK, key)
    if key in GLOW:
        sat = (c.max(2) - c.min(2)) / np.maximum(c.max(2), 1e-6)
        warm = (c[..., 0] >= c[..., 1]) & (c[..., 1] >= c[..., 2] - 0.02) & (sat > 0.35)
        lit = nd.binary_opening(solid & ~(warm & (m < 236)), disk(2))
        # drop neutral specks inside the light; keep only real parts
        lab, n = nd.label(lit)
        size = nd.sum_labels(np.ones_like(lab), lab, np.arange(1, n + 1))
        solid = np.isin(lab, 1 + np.where(size > 600)[0])

    if key in TRIM:
        body = nd.binary_opening(solid & (m > TRIM[key]), disk(5))
        solid &= nd.binary_fill_holes(nd.binary_closing(np.pad(body, 20), disk(7)))[20:-20, 20:-20]
    if key in GLASS:
        a_glass = np.where(solid, smooth(nd.gaussian_filter(m, 1.0), 8, GLASS[key]), 0)
        solid &= m > GLASS[key]

    # Hard edges: compare each edge pixel with the clean colour just inside the subject.
    core = nd.binary_erosion(solid, disk(2))
    weight = nd.gaussian_filter(core.astype(float), 1.2)
    inside = np.stack([nd.gaussian_filter(c[..., i] * core, 1.2) for i in range(3)], 2) / np.maximum(weight, 1e-6)[..., None]
    dist, (iy, ix) = nd.distance_transform_edt(~core, return_indices=True)
    near = inside[iy, ix]
    match = np.clip((c * near).sum(2) / np.maximum((near * near).sum(2), 1e-6), 0, 1)
    alpha = np.where(core, 1.0, np.where(dist <= 5, match * smooth(m, 6, 22), 0.0))
    thin = solid & ~nd.binary_dilation(core, disk(4))  # stems, string, fins: too thin to have a core
    alpha = np.where(thin, np.maximum(alpha, smooth(m, 10, 60)), alpha)
    mix = smooth(alpha, 0.35, 0.85)[..., None]
    colour = mix * np.clip(c / np.maximum(alpha, 0.05)[..., None], 0, 1) + (1 - mix) * near
    colour = np.where(thin[..., None], np.clip(c / np.maximum(alpha, 0.25)[..., None], 0, 1), colour)

    if key in GLASS:
        use = a_glass > alpha
        colour = np.where(use[..., None], np.clip(c / np.maximum(a_glass, 0.2)[..., None], 0, 1), colour)
        alpha = np.maximum(alpha, a_glass)
    if key in GLOW:  # light: alpha is its brightness, the colour is the pure light colour
        soft = np.stack([nd.gaussian_filter(c[..., i], 1.0) for i in range(3)], 2)
        strong = smooth(m, 90, 180)[..., None]
        light = strong * c + (1 - strong) * soft  # smooth only the faint part, it has JPEG noise
        a = np.clip((light.max(2) * 255 - 7) / 248, 0, 1)
        pure = np.clip(light / np.maximum(light.max(2), 1e-3)[..., None], 0, 1)
        use = a > alpha
        colour = np.where(use[..., None], np.where(a[..., None] > 0.9, c / np.maximum(a, 0.9)[..., None], pure), colour)
        alpha = np.maximum(alpha, a)
    return np.dstack([np.clip(colour, 0, 1) * alpha[..., None], alpha])  # premultiplied


def bbox(a, t):
    ys, xs = np.where(a > t)
    return xs.min(), ys.min(), xs.max() + 1, ys.max() + 1


def render(pm, n, scale, cx, cy):
    """Place the picture so that point (cx, cy) is the centre of an n x n image. Resizes premultiplied (no fringes)."""
    half = n / scale / 2
    box = (cx - half, cy - half, cx + half, cy + half)
    pad = int(max(0, -min(box), max(box[2] - pm.shape[1], box[3] - pm.shape[0]))) + 2
    big = np.pad(pm, ((pad, pad), (pad, pad), (0, 0)))
    box = tuple(v + pad for v in box)
    out = np.stack([np.asarray(Image.fromarray(big[..., i].astype(np.float32)).resize((n, n), Image.LANCZOS, box)) for i in range(4)], 2)
    out = np.clip(out, 0, 1)
    a = out[..., 3]
    a = np.where(a < 0.006, 0, a)
    rgb = np.clip(out[..., :3] / np.maximum(a, 1e-4)[..., None], 0, 1)
    rgb[a == 0] = 0
    return Image.fromarray((np.dstack([rgb, a]) * 255 + 0.5).astype(np.uint8))


def framing(pm):
    """Same visual size for every picture (wide ones may be longer), as large as possible, glow never cut off.
    Returns (size of the square to show, centre x, centre y)."""
    x0, y0, x1, y1 = bbox(pm[..., 3], 0.5)
    w, h, cx, cy = x1 - x0, y1 - y0, (x0 + x1) / 2, (y0 + y1) / 2
    side = max(max(w, h) / 0.985, (w * h) ** 0.5 / 0.93)
    gx0, gy0, gx1, gy1 = bbox(pm[..., 3], 0.012)
    side = max(side, 2 * max(cx - gx0, gx1 - cx, cy - gy0, gy1 - cy) + 4)
    return side, cx, cy


def bulb(pm):
    """Centre and width of the glass of a bulb: its widest rows in the upper 70% (light rays are thinner than 60 px)."""
    body = nd.binary_opening(nd.binary_fill_holes(pm[..., 3] > 0.6), disk(30))
    x0, y0, x1, y1 = bbox(body, 0.5)
    rows = body[y0:y0 + int((y1 - y0) * 0.7)].sum(1)
    wide = np.where(rows >= rows.max() * 0.995)[0]
    return (x0 + x1) / 2, y0 + wide.mean(), float(rows.max())


def main():
    for d in (CUT, WEB):
        os.makedirs(d, exist_ok=True)
    src = {os.path.splitext(f)[0]: os.path.join(SRC, f) for f in sorted(os.listdir(SRC)) if f.lower().endswith(('.jpg', '.jpeg', '.png', '.webp'))}
    cuts = {k: cut(p, k) for k, p in src.items()}
    frames = {k: framing(pm) for k, pm in cuts.items()}

    if all(k in cuts for k in PAIR):
        info = {k: bulb(cuts[k]) for k in PAIR}
        ref = info[PAIR[0]][2]
        zoom = {k: ref / info[k][2] for k in PAIR}  # makes both glasses equally wide
        ext = []
        for k in PAIR:
            x0, y0, x1, y1 = bbox(cuts[k][..., 3], 0.012)
            gx, gy, _ = info[k]
            ext.append([v * zoom[k] for v in (gx - x0, x1 - gx, gy - y0, y1 - gy)])
        left, right, up, down = np.max(ext, axis=0)
        side = max(2 * left, 2 * right, up + down) / 0.985
        for k in PAIR:
            gx, gy, _ = info[k]
            frames[k] = (side / zoom[k], gx, gy + (down - up) / 2 / zoom[k])

    pictures = {}
    for k, pm in cuts.items():
        side, cx, cy = frames[k]
        render(pm, 1024, 1024 / side, cx, cy).save(os.path.join(CUT, k + '.png'), optimize=True)
        web = os.path.join(WEB, k + '.webp')
        render(pm, 640, 640 / side, cx, cy).save(web, quality=86, alpha_quality=95, method=6)
        pictures[k] = 'assets/ui/%s.webp' % k
        print('%-16s %4d KB webp   %5d KB png' % (k, os.path.getsize(web) // 1024, os.path.getsize(os.path.join(CUT, k + '.png')) // 1024))
    with open(os.path.join(WEB, 'pictures.js'), 'w', encoding='utf-8', newline='\n') as f:
        f.write('/* Made by image-kit/make_images.py: transparent pictures that replace the demo icons (dark theme). */\n'
                '(window.App = window.App || {}).pictures = ' + json.dumps(pictures, indent=2) + ';\n')
    print(len(pictures), 'pictures,', sum(os.path.getsize(os.path.join(WEB, k + '.webp')) for k in pictures) // 1024, 'KB webp in total')


if __name__ == '__main__':
    sys.exit(main())
