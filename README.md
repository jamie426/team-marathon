# Team Marathon — Marketing & Brand Toolkit

> **Split the Miles, Share the Win.**

Marketing and brand tooling for **Team Marathon** — the relay marathon where four runners split 26.2 miles across three cities in one incredible day. May 2027.

---

## What's in this repo

| Path | Description |
|------|-------------|
| `index.html` | Main marketing landing page |
| `brand/index.html` | Brand guidelines (colours, typography, logo, tone of voice) |
| `social/index.html` | Social media card templates & caption copy |
| `css/styles.css` | Shared brand stylesheet with CSS custom properties |
| `js/main.js` | Shared JavaScript (nav, countdown, scroll animations, form) |

---

## Brand Identity

| Token | Value | Name |
|-------|-------|------|
| Primary colour | `#E85D04` | Spark Orange |
| Secondary colour | `#2D3A8C` | Relay Blue |
| Accent colour | `#F4C430` | Finish Gold |
| Dark background | `#1A1A2E` | Deep Night |
| Display font | Bebas Neue | (Google Fonts) |
| Body font | Inter | (Google Fonts) |

---

## Pages

### Landing Page (`index.html`)
The main marketing site featuring:
- Animated hero with live countdown to race day (1 May 2027)
- How It Works — four-step explainer
- The Four Legs — route breakdown with distance and pace bars
- Three Cities — start, transit, and finish city cards
- Race Day Timeline — hour-by-hour schedule
- Email interest capture form

### Brand Guidelines (`brand/index.html`)
Complete brand reference covering:
- Logo usage (lockup, clear space, do/don't)
- Colour palette with hex/RGB values and usage rules
- Typography scale (Bebas Neue + Inter)
- Spacing scale (base-8)
- Iconography set
- Tone of voice with example copy

### Social Templates (`social/index.html`)
Ready-to-use card designs for:
- **1080×1080** — Instagram/Facebook feed (1:1)
- **1200×675** — X/Twitter, LinkedIn (16:9)
- **1080×1350** — Instagram portrait feed (4:5)
- **1080×1920** — Instagram/TikTok Stories (9:16)
- Stat cards for key numbers (26.2, 4, 3)
- Hashtag guide and caption templates

---

## Usage

All pages are plain HTML/CSS/JS — no build step required. Open any file directly in a browser or serve with any static file server:

```bash
# Python (built-in)
python3 -m http.server 8000

# Node (npx)
npx serve .
```

Then visit `http://localhost:8000`.

---

## Customisation

All brand tokens live in `css/styles.css` under `:root {}`. Update colours, fonts, or spacing there and every component updates automatically.

```css
:root {
  --color-primary:  #E85D04;   /* Spark Orange */
  --color-secondary: #2D3A8C;  /* Relay Blue   */
  --color-accent:   #F4C430;   /* Finish Gold  */
}
```

---

## Event Details

| | |
|-|-|
| **Event** | Team Marathon Relay |
| **Format** | 4 runners × relay legs = 26.2 miles |
| **Date** | May 2027 |
| **Cities** | Three cities, one day |
| **Tagline** | Split the Miles, Share the Win. |

