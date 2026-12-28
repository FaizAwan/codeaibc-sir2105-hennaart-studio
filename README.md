# 34 — HennaArt Studio (Sharjah)

Premium henna & beauty website, dobara banayi gayi hai (28 Dec 2026).
Luxury dark maroon + gold design, headings mein Arabic touch, UI English mein,
prices AED mein (demo prices saaf label ke saath).

## Kya hai is mein
- Pinned scroll-zoom hero asal bridal henna tasveer ke saath, mixed typography
  (Fraunces serif + italic + Amiri Arabic), sirf ek gold accent rang.
- **Henna booking (interactive core):** style chunno (Arabic / Indian / Bridal /
  Minimal), one hand ya both hands, date aur time slot chunno — summary card,
  studio time aur live price (AED) saath saath badalte hain, helper text bhi
  halat ke hisab se badalta hai. "Send booking on WhatsApp" se booking
  WhatsApp 923012481127 par jati hai; saaf note hai ke confirm studio karega,
  online kuch charge nahi hota.
- **Design gallery:** horizontal rail, drag + arrows, style filters
  (All/Arabic/Indian/Bridal/Minimal), har card par asal henna tasveer aur
  "Book this style" button jo wohi style booking mein load kar deta hai.
- **Packages + cart drawer:** Eid Glow, Bridal Signature, Party Duo, Aftercare
  Kit — bag mein add karo, quantity +/−, total live, badge aur toast, order
  WhatsApp par.
- Marquee strip, sticky nav (scroll par shrink/blur), scroll reveal, bara
  typographic footer, mobile responsive, reduced-motion support.
- Footer email: aibcsuleman2105@gmail.com

## Files
- `index.html` — page structure
- `styles.css` — poora design system
- `app.js` — booking, gallery, cart, hero zoom sab logic
- `assets/` — 12 asal henna tasveerein (image-search se, compress ki hui)

## Chalana
Browser mein `index.html` kholo, ya folder mein `python3 -m http.server` chala
kar `http://localhost:8000` kholo. Koi build step nahi hai.

## Note
Ye demo website hai — prices sample hain, asal booking studio confirm karega.
Publish nahi ki gayi.
