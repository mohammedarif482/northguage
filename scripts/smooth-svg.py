"""Smooth a pixel-traced SVG path: resample, Gaussian-smooth, drop specks, emit cubic Beziers.

Usage: python3 scripts/smooth-svg.py in.svg out.svg 2.5   (last arg = smoothing strength)
Used for public/northgauge-wordmark.svg and northgauge-hook.svg, which were bitmap traces."""
import math, re, sys

src, dst, sigma = sys.argv[1], sys.argv[2], float(sys.argv[3])
svg = open(src).read()
m = re.search(r'\sd="([^"]+)"', svg)
d = m.group(1)

# Parse absolute M/L/Z (plus any C as endpoints only, there are very few)
tokens = re.findall(r'[MLCZmlcz]|-?\d*\.?\d+(?:e-?\d+)?', d)
subpaths, cur, i, cmd = [], [], 0, None
nums = lambda k: [float(tokens[i + j]) for j in range(k)]
while i < len(tokens):
    t = tokens[i]
    if t in "MLCZmlcz":
        cmd = t; i += 1
        if t in "Zz":
            if cur: subpaths.append(cur); cur = []
        continue
    if cmd == "M":
        if cur: subpaths.append(cur)
        cur = [tuple(nums(2))]; i += 2; cmd = "L"
    elif cmd == "L":
        cur.append(tuple(nums(2))); i += 2
    elif cmd == "C":
        v = nums(6); cur.append((v[4], v[5])); i += 6
    else:
        raise SystemExit(f"unsupported command {cmd}")
if cur: subpaths.append(cur)

def resample(pts, step=1.0):
    pts = pts + [pts[0]]
    out = [pts[0]]; carry = 0.0
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        seg = math.hypot(x1 - x0, y1 - y0)
        if seg == 0: continue
        dist = step - carry
        while dist <= seg:
            f = dist / seg; out.append((x0 + (x1 - x0) * f, y0 + (y1 - y0) * f)); dist += step
        carry = seg - (dist - step)
    return out[:-1] if len(out) > 3 else out

def gauss(pts, s):
    n = len(pts); r = max(1, int(3 * s))
    w = [math.exp(-(k * k) / (2 * s * s)) for k in range(-r, r + 1)]; ws = sum(w)
    return [(sum(w[k + r] * pts[(i + k) % n][0] for k in range(-r, r + 1)) / ws,
             sum(w[k + r] * pts[(i + k) % n][1] for k in range(-r, r + 1)) / ws) for i in range(n)]

def rdp(pts, eps):
    if len(pts) < 3: return pts
    (x0, y0), (x1, y1) = pts[0], pts[-1]
    dx, dy = x1 - x0, y1 - y0; L = math.hypot(dx, dy) or 1e-9
    idx, dmax = 0, 0
    for k in range(1, len(pts) - 1):
        dd = abs(dy * pts[k][0] - dx * pts[k][1] + x1 * y0 - y1 * x0) / L
        if dd > dmax: idx, dmax = k, dd
    if dmax > eps:
        return rdp(pts[:idx + 1], eps)[:-1] + rdp(pts[idx:], eps)
    return [pts[0], pts[-1]]

def to_bezier(p):
    n = len(p); f = lambda v: f"{v:.1f}".rstrip("0").rstrip(".")
    out = [f"M{f(p[0][0])} {f(p[0][1])}"]
    for i in range(n):
        p0, p1, p2, p3 = p[i - 1], p[i], p[(i + 1) % n], p[(i + 2) % n]
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        out.append(f"C{f(c1[0])} {f(c1[1])} {f(c2[0])} {f(c2[1])} {f(p2[0])} {f(p2[1])}")
    return "".join(out) + "Z"

paths, total = [], 0
area = lambda p: abs(sum(p[i][0] * p[i - 1][1] - p[i - 1][0] * p[i][1] for i in range(len(p)))) / 2
dropped = 0
for sp in subpaths:
    if len(sp) < 3 or area(sp) < 12:  # trace specks, not part of any letter
        dropped += 1
        continue
    pts = gauss(resample(sp, 1.0), sigma)
    # split ring at index 0 for RDP, keep it closed
    # Keep it dense (every 3rd 1-unit sample): curves through close points cannot overshoot.
    simp = pts[::5] if len(pts) >= 20 else pts
    total += len(simp)
    paths.append(to_bezier(simp))

new = svg[:m.start(1)] + "".join(paths) + svg[m.end(1):]
open(dst, "w").write(new)
print(f"subpaths {len(subpaths)}, dropped {dropped}, points {total}, bytes {len(new)}")
