# Font attribution

This website uses **MiSans**, designed by Xiaomi with its font partners.
Official source: https://hyperos.mi.com/font/zh
Distribution: https://hyperos.mi.com/font-download/MiSans.zip
License: MiSans Font Intellectual Property License Agreement, included as MiSans-License.pdf.

misans-site-*.woff2 are standard weight instances and character subsets of the official MiSansVF.ttf for this website. Glyph designs are unchanged. The subsets include Latin, digits, and punctuation for consistent mixed-language story text. Other sections retain their existing Inter / Instrument Sans typography.

After adding Chinese content, regenerate the subset using:

    python scripts/build-chinese-font.py /path/to/MiSans.zip

The script needs fonttools with WOFF2 support. Missing characters fall back to system CJK fonts.
