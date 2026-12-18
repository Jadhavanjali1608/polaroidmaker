# 📸 Polaroid Maker — Gen-Z Aesthetic Edition ✨

> Turn ordinary moments into timeless keepsakes. A modern Pinterest-inspired photo studio desktop app with vintage instant-camera vibes, Gen-Z photo filters, cute stickers, scrapbook washi frames, and handwritten captions.

Built for **Python College Mini Project** using **Tkinter**, **Pillow (PIL)**, **OpenCV (`cv2`)**, and **NumPy**. Also includes a **clickable interactive prototype** for design presentation!

---

## 🎀 1. Features Overview

### 🎨 Aesthetic Photo Filters (OpenCV & NumPy)
1. ☀️ **Golden Hour** — Warm amber highlights, golden glow, and subtle contrast stretch.
2. 🎞️ **Vintage Film** — Kodak Portra-inspired faded black levels (+22 lift), muted saturation, and organic film grain.
3. 🌸 **Soft Pink** — Delicate blush coquette tones, soft pastel highlights.
4. 🌿 **Sage Dream** — Muted eucalyptus greens, softened warm channels, and matte finish.
5. 🖤 **B&W Classic** — Silver halide film monochrome with high dynamic tonal curve.
6. 🌅 **Retro Sunset** — 80s/90s dual-tone with warm golden highlights and magenta shadow cast.
7. ☁️ **Dreamy Fade** — Soft hazy lifted shadows (+35 offset) and gentle pastel compression.
8. 📷 **Original** — Restores the unedited raw photo.

### 🧸 Cute Stickers & Scrapbook Accents
- **Cute:** 🎀 🧸 💗 ✨ 🐻 🌷 🍰 💌 🍓 🫧
- **Gen-Z:** 💅 🫶 😭 🤍 💋 ⭐ 🪩 🦋 🔥 ⚡
- **Travel:** ✈️ 🌍 ☀️ 🌊 🗺️ 🌴 🐚 📸 🚗 🌅
- **Scrapbook:** 🏷️ 📌 🌸 🌼 🌟 ✂️ 📜 🧵 🧷 🔖 (plus washi tape overlays!)
- **Retro:** 📼 📻 💿 🛹 ✌️ 🕶️ 🎞️ 🌻 ☕ 🎟️
- **Interactive Drag & Drop:** Click any sticker to place, drag anywhere across photo and frame, adjust size, or delete.

### ✍️ Caption Customization & Date Stamps
- **Editable Caption Text:** Up to 42 characters with live counter.
- **Cute Suggestions:** *"little moments 💗"*, *"main character energy ✨"*, *"core memory 🫶"*, *"just us 🎞️"*, *"golden days ☀️"*.
- **Font Styles:** Handwritten (`Caveat` / `Segoe Script`), Classic Serif (`Playfair Display` / `Georgia`), Modern Sans (`Plus Jakarta Sans` / `Segoe UI`).
- **Date Stamp:** Authentic digital camera date stamp (e.g. `23 OCT 2026`) with easy on/off toggle.

### 💅 Gen-Z Editing Features
- **Aesthetic Presets:** Vintage Girl 🌾, Coquette 🎀, Film Diary 🎞️, Sunset Lover 🌅, Soft Life ☁️.
- **Frame Styles:** Classic White, Vintage Cream, Pink Blush, Scrapbook (washi tape + textured border).
- **Photo Adjustments:** Brightness slider (60%–140%), Contrast slider (60%–140%), 90° Left/Right rotation.
- **🎲 Randomize My Vibe:** Automatically picks a harmonious filter, frame, caption, and adjustments!
- **👁️ Before / After:** Press & hold to compare original and edited photo.
- **↺ Reset Everything:** One-click return to defaults.

---

### 🎞️ 12 Aesthetic Photo Collage Frame Gallery (New Feature! 🌷)
1. 🌸 **Pinterest Memories** — Elegant cream frame with 6 masonry photo slots, soft shadows, and delicate floral accents.
2. 🎞️ **Vintage Film Wall** — 5 retro 35mm film prints with film sprocket edges & nostalgic sepia warmth.
3. 🎀 **Coquette Collage** — Blush pink frame with 4 photo slots, satin ribbons, tiny hearts, and delicate bows.
4. 🤎 **Minimal Gallery Wall** — 9 symmetrical square photo slots with modern black or oak frame and wide mat.
5. 💌 **Scrapbook Memories** — Layered overlapping prints, paper textures, washi tape, and cute doodle stickers.
6. 🫶 **Best Friends Forever** — 6 photo slots, friendship heart badges, playful captions, and sweetest memories.
7. 🌅 **Travel Diary** — 5 travel snapshots in a balanced grid with postage stamps and location labels.
8. 🌿 **Soft Sage Collage** — Muted sage-green borders, botanical details, and a natural calming aesthetic.
9. 🖤 **Classic Black Frame** — Sophisticated museum-grade black frame with white mat spacing for 8 photos.
10. ☁️ **Dreamy Polaroid Wall** — Multiple individual tilted Polaroids arranged together with pushpins and handwritten notes.
11. 💗 **Heart Photo Collage** — 9 photos arranged in a heart-inspired mosaic inside a simple outer frame.
12. ✨ **Y2K Memory Board** — Playful retro details, stars, sparkles, and colorful photo arrangements.

**Collage Customization Tools:**
- **Photo Slot Replacer:** Click any slot to upload custom photos or pick from sample photos.
- **Frame Materials:** Natural Oak Wood, Modern Black Gallery, Vintage Cream Mat, Coquette Blush, Scrapbook Kraft.
- **Custom Spacing & Mat:** Interactive gap slider (2px–32px), mat padding slider, corner radius slider.
- **Backdrop Colors:** Warm Ivory, Linen Cream, Blush Rose, Sage Matcha, Oatmeal, Charcoal Slate.
- **Title Plaques:** Customizable collage title, subtitle, font style, and date.
- **Accents:** Floral corners, satin bows, washi tape, and vintage postage stamps.

---

## 🚀 How to Run

### Option A: Run Native Python Desktop Application
Make sure you have Python 3.10+ installed with Pillow, OpenCV, and NumPy:

```bash
# 1. Install dependencies (if not already installed)
pip install -r requirements.txt

# 2. Launch the desktop app
python polaroid_app.py
```

### Option B: Run Interactive Web Prototype
A complete, responsive web prototype matching the desktop UI is ready:

```bash
# Simply double-click index.html or run local server:
python -m http.server 3000
```
Then open `http://localhost:3000` in any web browser!

---

## 🏗️ Project Architecture & Tech Stack

```
poloride maker/
├── polaroid_app.py        # Complete native desktop app (Tkinter, Pillow, OpenCV, NumPy)
├── index.html             # Interactive prototype HTML structure
├── style.css              # Gen-Z aesthetic design system & themes
├── app.js                 # Prototype state machine, filter canvas & sticker drag engine
├── assets/
│   ├── sample_roadtrip.jpg # Sample road trip golden hour photo
│   └── sample_cafe.jpg     # Sample coquette Parisian cafe photo
├── requirements.txt       # Python dependencies
└── README.md              # Project documentation
```

### Technical Workflow
```
[User Image] ──► [OpenCV NumPy Matrix] ──► [Brightness/Contrast Scaling]
                       │
                       ▼
          [Aesthetic Filter Algorithm]
                       │
                       ▼
             [PIL Image Compositor]
           ├── Polaroid Frame Border
           ├── Placed Sticker Overlays
           ├── Caption Text (Custom Font)
           └── Camera Date Stamp
                       │
                       ▼
          [High-Res Export (PNG / JPG)]
```

---

## 🎓 College Viva / Presentation Q&A

**Q1: Why OpenCV and NumPy for photo filters?**  
*Answer:* OpenCV and NumPy represent images as fast multi-dimensional NumPy arrays (`ndarray`), allowing instant vectorized color matrix transformations, LUT grading, and tonal curve adjustments in milliseconds without slow pixel loops.

**Q2: How is the Polaroid frame generated?**  
*Answer:* Using Pillow's `ImageDraw` module. We calculate standard instant camera proportions (e.g. equal top and side margins with an elongated bottom "chin" for captions), draw the frame color, apply border accents, and composite the cropped photo into the viewport.

**Q3: How are stickers rendered and exported?**  
*Answer:* Stickers are stored as normalized coordinates `(x%, y%)`, size, and rotation. During high-resolution export, coordinates are scaled to match the final export canvas (e.g. 800×980) and rendered with font glyphs.
