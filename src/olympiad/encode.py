"""Make the Olympiad video, its cover and its captions from the finished reel.

    python src/olympiad/encode.py REEL.mp4 COVER@2x.png CAPTIONS.srt img/olympiad [PHOTO.jpg]

With a PHOTO, the cover shows that one in place of its own (CROP says which part of it).

The reel's background is #0b1f4d, bluer and lighter than the section it plays in. This moves its
blues round to the site's hue and settles the darkest ones on the site's deep navy (#0e0e33), so
the edges of the video disappear into the page. Gold, skin, white and black are left alone, and so
is the photograph on the cover, which keeps its natural colour. The cover's text sits on exactly
the page's colour.

The reel is BT.601 but is not labelled, so players take it for BT.709 and show its gold a little
orange. It is read as BT.601 here, which brings the gold back to the site's #c9a54c, and the web
version is labelled. Check this if a later reel is exported differently.

Writes film.mp4 (1080 by 1920, under Cloudflare Pages' limit of 25MB a file), cover.avif and
cover.jpg, and captions.vtt. Needs ffmpeg, numpy, and Pillow with AVIF support.
"""
import os
import re
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor

import numpy as np
from PIL import Image

options = [a for a in sys.argv[1:] if a.startswith("--")]
paths = [os.path.abspath(a) for a in sys.argv[1:] if not a.startswith("--")]
reel, cover, captions, out_dir = paths[:4]
photo = paths[4] if len(paths) > 4 else None

DEEP_NAVY = np.array([14, 14, 51])
REEL_NAVY = np.array([11, 31, 77])
CROP = 215                  # the first row used of PHOTO, at its full width
# Rows of the cover, at 2160 by 3840. Above and below the photograph: the flat colour behind the
# text, and the strip with no text in it, where faint lines would stop dead at the cover's edge.
PHOTO_ROWS = (1564, 2821)    # up to the gold line
PARTS = [
    (slice(0, 1561), (11, 31, 77), slice(0, 598)),
    (slice(2823, 3840), (7, 21, 52), slice(3300, 3840)),
]
N = 65                      # steps a side in the colour table
FPS, GOP = 30, 60

M1 = np.array([[.4122214708, .5363325363, .0514459929],
               [.2119034982, .6806995451, .1073969566],
               [.0883024619, .2817188376, .6299787005]])
M2 = np.array([[.2104542553, .7936177850, -.0040720468],
               [1.9779984951, -2.4285922050, .4505937099],
               [.0259040371, .7827717662, -.8086757660]])


def smooth(x, a, b):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def to_oklch(rgb):
    linear = np.where(rgb <= .04045, rgb / 12.92, ((rgb + .055) / 1.055) ** 2.4)
    lab = np.cbrt(linear @ M1.T) @ M2.T
    return lab[:, 0], np.hypot(lab[:, 1], lab[:, 2]), np.degrees(np.arctan2(lab[:, 2], lab[:, 1])) % 360


def to_rgb(L, C, h):
    a, b = C * np.cos(np.radians(h)), C * np.sin(np.radians(h))
    linear = (np.stack([L, a, b], 1) @ np.linalg.inv(M2).T) ** 3 @ np.linalg.inv(M1).T
    linear = np.clip(linear, 0, 1)
    return np.where(linear <= .0031308, linear * 12.92, 1.055 * linear ** (1 / 2.4) - .055)


def correct(rgb):
    L, C, h = to_oklch(rgb)

    # how much of the correction a colour gets: all of it for blues, none for greys and other hues
    blue = smooth(h, 225, 248) * (1 - smooth(h, 285, 305)) * smooth(C, .012, .045)

    # lightness: the reel's navies (0.20 to 0.28) settle around the page's 0.192; from 0.6 up, as it was
    newL = np.interp(L, [0, .15, .205, .257, .28, .36, .48, .60, 1],
                        [0, .15, .182, .192, .205, .300, .455, .60, 1])
    newC = C * np.interp(L, [0, .205, .257, .30, .45, 1], [1, 1.02, .80, .84, 1, 1])
    newh = h + np.interp(L, [0, .35, .60, 1], [14, 14, 9, 6])     # 262 to 277 degrees in the darks

    out = to_rgb(L + blue * (newL - L), C + blue * (newC - C), h + blue * (newh - h))
    out[blue == 0] = rgb[blue == 0]

    # The edges of gold letters are gold mixed with the reel's navy: put the page's navy in the mix
    # instead, or they turn grey. Solid gold is left exactly as it is.
    gold = smooth(h, 68, 80) * (1 - smooth(h, 108, 122)) * smooth(C, .012, .035)
    navy_in_mix = 1 - np.clip((rgb[:, :1] * 255 - REEL_NAVY[0]) / (201 - REEL_NAVY[0]), 0, 1)
    return np.clip(out + gold[:, None] * navy_in_mix * (DEEP_NAVY - REEL_NAVY) / 255, 0, 1)


os.makedirs(out_dir, exist_ok=True)

# ---------- Captions ----------

text = open(captions, encoding="utf-8-sig").read().strip()
text = re.sub(r"(\d\d:\d\d:\d\d),(\d{3})", r"\1.\2", text).replace("'", "\u2019")
with open(os.path.join(out_dir, "captions.vtt"), "w", encoding="utf-8", newline="\n") as f:
    f.write("WEBVTT\n\n" + text + "\n")

# ---------- Cover ----------

picture = np.array(Image.open(cover).convert("RGB"))
for rows, flat, empty in PARTS:
    # The text is flat colours on a flat navy, so the navy can be swapped exactly: how much of it
    # is in each pixel shows in its red, which the navy has almost none of. Gold and white stay put.
    part = picture[rows].astype(float)
    navy = 1 - np.clip((part[..., :1] - flat[0]) / (192 - flat[0]), 0, 1)
    part += navy * (DEEP_NAVY - np.array(flat))
    picture[rows] = np.rint(np.clip(part, 0, 255)).astype(np.uint8)
    picture[empty] = DEEP_NAVY
if photo:
    top, bottom = PHOTO_ROWS
    own = Image.open(photo).convert("RGB")
    height = own.width * (bottom - top) / picture.shape[1]
    own = own.resize((picture.shape[1], bottom - top), Image.LANCZOS, box=(0, CROP, own.width, CROP + height))
    picture[top:bottom] = np.array(own)
im = Image.fromarray(picture).resize((1080, 1920), Image.LANCZOS)
im.save(os.path.join(out_dir, "cover.avif"), "AVIF", quality=75, speed=4, subsampling="4:4:4")
im.save(os.path.join(out_dir, "cover.jpg"), "JPEG", quality=84, optimize=True, progressive=True, subsampling="4:4:4")

# ---------- Video ----------

if "--no-video" in options:
    sys.exit()
with tempfile.TemporaryDirectory() as tmp:
    axis = np.linspace(0, 1, N)
    b, g, r = np.meshgrid(axis, axis, axis, indexing="ij")        # .cube files count red fastest
    table = correct(np.stack([r.ravel(), g.ravel(), b.ravel()], 1))
    with open(os.path.join(tmp, "navy.cube"), "w", newline="\n") as f:
        f.write(f"LUT_3D_SIZE {N}\n")
        f.writelines("%.6f %.6f %.6f\n" % tuple(row) for row in table)
    if "--table" in options:
        sys.exit(os.replace(os.path.join(tmp, "navy.cube"), os.path.join(out_dir, "navy.cube")))
    # Six parts at once, each starting on a keyframe, then joined with the sound
    frames = int(subprocess.check_output(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
                                          "stream=nb_frames", "-of", "csv=p=0", reel], text=True).strip().strip(","))
    size = -(-frames // (6 * GOP)) * GOP
    starts = range(0, frames, size)

    def encode(start):
        subprocess.run([
            "ffmpeg", "-v", "error", "-y", "-ss", str(start / FPS), "-i", reel, "-frames:v", str(size), "-an",
            "-vf", "scale=in_color_matrix=bt601:flags=lanczos+accurate_rnd+full_chroma_int+full_chroma_inp,"
                   "format=gbrp10le,lut3d=navy.cube:interp=tetrahedral,"
                   "scale=out_color_matrix=bt709:out_range=tv:sws_dither=ed:flags=lanczos+accurate_rnd,"
                   "format=yuv420p,setparams=color_primaries=bt709:color_trc=bt709",
            "-c:v", "libx264", "-preset", "medium", "-crf", "26", "-profile:v", "high", "-g", str(GOP),
            "-x264-params", "chroma-qp-offset=-4", "-threads", "3",
            "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", f"{start}.mp4",
        ], check=True, cwd=tmp)

    with ThreadPoolExecutor(6) as pool:
        list(pool.map(encode, starts))
    with open(os.path.join(tmp, "parts.txt"), "w") as f:
        f.writelines(f"file {start}.mp4\n" for start in starts)
    subprocess.run([
        "ffmpeg", "-v", "error", "-y", "-f", "concat", "-i", "parts.txt", "-i", reel, "-map", "0:v", "-map", "1:a",
        "-map_metadata", "-1", "-c:v", "copy", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart",
        os.path.join(out_dir, "film.mp4"),
    ], check=True, cwd=tmp)
