"""
Polaroid Maker & Aesthetic Collage Frames 📸✨
Python Mini Project: Tkinter · Pillow · OpenCV · NumPy
Author: College Mini Project Team
Description: A desktop application for creating aesthetic vintage Polaroids
and personalized multi-photo collage frame gallery with Gen-Z photo filters,
cute sticker overlays, scrapbook frames, and custom captions.
"""

import os
import sys
import math
import random
import tkinter as tk
from tkinter import ttk, filedialog, messagebox
import cv2
import numpy as np
from PIL import Image, ImageTk, ImageDraw, ImageFont, ImageFilter, ImageOps


# =====================================================================
# THEME PALETTE & CONSTANTS
# =====================================================================
PALETTE = {
    "bg_app": "#FAF7F2",          # Warm vintage cream
    "bg_surface": "#FFFFFF",      # Pure white cards
    "bg_surface_soft": "#F5EFE6", # Soft tinted cream
    "bg_tint": "#ECE4D8",         # Border accent
    "border": "#E2DACD",          # Outline border
    "text_main": "#2D231E",       # Deep espresso brown
    "text_muted": "#6E6056",      # Warm gray
    "text_light": "#9E9084",      # Light caption text
    "btn_primary": "#2D231E",     # Espresso CTA button
    "btn_primary_fg": "#FAF7F2",  # White/Cream text
    "accent_blush": "#F7D6D8",    # Blush pink
    "accent_sage": "#D5DDD3",     # Sage green
    "accent_lavender": "#E8E0F0", # Soft lavender
    "frame_classic": "#FFFFFF",
    "frame_cream": "#F8F4EA",
    "frame_pink": "#FDF0F3",
    "frame_scrapbook": "#FBF7EE",
}

FONT_FAMILY = "Segoe UI"
FONT_TITLE = ("Segoe UI", 16, "bold")
FONT_HEADING = ("Segoe UI", 12, "bold")
FONT_BODY = ("Segoe UI", 10)
FONT_SM = ("Segoe UI", 9)
FONT_CAPTION_SCRIPT = ("Segoe Script", 16, "bold")
FONT_CAPTION_SERIF = ("Georgia", 14, "italic")
FONT_CAPTION_SANS = ("Segoe UI", 12, "bold")

STICKER_PRESETS = {
    "Cute 🎀": ["🎀", "🧸", "💗", "✨", "🐻", "🌷", "🍰", "💌", "🍓", "🫧"],
    "Gen-Z 💅": ["💅", "🫶", "😭", "🤍", "💋", "⭐", "🪩", "🦋", "🔥", "⚡"],
    "Travel ✈️": ["✈️", "🌍", "☀️", "🌊", "🗺️", "🌴", "🐚", "📸", "🚗", "🌅"],
    "Scrapbook ✂️": ["🏷️", "📌", "🌸", "🌼", "🌟", "✂️", "📜", "🧵", "🧷", "🔖"],
    "Retro 📼": ["📼", "📻", "💿", "🛹", "✌️", "🕶️", "🎞️", "🌻", "☕", "🎟️"]
}

CAPTION_SUGGESTIONS = [
    "the long way home — '24",
    "little moments 💗",
    "main character energy ✨",
    "core memory 🫶",
    "just us 🎞️",
    "golden days ☀️",
    "wish you were here 💌",
    "soft life & sweet tea ☁️",
    "pov: purest happiness 🌷",
    "simple moments. made to last."
]

COLLAGE_TEMPLATES_PY = [
    {
        "id": "pinterest-memories", "name": "🌸 Pinterest Memories", "slots": 6,
        "mat": "natural-oak", "bg": "#FAF7F2", "title": "Our Favorite Moments", "sub": "PINTEREST MEMORIES • 2026",
        "boxes": [(0.05, 0.05, 0.42, 0.42), (0.53, 0.05, 0.42, 0.26), (0.53, 0.35, 0.42, 0.32),
                  (0.05, 0.51, 0.42, 0.28), (0.05, 0.83, 0.42, 0.12), (0.53, 0.71, 0.42, 0.24)]
    },
    {
        "id": "vintage-film-wall", "name": "🎞️ Vintage Film Wall", "slots": 5,
        "mat": "scrapbook-kraft", "bg": "#F4EFE6", "title": "35mm Film Archives", "sub": "KODAK PORTRA • FILM DIARY",
        "boxes": [(0.06, 0.06, 0.41, 0.38), (0.53, 0.06, 0.41, 0.38),
                  (0.06, 0.48, 0.26, 0.36), (0.37, 0.48, 0.26, 0.36), (0.68, 0.48, 0.26, 0.36)]
    },
    {
        "id": "coquette-collage", "name": "🎀 Coquette Collage", "slots": 4,
        "mat": "coquette-blush", "bg": "#FCEEF1", "title": "pure sweetness 🎀", "sub": "LITTLE TREASURES • WITH LOVE",
        "boxes": [(0.08, 0.08, 0.38, 0.38), (0.54, 0.08, 0.38, 0.38),
                  (0.08, 0.50, 0.38, 0.38), (0.54, 0.50, 0.38, 0.38)]
    },
    {
        "id": "minimal-gallery", "name": "🤎 Minimal Gallery Wall", "slots": 9,
        "mat": "modern-black", "bg": "#FFFFFF", "title": "The Quiet Collection", "sub": "STUDIO GALLERY • NO. 09",
        "boxes": [(0.06, 0.06, 0.26, 0.26), (0.37, 0.06, 0.26, 0.26), (0.68, 0.06, 0.26, 0.26),
                  (0.06, 0.35, 0.26, 0.26), (0.37, 0.35, 0.26, 0.26), (0.68, 0.35, 0.26, 0.26),
                  (0.06, 0.64, 0.26, 0.26), (0.37, 0.64, 0.26, 0.26), (0.68, 0.64, 0.26, 0.26)]
    },
    {
        "id": "scrapbook-memories", "name": "💌 Scrapbook Memories", "slots": 5,
        "mat": "scrapbook-kraft", "bg": "#FAF7EE", "title": "our scrapbook diary", "sub": "TORN EDGES & WASHI TAPE",
        "boxes": [(0.08, 0.06, 0.48, 0.42), (0.52, 0.12, 0.40, 0.36),
                  (0.06, 0.52, 0.38, 0.36), (0.48, 0.52, 0.46, 0.38), (0.26, 0.40, 0.48, 0.24)]
    },
    {
        "id": "bff-forever", "name": "🫶 Best Friends Forever", "slots": 6,
        "mat": "coquette-blush", "bg": "#FDF4F6", "title": "partners in crime 🫶", "sub": "BEST FRIENDS FOREVER • '26",
        "boxes": [(0.06, 0.06, 0.41, 0.36), (0.53, 0.06, 0.41, 0.36),
                  (0.06, 0.46, 0.26, 0.38), (0.37, 0.46, 0.26, 0.38), (0.68, 0.46, 0.26, 0.38),
                  (0.20, 0.88, 0.60, 0.08)]
    },
    {
        "id": "travel-diary", "name": "🌅 Travel Diary", "slots": 5,
        "mat": "natural-oak", "bg": "#F4EFE6", "title": "wanderlust days ✈️", "sub": "PASSPORT TO PARADISE • 2026",
        "boxes": [(0.06, 0.06, 0.56, 0.46), (0.66, 0.06, 0.28, 0.46),
                  (0.06, 0.56, 0.26, 0.34), (0.36, 0.56, 0.26, 0.34), (0.66, 0.56, 0.28, 0.34)]
    },
    {
        "id": "soft-sage", "name": "🌿 Soft Sage Collage", "slots": 6,
        "mat": "vintage-cream", "bg": "#EBF2EB", "title": "Botanical Calm 🌿", "sub": "EARTH & LIGHT • NO. 04",
        "boxes": [(0.06, 0.06, 0.41, 0.26), (0.53, 0.06, 0.41, 0.26),
                  (0.06, 0.36, 0.41, 0.26), (0.53, 0.36, 0.41, 0.26),
                  (0.06, 0.66, 0.41, 0.26), (0.53, 0.66, 0.41, 0.26)]
    },
    {
        "id": "classic-black", "name": "🖤 Classic Black Frame", "slots": 8,
        "mat": "modern-black", "bg": "#FFFFFF", "title": "Monochrome & Light", "sub": "FINE ART EXHIBITION • 2026",
        "boxes": [(0.06, 0.06, 0.41, 0.40), (0.53, 0.06, 0.18, 0.18), (0.76, 0.06, 0.18, 0.18),
                  (0.53, 0.28, 0.18, 0.18), (0.76, 0.28, 0.18, 0.18),
                  (0.06, 0.52, 0.26, 0.36), (0.37, 0.52, 0.26, 0.36), (0.68, 0.52, 0.26, 0.36)]
    },
    {
        "id": "dreamy-polaroids", "name": "☁️ Dreamy Polaroid Wall", "slots": 6,
        "mat": "vintage-cream", "bg": "#F8F5EE", "title": "our instant memories", "sub": "CAUGHT ON FILM • 2026",
        "boxes": [(0.06, 0.06, 0.38, 0.38), (0.54, 0.06, 0.38, 0.38),
                  (0.06, 0.48, 0.38, 0.38), (0.54, 0.48, 0.38, 0.38),
                  (0.18, 0.32, 0.30, 0.28), (0.52, 0.32, 0.30, 0.28)]
    },
    {
        "id": "heart-collage", "name": "💗 Heart Photo Collage", "slots": 9,
        "mat": "coquette-blush", "bg": "#FAF4F6", "title": "from the heart 💗", "sub": "SURROUNDED BY LOVE • '26",
        "boxes": [(0.22, 0.06, 0.24, 0.24), (0.54, 0.06, 0.24, 0.24),
                  (0.06, 0.34, 0.24, 0.24), (0.38, 0.34, 0.24, 0.24), (0.70, 0.34, 0.24, 0.24),
                  (0.22, 0.62, 0.24, 0.24), (0.54, 0.62, 0.24, 0.24),
                  (0.38, 0.76, 0.24, 0.18), (0.38, 0.20, 0.24, 0.10)]
    },
    {
        "id": "y2k-memory", "name": "✨ Y2K Memory Board", "slots": 5,
        "mat": "vintage-cream", "bg": "#F0EAF8", "title": "main character energy ✨", "sub": "Y2K DIGITAL MEMORIES",
        "boxes": [(0.06, 0.06, 0.46, 0.44), (0.56, 0.08, 0.38, 0.36),
                  (0.06, 0.54, 0.38, 0.38), (0.48, 0.48, 0.46, 0.44), (0.30, 0.36, 0.40, 0.26)]
    }
]


# =====================================================================
# OPENCV & NUMPY FILTER ENGINE
# =====================================================================
class FilterEngine:
    @staticmethod
    def bgr_to_rgb(bgr_img):
        return cv2.cvtColor(bgr_img, cv2.COLOR_BGR2RGB)

    @staticmethod
    def rgb_to_bgr(rgb_img):
        return cv2.cvtColor(rgb_img, cv2.COLOR_RGB2BGR)

    @staticmethod
    def apply_brightness_contrast(img_rgb, brightness=100, contrast=100):
        alpha = contrast / 100.0
        beta = (brightness - 100) * 1.2
        return cv2.convertScaleAbs(img_rgb, alpha=alpha, beta=beta)

    @staticmethod
    def apply_filter(img_rgb, filter_name, intensity_pct=100):
        if filter_name == "original":
            return img_rgb.copy()

        img_float = img_rgb.astype(np.float32)
        r = img_float[:, :, 0]
        g = img_float[:, :, 1]
        b = img_float[:, :, 2]

        factor = intensity_pct / 100.0

        if filter_name == "golden-hour":
            new_r = r * 1.14 + 18
            new_g = g * 1.05 + 10
            new_b = b * 0.88 - 5
        elif filter_name == "vintage-film":
            luma = 0.299 * r + 0.587 * g + 0.114 * b
            new_r = (r * 0.85 + luma * 0.15) * 1.06 + 22
            new_g = (g * 0.85 + luma * 0.15) * 1.02 + 18
            new_b = (b * 0.85 + luma * 0.15) * 0.92 + 16
            grain = np.random.normal(0, 5, r.shape)
            new_r += grain; new_g += grain; new_b += grain
        elif filter_name == "soft-pink":
            new_r = r * 1.12 + 20
            new_g = g * 0.96 + 8
            new_b = b * 1.04 + 14
        elif filter_name == "sage-dream":
            new_r = r * 0.90 + 10
            new_g = g * 1.08 + 18
            new_b = b * 0.94 + 12
        elif filter_name == "bw-classic":
            luma = 0.299 * r + 0.587 * g + 0.114 * b
            tone = np.where(luma > 128, luma * 1.06, luma * 0.94)
            new_r = tone; new_g = tone; new_b = tone
        elif filter_name == "retro-sunset":
            new_r = r * 1.20 + 24
            new_g = g * 0.92 + 6
            new_b = b * 0.98 + 18
        elif filter_name == "dreamy-fade":
            new_r = r * 0.84 + 40
            new_g = g * 0.84 + 38
            new_b = b * 0.82 + 36
        else:
            return img_rgb.copy()

        out_r = np.clip(r + (new_r - r) * factor, 0, 255)
        out_g = np.clip(g + (new_g - g) * factor, 0, 255)
        out_b = np.clip(b + (new_b - b) * factor, 0, 255)

        return np.stack([out_r, out_g, out_b], axis=-1).astype(np.uint8)


# =====================================================================
# POLAROID & COLLAGE STUDIO TKINTER APP
# =====================================================================
class PolaroidApp(tk.Tk):
    def __init__(self):
        super().__init__()
        self.title("Polaroid Maker & Aesthetic Collage Frames 📸✨")
        self.geometry("1300x840")
        self.minsize(1050, 720)
        self.configure(bg=PALETTE["bg_app"])

        # Studio Mode: 'polaroid' or 'collage'
        self.studio_mode = "polaroid"

        # Polaroid State Variables
        self.raw_pil_image = None
        self.raw_cv_image = None
        self.active_filter = "original"
        self.filter_intensity = 100
        self.brightness = 100
        self.contrast = 100
        self.rotation_angle = 0
        self.frame_style = "frame_classic"
        self.caption_text = tk.StringVar(value="the long way home — '24")
        self.show_date = tk.BooleanVar(value=True)
        self.date_text = tk.StringVar(value="23 OCT 2026")
        self.stickers = []
        self.selected_sticker_idx = None
        self.dragging_sticker = None
        self.drag_start_x = 0
        self.drag_start_y = 0

        # Collage State Variables
        self.active_collage_idx = 0
        self.collage_slot_images = {}
        self.collage_gap = tk.IntVar(value=12)
        self.collage_mat = tk.StringVar(value="natural-oak")
        self.collage_title = tk.StringVar(value="Our Favorite Moments")
        self.collage_sub = tk.StringVar(value="PINTEREST MEMORIES • 2026")
        self.collage_bg = "#FAF7F2"

        # Cache sample images
        self.sample_photos = []
        self._load_sample_photos_catalog()

        # Styles
        self._setup_styles()

        # Build UI
        self._build_top_bar()
        self._build_containers()
        self._build_bottom_bar()

        # Load initial photo
        if self.sample_photos:
            self.load_image_from_file(self.sample_photos[0])
            self._fill_collage_sample_slots()
        else:
            self._create_placeholder_image()

    def _load_sample_photos_catalog(self):
        assets_dir = os.path.join(os.path.dirname(__file__), "assets")
        if os.path.exists(assets_dir):
            for fname in ["sample_roadtrip.jpg", "sample_cafe.jpg", "sample_friends.jpg", "sample_sunset.jpg", "sample_flower.jpg"]:
                p = os.path.join(assets_dir, fname)
                if os.path.exists(p):
                    self.sample_photos.append(p)

    def _fill_collage_sample_slots(self):
        for i in range(12):
            if self.sample_photos:
                p = self.sample_photos[i % len(self.sample_photos)]
                self.collage_slot_images[i] = Image.open(p).convert("RGB")

    def _setup_styles(self):
        style = ttk.Style(self)
        style.theme_use("clam")

        style.configure(".", background=PALETTE["bg_app"], foreground=PALETTE["text_main"], font=FONT_BODY)
        style.configure("TFrame", background=PALETTE["bg_app"])
        style.configure("Surface.TFrame", background=PALETTE["bg_surface"])
        style.configure("Card.TFrame", background=PALETTE["bg_surface_soft"], relief="flat")

        style.configure("Primary.TButton",
                        background=PALETTE["btn_primary"],
                        foreground=PALETTE["btn_primary_fg"],
                        font=("Segoe UI", 10, "bold"),
                        padding=8, relief="flat")
        style.map("Primary.TButton", background=[("active", "#453730")])

        style.configure("Secondary.TButton",
                        background=PALETTE["bg_surface"],
                        foreground=PALETTE["text_main"],
                        font=("Segoe UI", 9, "bold"),
                        padding=6, relief="flat")
        style.map("Secondary.TButton", background=[("active", PALETTE["bg_tint"])])

        style.configure("Mode.TButton",
                        background=PALETTE["bg_surface"],
                        foreground=PALETTE["text_main"],
                        font=("Segoe UI", 10, "bold"),
                        padding=7)
        style.map("Mode.TButton", background=[("active", PALETTE["bg_surface_soft"])])

    def _build_top_bar(self):
        top_bar = tk.Frame(self, bg=PALETTE["bg_surface"], height=60, bd=1, relief="solid")
        top_bar.pack(side="top", fill="x")

        # Brand
        brand_frame = tk.Frame(top_bar, bg=PALETTE["bg_surface"])
        brand_frame.pack(side="left", padx=20, pady=10)

        lbl_logo = tk.Label(brand_frame, text="📸", font=("Segoe UI Emoji", 18), bg=PALETTE["bg_surface"])
        lbl_logo.pack(side="left", padx=(0, 8))

        lbl_title = tk.Label(brand_frame, text="Polaroid Studio", font=FONT_TITLE, bg=PALETTE["bg_surface"], fg=PALETTE["text_main"])
        lbl_title.pack(side="left")

        # Studio Mode Toggle Buttons
        mode_frame = tk.Frame(top_bar, bg=PALETTE["bg_surface_soft"], bd=1, relief="solid")
        mode_frame.pack(side="left", padx=30, pady=10)

        self.btn_mode_polaroid = tk.Button(mode_frame, text="📸 Single Polaroid", font=("Segoe UI", 10, "bold"),
                                           bg=PALETTE["btn_primary"], fg="#FFFFFF", relief="flat", padx=14, pady=4,
                                           command=lambda: self.switch_mode("polaroid"))
        self.btn_mode_polaroid.pack(side="left")

        self.btn_mode_collage = tk.Button(mode_frame, text="🎞️ Collage Frames 🌷", font=("Segoe UI", 10, "bold"),
                                          bg=PALETTE["bg_surface_soft"], fg=PALETTE["text_main"], relief="flat", padx=14, pady=4,
                                          command=lambda: self.switch_mode("collage"))
        self.btn_mode_collage.pack(side="left")

        # Top Right Actions
        actions_frame = tk.Frame(top_bar, bg=PALETTE["bg_surface"])
        actions_frame.pack(side="right", padx=20, pady=10)

        btn_sample = ttk.Button(actions_frame, text="Try Sample ✨", style="Secondary.TButton", command=self.load_sample)
        btn_sample.pack(side="left", padx=6)

        btn_upload = ttk.Button(actions_frame, text="📁 Choose Photo", style="Secondary.TButton", command=self.open_file_dialog)
        btn_upload.pack(side="left", padx=6)

        btn_export = ttk.Button(actions_frame, text="💾 Save Output", style="Primary.TButton", command=self.export_current)
        btn_export.pack(side="left", padx=6)

    def _build_containers(self):
        # 1. Single Polaroid Container
        self.polaroid_container = tk.Frame(self, bg=PALETTE["bg_app"])
        self.polaroid_container.pack(fill="both", expand=True)

        self._build_polaroid_ui(self.polaroid_container)

        # 2. Collage Frame Container
        self.collage_container = tk.Frame(self, bg=PALETTE["bg_app"])
        self._build_collage_ui(self.collage_container)

    def switch_mode(self, mode):
        self.studio_mode = mode
        if mode == "polaroid":
            self.collage_container.pack_forget()
            self.polaroid_container.pack(fill="both", expand=True)
            self.btn_mode_polaroid.config(bg=PALETTE["btn_primary"], fg="#FFFFFF")
            self.btn_mode_collage.config(bg=PALETTE["bg_surface_soft"], fg=PALETTE["text_main"])
            self.update_polaroid_display()
        else:
            self.polaroid_container.pack_forget()
            self.collage_container.pack(fill="both", expand=True)
            self.btn_mode_collage.config(bg=PALETTE["btn_primary"], fg="#FFFFFF")
            self.btn_mode_polaroid.config(bg=PALETTE["bg_surface_soft"], fg=PALETTE["text_main"])
            self.update_collage_display()

    # -----------------------------------------------------------------
    # POLAROID UI BUILDER
    # -----------------------------------------------------------------
    def _build_polaroid_ui(self, parent):
        left_panel = tk.Frame(parent, bg=PALETTE["bg_surface"], width=320, bd=1, relief="solid")
        left_panel.pack(side="left", fill="y")
        left_panel.pack_propagate(False)

        center_panel = tk.Frame(parent, bg=PALETTE["bg_surface_soft"])
        center_panel.pack(side="left", fill="both", expand=True)

        right_panel = tk.Frame(parent, bg=PALETTE["bg_surface"], width=290, bd=1, relief="solid")
        right_panel.pack(side="right", fill="y")
        right_panel.pack_propagate(False)

        # Tabs on Left
        nb = ttk.Notebook(left_panel)
        nb.pack(fill="both", expand=True, padx=6, pady=6)

        tab_filters = tk.Frame(nb, bg=PALETTE["bg_surface"])
        nb.add(tab_filters, text="🎨 Filters")
        self._build_polaroid_filters_tab(tab_filters)

        tab_stickers = tk.Frame(nb, bg=PALETTE["bg_surface"])
        nb.add(tab_stickers, text="🧸 Stickers")
        self._build_polaroid_stickers_tab(tab_stickers)

        tab_caption = tk.Frame(nb, bg=PALETTE["bg_surface"])
        nb.add(tab_caption, text="✍️ Caption")
        self._build_polaroid_caption_tab(tab_caption)

        # Canvas in Center
        self.polaroid_canvas = tk.Canvas(center_panel, bg=PALETTE["bg_surface_soft"], highlightthickness=0)
        self.polaroid_canvas.pack(fill="both", expand=True, padx=20, pady=20)
        self.polaroid_canvas.bind("<Button-1>", self._on_polaroid_click)
        self.polaroid_canvas.bind("<B1-Motion>", self._on_polaroid_drag)
        self.polaroid_canvas.bind("<ButtonRelease-1>", self._on_polaroid_release)

        # Right Panel Adjustments
        self._build_polaroid_right_panel(right_panel)

    def _build_polaroid_filters_tab(self, parent):
        tk.Label(parent, text="Aesthetic Photo Filters", font=FONT_HEADING, bg=PALETTE["bg_surface"]).pack(anchor="w", padx=10, pady=(10, 4))

        filters_list = [
            ("📷 Original", "original"), ("☀️ Golden Hour", "golden-hour"),
            ("🎞️ Vintage Film", "vintage-film"), ("🌸 Soft Pink", "soft-pink"),
            ("🌿 Sage Dream", "sage-dream"), ("🖤 B&W Classic", "bw-classic"),
            ("🌅 Retro Sunset", "retro-sunset"), ("☁️ Dreamy Fade", "dreamy-fade")
        ]

        grid = tk.Frame(parent, bg=PALETTE["bg_surface"])
        grid.pack(fill="x", padx=10, pady=4)

        for i, (name, k) in enumerate(filters_list):
            r = i // 2; c = i % 2
            b = tk.Button(grid, text=name, font=("Segoe UI", 9, "bold"), bg=PALETTE["bg_surface_soft"],
                          relief="groove", padx=4, pady=6, command=lambda key=k: self.set_polaroid_filter(key))
            b.grid(row=r, column=c, sticky="ew", padx=3, pady=3)
            grid.columnconfigure(c, weight=1)

        tk.Label(parent, text="Filter Intensity:", font=FONT_SM, bg=PALETTE["bg_surface"]).pack(anchor="w", padx=10, pady=(12, 2))
        self.slider_intensity = ttk.Scale(parent, from_=0, to=100, orient="horizontal", command=self._on_intensity_change)
        self.slider_intensity.set(100)
        self.slider_intensity.pack(fill="x", padx=10)

    def _build_polaroid_stickers_tab(self, parent):
        tk.Label(parent, text="Cute Stickers & Emojis", font=FONT_HEADING, bg=PALETTE["bg_surface"]).pack(anchor="w", padx=10, pady=(10, 4))
        cat_box = tk.Frame(parent, bg=PALETTE["bg_surface"])
        cat_box.pack(fill="x", padx=8)

        self.sticker_grid_frame = tk.Frame(parent, bg=PALETTE["bg_surface"])
        self.sticker_grid_frame.pack(fill="both", expand=True, padx=8, pady=6)

        for cat in STICKER_PRESETS.keys():
            b = tk.Button(cat_box, text=cat[:6], font=FONT_SM, bg=PALETTE["bg_surface_soft"], relief="flat",
                          command=lambda c=cat: self._show_stickers(c))
            b.pack(side="left", padx=2, pady=2)

        self._show_stickers("Cute 🎀")

        btn_clr = tk.Button(parent, text="Clear Stickers 🗑️", font=FONT_SM, bg=PALETTE["bg_surface_soft"],
                            relief="flat", command=self.clear_stickers)
        btn_clr.pack(fill="x", padx=10, pady=8)

    def _show_stickers(self, cat):
        for w in self.sticker_grid_frame.winfo_children(): w.destroy()
        emojis = STICKER_PRESETS[cat]
        for i, em in enumerate(emojis):
            r = i // 5; c = i % 5
            b = tk.Button(self.sticker_grid_frame, text=em, font=("Segoe UI Emoji", 14), bg=PALETTE["bg_surface_soft"],
                          relief="flat", command=lambda e=em: self.add_sticker(e))
            b.grid(row=r, column=c, padx=3, pady=3, sticky="nsew")
            self.sticker_grid_frame.columnconfigure(c, weight=1)

    def _build_polaroid_caption_tab(self, parent):
        tk.Label(parent, text="Caption & Date Stamp", font=FONT_HEADING, bg=PALETTE["bg_surface"]).pack(anchor="w", padx=10, pady=(10, 4))
        entry = tk.Entry(parent, textvariable=self.caption_text, font=FONT_BODY, bg=PALETTE["bg_surface_soft"], relief="solid", bd=1)
        entry.pack(fill="x", padx=10, pady=4)
        entry.bind("<KeyRelease>", lambda e: self.update_polaroid_display())

        for s in CAPTION_SUGGESTIONS[:3]:
            b = tk.Button(parent, text=s, font=FONT_SM, bg=PALETTE["bg_surface_soft"], relief="flat",
                          command=lambda t=s: self._set_caption(t))
            b.pack(fill="x", padx=10, pady=2)

        chk = tk.Checkbutton(parent, text="Show Date Stamp", variable=self.show_date, font=FONT_SM,
                             bg=PALETTE["bg_surface"], command=self.update_polaroid_display)
        chk.pack(anchor="w", padx=10, pady=(10, 2))

        edate = tk.Entry(parent, textvariable=self.date_text, font=FONT_SM, bg=PALETTE["bg_surface_soft"])
        edate.pack(fill="x", padx=10, pady=2)
        edate.bind("<KeyRelease>", lambda e: self.update_polaroid_display())

    def _build_polaroid_right_panel(self, parent):
        tk.Label(parent, text="Adjustments", font=FONT_HEADING, bg=PALETTE["bg_surface"]).pack(anchor="w", padx=14, pady=(14, 4))

        tk.Label(parent, text="Brightness:", font=FONT_SM, bg=PALETTE["bg_surface"]).pack(anchor="w", padx=14)
        self.slider_bright = ttk.Scale(parent, from_=60, to=140, orient="horizontal", command=self._on_bright_change)
        self.slider_bright.set(100)
        self.slider_bright.pack(fill="x", padx=14, pady=(0, 6))

        tk.Label(parent, text="Contrast:", font=FONT_SM, bg=PALETTE["bg_surface"]).pack(anchor="w", padx=14)
        self.slider_contrast = ttk.Scale(parent, from_=60, to=140, orient="horizontal", command=self._on_contrast_change)
        self.slider_contrast.set(100)
        self.slider_contrast.pack(fill="x", padx=14, pady=(0, 10))

        tk.Label(parent, text="Frame Style", font=FONT_HEADING, bg=PALETTE["bg_surface"]).pack(anchor="w", padx=14, pady=(10, 4))
        frames = [("Classic White", "frame_classic"), ("Vintage Cream", "frame_cream"),
                  ("Pink Blush", "frame_pink"), ("Scrapbook ✂️", "frame_scrapbook")]
        for name, fkey in frames:
            b = tk.Button(parent, text=name, font=FONT_SM, bg=PALETTE["bg_surface_soft"], relief="flat",
                          command=lambda fk=fkey: self.set_polaroid_frame(fk))
            b.pack(fill="x", padx=14, pady=2)

    # -----------------------------------------------------------------
    # COLLAGE UI BUILDER (12 AESTHETIC STYLES)
    # -----------------------------------------------------------------
    def _build_collage_ui(self, parent):
        left_panel = tk.Frame(parent, bg=PALETTE["bg_surface"], width=340, bd=1, relief="solid")
        left_panel.pack(side="left", fill="y")
        left_panel.pack_propagate(False)

        center_panel = tk.Frame(parent, bg=PALETTE["bg_surface_soft"])
        center_panel.pack(side="left", fill="both", expand=True)

        right_panel = tk.Frame(parent, bg=PALETTE["bg_surface"], width=280, bd=1, relief="solid")
        right_panel.pack(side="right", fill="y")
        right_panel.pack_propagate(False)

        # Collage Left Controls
        tk.Label(left_panel, text="Collage Frames Gallery 🎀", font=FONT_HEADING, bg=PALETTE["bg_surface"]).pack(anchor="w", padx=12, pady=(12, 4))
        tk.Label(left_panel, text="Select from 12 aesthetic presets:", font=FONT_SM, bg=PALETTE["bg_surface"], fg=PALETTE["text_muted"]).pack(anchor="w", padx=12, pady=(0, 8))

        # Template buttons list
        tpl_listbox_frame = tk.Frame(left_panel, bg=PALETTE["bg_surface"])
        tpl_listbox_frame.pack(fill="x", padx=10)

        for i, tpl in enumerate(COLLAGE_TEMPLATES_PY):
            b = tk.Button(tpl_listbox_frame, text=f"{tpl['name']} ({tpl['slots']} photos)", font=("Segoe UI", 9),
                          bg=PALETTE["bg_surface_soft"], anchor="w", relief="flat", padx=8, pady=4,
                          command=lambda idx=i: self.select_collage_template(idx))
            b.pack(fill="x", pady=2)

        # Customization Frame
        cfg_frame = tk.LabelFrame(left_panel, text="Frame Customization", bg=PALETTE["bg_surface"], font=FONT_SM, padx=8, pady=8)
        cfg_frame.pack(fill="x", padx=10, pady=10)

        tk.Label(cfg_frame, text="Frame Material:", font=FONT_SM, bg=PALETTE["bg_surface"]).pack(anchor="w")
        mats = [("Natural Oak", "natural-oak"), ("Modern Black", "modern-black"),
                ("Coquette Blush", "coquette-blush"), ("Kraft Scrapbook", "scrapbook-kraft")]
        for mname, mkey in mats:
            rb = tk.Radiobutton(cfg_frame, text=mname, variable=self.collage_mat, value=mkey,
                                bg=PALETTE["bg_surface"], font=FONT_SM, command=self.update_collage_display)
            rb.pack(anchor="w")

        tk.Label(cfg_frame, text="Spacing (Gap):", font=FONT_SM, bg=PALETTE["bg_surface"]).pack(anchor="w", pady=(6, 2))
        s_gap = ttk.Scale(cfg_frame, from_=2, to=30, orient="horizontal", variable=self.collage_gap, command=lambda v: self.update_collage_display())
        s_gap.pack(fill="x")

        # Collage Center Canvas
        self.collage_canvas = tk.Canvas(center_panel, bg=PALETTE["bg_surface_soft"], highlightthickness=0)
        self.collage_canvas.pack(fill="both", expand=True, padx=20, pady=20)

        # Collage Right Panel
        tk.Label(right_panel, text="Collage Details", font=FONT_HEADING, bg=PALETTE["bg_surface"]).pack(anchor="w", padx=14, pady=(14, 4))

        self.lbl_tpl_info = tk.Label(right_panel, text="Pinterest Memories", font=("Segoe UI", 11, "bold"), bg=PALETTE["bg_surface"], fg=PALETTE["text_main"])
        self.lbl_tpl_info.pack(anchor="w", padx=14)

        tk.Label(right_panel, text="Collage Title:", font=FONT_SM, bg=PALETTE["bg_surface"]).pack(anchor="w", padx=14, pady=(12, 2))
        e_title = tk.Entry(right_panel, textvariable=self.collage_title, font=FONT_BODY, bg=PALETTE["bg_surface_soft"])
        e_title.pack(fill="x", padx=14, pady=2)
        e_title.bind("<KeyRelease>", lambda e: self.update_collage_display())

        tk.Label(right_panel, text="Subtitle / Year:", font=FONT_SM, bg=PALETTE["bg_surface"]).pack(anchor="w", padx=14, pady=(6, 2))
        e_sub = tk.Entry(right_panel, textvariable=self.collage_sub, font=FONT_SM, bg=PALETTE["bg_surface_soft"])
        e_sub.pack(fill="x", padx=14, pady=2)
        e_sub.bind("<KeyRelease>", lambda e: self.update_collage_display())

        btn_shuffle = ttk.Button(right_panel, text="🎲 Shuffle Photos", style="Secondary.TButton", command=self.shuffle_collage_photos)
        btn_shuffle.pack(fill="x", padx=14, pady=16)

        btn_save_c = ttk.Button(right_panel, text="💾 Save Collage Frame", style="Primary.TButton", command=self.export_collage)
        btn_save_c.pack(fill="x", padx=14, pady=4)

    def _build_bottom_bar(self):
        bar = tk.Frame(self, bg=PALETTE["bg_surface"], height=38, bd=1, relief="solid")
        bar.pack(side="bottom", fill="x")
        tk.Label(bar, text="✨ Polaroid Studio & Collage Frames · Tkinter + Pillow + OpenCV + NumPy", font=FONT_SM, bg=PALETTE["bg_surface"], fg=PALETTE["text_muted"]).pack(side="left", padx=20)

    # -----------------------------------------------------------------
    # ACTIONS & EVENT HANDLERS
    # -----------------------------------------------------------------
    def select_collage_template(self, idx):
        self.active_collage_idx = idx
        tpl = COLLAGE_TEMPLATES_PY[idx]
        self.lbl_tpl_info.config(text=tpl["name"])
        self.collage_title.set(tpl["title"])
        self.collage_sub.set(tpl["sub"])
        self.collage_mat.set(tpl["mat"])
        self.collage_bg = tpl["bg"]
        self.update_collage_display()

    def shuffle_collage_photos(self):
        if self.sample_photos:
            shuffled = list(self.sample_photos)
            random.shuffle(shuffled)
            for i in range(12):
                p = shuffled[i % len(shuffled)]
                self.collage_slot_images[i] = Image.open(p).convert("RGB")
            self.update_collage_display()

    def set_polaroid_filter(self, filter_name):
        self.active_filter = filter_name
        self.update_polaroid_display()

    def set_polaroid_frame(self, frame_name):
        self.frame_style = frame_name
        self.update_polaroid_display()

    def _set_caption(self, text):
        self.caption_text.set(text)
        self.update_polaroid_display()

    def _on_intensity_change(self, val):
        self.filter_intensity = float(val)
        self.update_polaroid_display()

    def _on_bright_change(self, val):
        self.brightness = float(val)
        self.update_polaroid_display()

    def _on_contrast_change(self, val):
        self.contrast = float(val)
        self.update_polaroid_display()

    def add_sticker(self, emoji):
        stk = {"emoji": emoji, "x": 180 + random.randint(-40, 40), "y": 180 + random.randint(-40, 40), "size": 32}
        self.stickers.append(stk)
        self.update_polaroid_display()

    def clear_stickers(self):
        self.stickers.clear()
        self.update_polaroid_display()

    def _on_polaroid_click(self, event):
        for i, stk in enumerate(reversed(self.stickers)):
            idx = len(self.stickers) - 1 - i
            if math.hypot(event.x - stk["x"], event.y - stk["y"]) < stk["size"]:
                self.selected_sticker_idx = idx
                self.dragging_sticker = self.stickers[idx]
                self.drag_start_x = event.x
                self.drag_start_y = event.y
                return
        self.selected_sticker_idx = None
        self.dragging_sticker = None

    def _on_polaroid_drag(self, event):
        if self.dragging_sticker:
            dx = event.x - self.drag_start_x
            dy = event.y - self.drag_start_y
            self.dragging_sticker["x"] += dx
            self.dragging_sticker["y"] += dy
            self.drag_start_x = event.x
            self.drag_start_y = event.y
            self.update_polaroid_display()

    def _on_polaroid_release(self, event):
        self.dragging_sticker = None

    def load_image_from_file(self, filepath):
        try:
            self.raw_pil_image = Image.open(filepath).convert("RGB")
            self.raw_cv_image = cv2.cvtColor(np.array(self.raw_pil_image), cv2.COLOR_RGB2BGR)
            self.update_polaroid_display()
        except Exception as e:
            messagebox.showerror("Error", str(e))

    def _create_placeholder_image(self):
        img = Image.new("RGB", (600, 600), color=(220, 215, 205))
        draw = ImageDraw.Draw(img)
        draw.rectangle([100, 100, 500, 500], fill=(180, 170, 160))
        self.raw_pil_image = img
        self.raw_cv_image = cv2.cvtColor(np.array(img), cv2.COLOR_RGB2BGR)
        self.update_polaroid_display()

    def open_file_dialog(self):
        path = filedialog.askopenfilename(title="Choose a Photo", filetypes=[("Images", "*.jpg *.jpeg *.png *.webp")])
        if path: self.load_image_from_file(path)

    def load_sample(self):
        if self.sample_photos:
            p = random.choice(self.sample_photos)
            self.load_image_from_file(p)

    # -----------------------------------------------------------------
    # POLAROID RENDERING
    # -----------------------------------------------------------------
    def build_polaroid_pil(self, scale_for_export=False):
        if self.raw_pil_image is None: return None

        card_w = 800 if scale_for_export else 380
        card_h = 980 if scale_for_export else 470
        margin_x = 48 if scale_for_export else 24
        margin_top = 48 if scale_for_export else 24
        photo_size = card_w - (margin_x * 2)

        frame_color_hex = PALETTE.get(self.frame_style, "#FFFFFF")
        h = frame_color_hex.lstrip("#")
        bg_rgb = tuple(int(h[i:i+2], 16) for i in (0, 2, 4))
        card_img = Image.new("RGB", (card_w, card_h), color=bg_rgb)
        draw = ImageDraw.Draw(card_img)

        draw.rectangle([1, 1, card_w - 2, card_h - 2], outline=(220, 215, 205), width=2 if not scale_for_export else 4)

        rgb_array = np.array(self.raw_pil_image)
        adjusted = FilterEngine.apply_brightness_contrast(rgb_array, self.brightness, self.contrast)
        filtered = FilterEngine.apply_filter(adjusted, self.active_filter, self.filter_intensity)

        pil_photo = Image.fromarray(filtered)
        min_dim = min(pil_photo.width, pil_photo.height)
        cropped = pil_photo.crop(((pil_photo.width - min_dim)//2, (pil_photo.height - min_dim)//2,
                                  (pil_photo.width + min_dim)//2, (pil_photo.height + min_dim)//2))
        resized_photo = cropped.resize((photo_size, photo_size), Image.Resampling.LANCZOS)
        card_img.paste(resized_photo, (margin_x, margin_top))

        # Caption
        caption_str = self.caption_text.get()
        chin_top = margin_top + photo_size
        chin_h = card_h - chin_top

        try:
            font_cap = ImageFont.truetype("arial.ttf", 36 if scale_for_export else 18)
            font_date = ImageFont.truetype("cour.ttf", 18 if scale_for_export else 10)
        except Exception:
            font_cap = ImageFont.load_default()
            font_date = ImageFont.load_default()

        bbox = draw.textbbox((0, 0), caption_str, font=font_cap)
        tw = bbox[2] - bbox[0]
        th = bbox[3] - bbox[1]
        text_x = (card_w - tw) // 2
        text_y = chin_top + (chin_h - th) // 2 - (10 if scale_for_export else 5)
        draw.text((text_x, text_y), caption_str, fill=(45, 35, 30), font=font_cap)

        if self.show_date.get() and self.date_text.get():
            dt = self.date_text.get()
            dbbox = draw.textbbox((0, 0), dt, font=font_date)
            date_x = (card_w - (dbbox[2] - dbbox[0])) // 2
            draw.text((date_x, text_y + th + (8 if scale_for_export else 4)), dt, fill=(180, 160, 140), font=font_date)

        for stk in self.stickers:
            sx = int(stk["x"] * (2 if scale_for_export else 1))
            sy = int(stk["y"] * (2 if scale_for_export else 1))
            sz = int(stk["size"] * (2 if scale_for_export else 1))
            try:
                draw.text((sx, sy), stk["emoji"], font=ImageFont.truetype("seguiemj.ttf", sz), embedded_color=True)
            except Exception:
                draw.text((sx, sy), stk["emoji"], font=font_cap, fill=(255, 105, 180))

        return card_img

    def update_polaroid_display(self):
        pil_img = self.build_polaroid_pil(scale_for_export=False)
        if pil_img:
            self.tk_polaroid = ImageTk.PhotoImage(pil_img)
            self.polaroid_canvas.delete("all")
            cw = self.polaroid_canvas.winfo_width() or 500
            ch = self.polaroid_canvas.winfo_height() or 600
            self.polaroid_canvas.create_image(cw // 2, ch // 2, image=self.tk_polaroid, anchor="center")

    # -----------------------------------------------------------------
    # COLLAGE RENDERING (PILLOW COMPOSITING)
    # -----------------------------------------------------------------
    def build_collage_pil(self, scale_for_export=False):
        tpl = COLLAGE_TEMPLATES_PY[self.active_collage_idx]
        w = 860 if scale_for_export else 460
        h = 980 if scale_for_export else 524

        # Frame material colors
        mat_key = self.collage_mat.get()
        frame_colors = {
            "natural-oak": (200, 161, 101),
            "modern-black": (24, 22, 21),
            "coquette-blush": (252, 238, 241),
            "scrapbook-kraft": (217, 195, 161),
            "vintage-cream": (245, 239, 230)
        }
        frame_col = frame_colors.get(mat_key, (200, 161, 101))

        card_img = Image.new("RGB", (w, h), color=frame_col)
        draw = ImageDraw.Draw(card_img)

        # Mat background
        f_thick = 24 if scale_for_export else 14
        mat_w = w - f_thick * 2
        mat_h = h - f_thick * 2

        bg_hex = tpl["bg"].lstrip("#")
        bg_rgb = tuple(int(bg_hex[i:i+2], 16) for i in (0, 2, 4))
        draw.rectangle([f_thick, f_thick, w - f_thick, h - f_thick], fill=bg_rgb)

        # Content area
        padding = 24 if scale_for_export else 12
        title_space = 80 if scale_for_export else 40
        cw = mat_w - padding * 2
        ch = mat_h - padding * 2 - title_space
        ox = f_thick + padding
        oy = f_thick + padding

        gap = int(self.collage_gap.get() * (2 if scale_for_export else 1))

        # Composite each box
        for idx, (bx, by, bw, bh) in enumerate(tpl["boxes"]):
            sx = int(ox + bx * cw)
            sy = int(oy + by * ch)
            sw = max(10, int(bw * cw - gap))
            sh = max(10, int(bh * ch - gap))

            img = self.collage_slot_images.get(idx, None)
            if img:
                # Center crop and paste
                ir = img.width / img.height
                sr = sw / sh
                if ir > sr:
                    crop_w = int(img.height * sr)
                    crop_h = img.height
                else:
                    crop_w = img.width
                    crop_h = int(img.width / sr)

                left = (img.width - crop_w) // 2
                top = (img.height - crop_h) // 2
                cropped = img.crop((left, top, left + crop_w, top + crop_h))
                resized = cropped.resize((sw, sh), Image.Resampling.LANCZOS)
                card_img.paste(resized, (sx, sy))
            else:
                draw.rectangle([sx, sy, sx + sw, sy + sh], fill=(225, 215, 205), outline=(180, 170, 160))

        # Title
        title_str = self.collage_title.get()
        if title_str:
            try:
                font_t = ImageFont.truetype("georgia.ttf", 32 if scale_for_export else 16)
            except Exception:
                font_t = ImageFont.load_default()

            tbox = draw.textbbox((0, 0), title_str, font=font_t)
            tx = (w - (tbox[2] - tbox[0])) // 2
            ty = h - f_thick - (50 if scale_for_export else 25)
            draw.text((tx, ty), title_str, fill=(45, 35, 30), font=font_t)

        return card_img

    def update_collage_display(self):
        pil_img = self.build_collage_pil(scale_for_export=False)
        if pil_img:
            self.tk_collage = ImageTk.PhotoImage(pil_img)
            self.collage_canvas.delete("all")
            cw = self.collage_canvas.winfo_width() or 500
            ch = self.collage_canvas.winfo_height() or 600
            self.collage_canvas.create_image(cw // 2, ch // 2, image=self.tk_collage, anchor="center")

    def export_current(self):
        if self.studio_mode == "polaroid":
            self.export_polaroid()
        else:
            self.export_collage()

    def export_polaroid(self):
        path = filedialog.asksaveasfilename(title="Save Polaroid", defaultextension=".png", filetypes=[("PNG", "*.png"), ("JPG", "*.jpg")])
        if path:
            high_res = self.build_polaroid_pil(scale_for_export=True)
            if high_res:
                high_res.save(path)
                messagebox.showinfo("Memory Saved! 🥹💗", f"Saved successfully:\n{path}")

    def export_collage(self):
        path = filedialog.asksaveasfilename(title="Save Collage Frame", defaultextension=".png", filetypes=[("PNG", "*.png"), ("JPG", "*.jpg")])
        if path:
            high_res = self.build_collage_pil(scale_for_export=True)
            if high_res:
                high_res.save(path)
                messagebox.showinfo("Artwork Saved! 🖼️🌷", f"Collage saved successfully:\n{path}")


# =====================================================================
# ENTRY POINT
# =====================================================================
if __name__ == "__main__":
    app = PolaroidApp()
    app.mainloop()
