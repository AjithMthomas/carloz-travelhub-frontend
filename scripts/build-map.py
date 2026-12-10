"""Project Kerala's 14 district boundaries (DataMeet, via geohacker/kerala) into SVG paths.
Usage: python -I scripts/build-map.py <district.geojson> <out.json>"""
import json, math, sys

src, out = sys.argv[1], sys.argv[2]
gj = json.load(open(src, encoding="utf-8"))
LAT0 = math.radians(10.5)
W = 520  # viewBox width; height follows the projection

def proj(lon, lat):
    return lon * math.cos(LAT0), -lat

rings_all = []
for f in gj["features"]:
    g = f["geometry"]
    polys = [g["coordinates"]] if g["type"] == "Polygon" else g["coordinates"]
    for poly in polys:
        for ring in poly:
            rings_all += [proj(*p[:2]) for p in ring]
xs = [p[0] for p in rings_all]; ys = [p[1] for p in rings_all]
minx, maxx, miny, maxy = min(xs), max(xs), min(ys), max(ys)
pad = 8
scale = (W - 2 * pad) / (maxx - minx)
H = round((maxy - miny) * scale + 2 * pad)

def to_px(p):
    return ((p[0] - minx) * scale + pad, (p[1] - miny) * scale + pad)

def dp(points, eps):
    if len(points) < 3:
        return points
    (x1, y1), (x2, y2) = points[0], points[-1]
    dx, dy = x2 - x1, y2 - y1
    norm = math.hypot(dx, dy) or 1e-9
    imax, dmax = 0, 0.0
    for i in range(1, len(points) - 1):
        x0, y0 = points[i]
        d = abs(dy * x0 - dx * y0 + x2 * y1 - y2 * x1) / norm
        if d > dmax:
            imax, dmax = i, d
    if dmax > eps:
        return dp(points[: imax + 1], eps)[:-1] + dp(points[imax:], eps)
    return [points[0], points[-1]]

def area(r):
    return sum(r[i][0] * r[i + 1][1] - r[i + 1][0] * r[i][1] for i in range(len(r) - 1)) / 2

def inside(pt, ring):
    x, y = pt; c = False
    for i in range(len(ring) - 1):
        (x1, y1), (x2, y2) = ring[i], ring[i + 1]
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1:
            c = not c
    return c

def seg_dist(p, a, b):
    (px, py), (ax, ay), (bx, by) = p, a, b
    dx, dy = bx - ax, by - ay
    t = max(0, min(1, ((px - ax) * dx + (py - ay) * dy) / ((dx * dx + dy * dy) or 1e-9)))
    return math.hypot(px - ax - t * dx, py - ay - t * dy)

def label_point(outer, holes):
    # pole of inaccessibility by grid search: the point furthest from every edge
    xs = [p[0] for p in outer]; ys = [p[1] for p in outer]
    best, bd = None, -1
    step = 1.5
    y = min(ys)
    while y < max(ys):
        x = min(xs)
        while x < max(xs):
            if inside((x, y), outer) and not any(inside((x, y), h) for h in holes):
                d = min(seg_dist((x, y), r[i], r[i + 1]) for r in [outer] + holes for i in range(len(r) - 1))
                if d > bd:
                    best, bd = (x, y), d
            x += step
        y += step
    return best, bd

districts = []
for f in gj["features"]:
    name = f["properties"]["DISTRICT"]
    g = f["geometry"]
    polys = [g["coordinates"]] if g["type"] == "Polygon" else g["coordinates"]
    d_parts, outer_big, holes_big, big_a = [], None, [], 0
    for poly in polys:
        px_rings = []
        for ring in poly:
            r = [to_px(proj(*p[:2])) for p in ring]
            # a closed ring starts and ends on one point: split it at the point furthest from the start
            far = max(range(len(r)), key=lambda i: math.hypot(r[i][0] - r[0][0], r[i][1] - r[0][1]))
            s = dp(r[: far + 1], 0.55)[:-1] + dp(r[far:], 0.55)
            if len(s) >= 4:
                px_rings.append(s)
                d_parts.append("M" + "L".join(f"{x:.1f},{y:.1f}" for x, y in s[:-1]) + "Z")
        if px_rings and abs(area(px_rings[0])) > big_a:
            big_a, outer_big, holes_big = abs(area(px_rings[0])), px_rings[0], px_rings[1:]
    (lx, ly), r = label_point(outer_big, holes_big)
    districts.append({"name": name, "d": "".join(d_parts), "lx": round(lx, 1), "ly": round(ly, 1), "r": round(r, 1)})

json.dump({"viewBox": [0, 0, W, H], "source": "DataMeet district boundaries (Census 2011), via github.com/geohacker/kerala",
           "districts": districts}, open(out, "w", encoding="utf-8"), separators=(",", ":"))
print("viewBox", W, H, "bytes", sum(len(d["d"]) for d in districts))
for d in districts:
    print(f'{d["name"]:20s} label {d["lx"]:6.1f},{d["ly"]:6.1f} r={d["r"]}')
