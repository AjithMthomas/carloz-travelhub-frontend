"""Download the chosen Wikimedia Commons photographs at 1920px, write WebP at 640/1280/1920 and the registry.

Usage: python -I scripts/fetch-photos.py <found.json> <cache-dir> <out-dir> <registry.json>

Every file is a licensed stand-in (CC0 / CC BY / CC BY-SA) until the client supplies their own photographs.
"""
import json
import os
import sys
import time
import urllib.request

from PIL import Image

found, cache, out, reg_path = sys.argv[1:5]
FALLBACK = sys.argv[5] if len(sys.argv) > 5 else ""
UA = "CarlozTravelHubSiteBuild/1.0 (static site image build)"

# id: (slug, alt, focus x %, focus y %)
P = {
    "f117081382": ("ashtamudi-chinese-net", "A Chinese fishing net raised over Ashtamudi Lake at sunrise, with palms on the far shore", 38, 55),
    "f18731183": ("alappuzha-lake-palms", "Coconut palms and a passenger boat on a still backwater in Alappuzha", 55, 60),
    "f31338065": ("thamarassery-churam", "Hairpin bends of the Thamarassery ghat road climbing into Wayanad", 50, 50),
    "f151157409": ("houseboat-backwater", "A kettuvallam houseboat on calm backwater, reflected in the water", 45, 55),
    "f98616747": ("kalaripayattu", "Two Kalaripayattu fighters in mid-leap with sword and shield", 50, 45),
    "f60462353": ("kolukkumalai-ridges", "Tea slopes and ridges seen from Kolukkumalai in Idukki", 50, 50),
    "f63271159": ("kasaragod-ananthapura", "Ananthapura Lake Temple standing in its lake in Kasaragod", 50, 50),
    "f145523482": ("kannur-theyyam", "A Theyyam performer in a red headdress with drummers in Kannur", 70, 45),
    "f49815642": ("wayanad-chembra", "The green slopes of Chembra Peak in Wayanad under a blue sky", 50, 50),
    "f69237258": ("kozhikode-halwa", "Blocks of Kozhikode halwa being cut at a sweet shop counter", 50, 50),
    "f143008901": ("malappuram-bharathapuzha", "Birds on the sandbanks of the Bharathapuzha at Thirunavaya, Malappuram", 50, 50),
    "f160336945": ("palakkad-silent-valley", "Forested hills of Silent Valley National Park in Palakkad", 50, 50),
    "f49201849": ("thrissur-athirappilly", "Athirappilly Falls pouring over a wide rock face in Thrissur", 50, 50),
    "f113305554": ("ernakulam-fishing-nets", "Chinese fishing nets on the shore at Fort Kochi", 50, 50),
    "f140478245": ("idukki-vagamon", "Rolling green hills and valleys at Vagamon in Idukki", 50, 50),
    "f142587635": ("kottayam-kumarakom", "Vembanad Lake at Kumarakom with palms along the shore", 50, 50),
    "f177002593": ("alappuzha-snake-boat", "Rowers standing in a chundan vallam snake boat on an Alappuzha backwater", 50, 55),
    "f49801787": ("pathanamthitta-gavi", "Mist over the forest lake at Gavi in Pathanamthitta", 50, 50),
    "f80428735": ("kollam-munroe-island", "A canal between coconut groves on Munroe Island, Kollam", 50, 50),
    "f107223517": ("thiruvananthapuram-padmanabhaswamy", "The gopuram of Sree Padmanabhaswamy Temple reflected in its temple tank", 70, 50),
    "f30187768": ("alappuzha-canal", "A tree-lined canal in Alappuzha with a path beside the water", 50, 50),
    "f77224996": ("theyyam-portrait", "A Theyyam performer in full face paint and a red crown", 50, 35),
    "f151206338": ("wayanad-tea", "Tea bushes covering the hills of Wayanad", 50, 50),
    "f167409323": ("varkala-cliff", "The Varkala cliff and the Arabian Sea at dusk", 40, 50),
    "f149399559": ("thalassery-biryani", "A plate of Thalassery biryani topped with fried onions", 50, 50),
    "f90569251": ("vagamon-meadows", "Open grass meadows at Vagamon with tea below", 50, 50),
    "f49282908": ("kumbalangi-backwater", "Coconut palms reflected in a still backwater at Kumbalangi", 50, 50),
    "f61749051": ("munnar-tea", "Rows of tea bushes and shade trees on a Munnar estate", 50, 50),
    "f21070123": ("bekal-fort", "The sea walls of Bekal Fort above the Arabian Sea", 50, 50),
    "f106259827": ("kathakali", "A Kathakali performer's green pacha make-up and headdress", 50, 40),
    "f136595187": ("sadya", "A sadya served on a banana leaf, with rice, curries, banana and pappadam", 50, 50),
    "f64853331": ("ghat-road", "A road curving through green hills under low cloud", 50, 55),
    "f8253362": ("houseboat-interior", "The lounge inside a Kerala houseboat, with cane chairs and a wooden ceiling", 50, 50),
    "f202266142": ("nalukettu", "A traditional Kerala nalukettu house with a sloping tiled roof", 50, 50),
    "f140407889": ("wayanad-tea-estate", "Tea estate slopes in Wayanad with shade trees", 50, 50),
    "f103743274": ("ayurveda-room", "An Ayurveda treatment room with a wooden massage table", 50, 50),
    "f20644350": ("nehru-trophy", "Snake boats on Punnamada Lake during the Nehru Trophy race", 50, 50),
    "f49537303": ("palms-sunset", "Coconut palms against an orange evening sky", 50, 60),
    "f12057441": ("fish-curry", "Kerala fish curry in a clay pot with curry leaves", 50, 50),
    "f125117596": ("appam-curry", "Lacy appam served with a red curry", 50, 50),
    "f157146940": ("toddy-shop-meal", "A toddy-shop meal of tapioca and spicy fish curry", 50, 50),
    "f19139688": ("thrissur-pooram", "Caparisoned elephants and parasols at Thrissur Pooram", 50, 50),
    "f52466825": ("edakkal-carvings", "Neolithic carvings on the rock wall of Edakkal Caves", 50, 50),
    "f124643611": ("coir-making", "A woman twisting coir fibre into rope", 50, 50),
    "f49618925": ("cardamom-plantation", "A cardamom plantation under forest shade in the hills", 50, 50),
    "f27275521": ("periyar-lake", "Periyar Lake at Thekkady with forested hills", 50, 50),
    "f122709336": ("marari-beach", "Marari beach with casuarina trees along the sand", 50, 50),
}

found_d = {p["id"]: p for p in json.load(open(found, encoding="utf-8"))["photos"]}
os.makedirs(cache, exist_ok=True)
os.makedirs(out, exist_ok=True)
reg = {}
for pid, (slug, alt, fx, fy) in P.items():
    f = found_d[pid]
    src = os.path.join(cache, slug + ".jpg")
    if not os.path.exists(src):
        u = f["url"]
        if f["width"] > 1920:
            pre = "https://upload.wikimedia.org/wikipedia/commons/"
            rest = u[len(pre):]
            u = pre + "thumb/" + rest + "/1920px-" + rest.split("/")[-1]
        req = urllib.request.Request(u, headers={"User-Agent": UA})
        data = None
        for attempt in range(1 if FALLBACK else 3):
            try:
                data = urllib.request.urlopen(req, timeout=90).read()
                break
            except Exception as e:  # noqa: BLE001
                print("retry", slug, e)
                time.sleep(4)
        if data is None:
            # rate-limited: fall back to the largest copy the taste kit already fetched
            import glob
            local = sorted(glob.glob(os.path.join(FALLBACK, f"photo-{pid}*.jpg")), key=os.path.getsize)
            if not local:
                print("FAILED", slug)
                continue
            data = open(local[-1], "rb").read()
            print("fallback", slug, os.path.basename(local[-1]))
        open(src, "wb").write(data)
        time.sleep(0.4)
    im = Image.open(src).convert("RGB")
    W, H = im.size
    files = {}
    for w in (640, 1280, 1920):
        if w > W and w != 640:
            continue
        ww = min(w, W)
        hh = round(H * ww / W)
        name = f"{slug}-{ww}.webp"
        im.resize((ww, hh), Image.LANCZOS).save(os.path.join(out, name), "WEBP", quality=76, method=6)
        files[ww] = name
    reg[slug] = {
        "id": pid, "src": f"/photos/{files[max(files)]}",
        "sizes": {str(k): f"/photos/{v}" for k, v in files.items()},
        "width": W, "height": H, "alt": alt, "focus": f"{fx}% {fy}%",
        "author": f["by"], "licence": f["licence"], "licenceUrl": f.get("licenceUrl", ""),
        "page": f["page"], "title": f["alt"], "source": "Wikimedia Commons",
    }
    print(f"{slug:36s} {W}x{H} {sorted(files)}")
json.dump(reg, open(reg_path, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
