# Contact sheet: python3 sheet.py out.png cols width img1 img2 ...
import sys
from PIL import Image, ImageDraw
out, cols, w = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
files = sys.argv[4:]
ims = []
for f in files:
    im = Image.open(f).convert("RGB")
    ims.append(im.resize((w, int(im.height * w / im.width))))
h = max(i.height for i in ims) + 24
rows = (len(ims) + cols - 1) // cols
sheet = Image.new("RGB", (cols * (w + 16) + 16, rows * (h + 16) + 16), (210, 210, 210))
d = ImageDraw.Draw(sheet)
for k, (im, f) in enumerate(zip(ims, files)):
    x = 16 + (k % cols) * (w + 16); y = 16 + (k // cols) * (h + 16)
    sheet.paste(im, (x, y + 24)); d.text((x, y + 4), f.split("/")[-1], fill=(0, 0, 0))
sheet.save(out)
