import sys, numpy as np
from PIL import Image, ImageFilter, ImageEnhance, ImageOps, ImageDraw

def autocrop(im, inset=0.035):
    g = np.asarray(im.convert('L').filter(ImageFilter.FIND_EDGES), dtype=float)
    def rng(v):
        v = np.convolve(v, np.ones(15)/15, 'same'); thr = v.max()*0.3
        idx = np.where(v > thr)[0]; return idx[0], idx[-1]
    r0, r1 = rng(g.mean(1)); c0, c1 = rng(g.mean(0))
    w, h = c1-c0, r1-r0
    return im.crop((int(c0+w*inset), int(r0+h*inset), int(c1-w*inset), int(r1-h*inset)))

def kmeans(px, k, iters=14, seed=0):
    rng = np.random.default_rng(seed)
    s = px[rng.choice(len(px), min(25000, len(px)), replace=False)]
    c = s[rng.choice(len(s), k, replace=False)].copy()
    for _ in range(iters):
        lab = ((s[:, None]-c[None])**2).sum(-1).argmin(1)
        for j in range(k):
            m = s[lab == j]
            if len(m): c[j] = m.mean(0)
    return c

TINTS = {
 'ruin':  lambda a, l: 0.25*a + 0.75*np.stack([l*0.92+8, l*0.95+10, l*1.02+16], -1),
 'fire':  lambda a, l: 0.35*a + 0.65*np.stack([np.minimum(255, l*1.5+40), l*0.75, l*0.25], -1),
 'night': lambda a, l: a*np.array([0.55, 0.6, 0.85]) + np.array([0, 4, 22]),
 'dusk':  lambda a, l: a*np.array([0.85, 0.7, 0.95]) + np.array([18, 0, 30]),
 'gold':  lambda a, l: 0.6*a + 0.4*np.stack([np.minimum(255, l*1.2+30), l*1.05+10, l*0.55], -1),
}

def draw_sky_cities(out, w, h):
    # three small Lanna skylines stacked in the sky: gold (ours), grey (ruined), red (fire)
    im = Image.fromarray(out.astype(np.uint8)); d = ImageDraw.Draw(im)
    specs = [(0.18, (236, 200, 90)), (0.50, (150, 156, 170)), (0.82, (240, 80, 40))]
    for cx, col in specs:
        x0 = int(w*cx) - 26; y = int(h*0.16)
        glow = tuple(int(c*0.45) for c in col)
        d.rectangle([x0-2, y-1, x0+54, y+9], fill=glow)
        d.rectangle([x0, y+3, x0+52, y+8], fill=col)                 # wall
        for bx in range(x0, x0+52, 4): d.rectangle([bx, y+1, bx+1, y+3], fill=col)  # battlements
        for off, hh in [(8, 12), (26, 20), (42, 10)]:                   # chedis
            px = x0+off
            d.polygon([(px-5, y+3), (px+5, y+3), (px, y+3-hh)], fill=col)
            d.rectangle([px-6, y+2, px+6, y+4], fill=col)
    return 0.2*out + 0.8*np.asarray(im).astype(float)

def pixelize(src, dst, w=256, h=144, colors=24, scale=5, box=None, center=(0.5, 0.5),
             tint=None, sky_cities=False, sat=1.0, small_dst=None):
    im = autocrop(Image.open(src).convert('RGB'))
    if box:
        W, H = im.size; im = im.crop((int(box[0]*W), int(box[1]*H), int(box[2]*W), int(box[3]*H)))
    im = ImageOps.fit(im, (w*4, h*4), Image.LANCZOS, centering=center)
    im = im.filter(ImageFilter.MedianFilter(5))
    im = ImageEnhance.Color(im).enhance(sat)
    im = ImageEnhance.Contrast(im).enhance(1.12)
    a = np.asarray(im.resize((w, h), Image.BOX)).astype(float)
    if tint:
        l = a @ [0.299, 0.587, 0.114]
        a = np.clip(TINTS[tint](a, l), 0, 255)
    if sky_cities: a = draw_sky_cities(a, w, h)
    pal = kmeans(a.reshape(-1, 3), colors)
    lab = ((a.reshape(-1, 1, 3)-pal[None])**2).sum(-1).argmin(1).reshape(h, w)
    L = lab.copy()                                   # remove lone pixels
    for y in range(1, h-1):
        for x in range(1, w-1):
            nb = np.delete(L[y-1:y+2, x-1:x+2].ravel(), 4)
            if L[y, x] not in nb:
                v, c = np.unique(nb, return_counts=True); lab[y, x] = v[c.argmax()]
    out = pal[lab]
    lum = out @ [0.299, 0.587, 0.114]                # dark outline on strong edges
    e = np.zeros((h, w), bool)
    e[:, 1:] |= (lum[:, :-1]-lum[:, 1:]) > 60
    e[1:, :] |= (lum[:-1, :]-lum[1:, :]) > 60
    out = np.where(e[..., None], out*0.5, out)
    res = Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))
    if small_dst: res.save(small_dst)
    res.resize((w*scale, h*scale), Image.NEAREST).save(dst)
