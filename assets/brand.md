# THE DRAIN SOLDIERS (Plumbing & Electric): Brand Guide

**24-Hour Emergency Plumbing & Electrical | Thokoza, Alberton, Ekurhuleni, Gauteng**

---

## 1. Brand Voice & Tone

- **Direct and action-first.** Short, confident sentences that lead with the fix: "Burst pipe? We're on our way." No jargon, no waffle. Mission-style language ("Dispatch", "On call 24/7", "Mission accomplished") is fine in small doses, but clarity always beats cleverness.
- **Calm under pressure.** Customers contact us at their worst moment (flooding, power loss). Sound steady, reassuring and competent. Never alarmist, never jokey about emergencies.
- **Local and trustworthy.** Speak like a reliable neighbour who knows Thokoza and Alberton. Be plain-spoken, respectful and transparent about call-out times and pricing. Keep wording simple enough to suit multilingual readers.

---

## 2. Color Palette

| Role | Name | Hex |
|---|---|---|
| **Primary** | Battle Navy | `#12263F` |
| **Secondary** | Olive Drab | `#4B5D3A` |
| **Accent** | Emergency Amber | `#FFB400` |
| **Background** | Off-White | `#F6F7F4` |
| **Text** | Charcoal | `#1C2229` |

**Supporting colors**

- Dark surface (hero/footer): `#0B1726`
- Urgent CTA / alerts: `#D62828` (use sparingly)
- Muted text / borders: `#5B6670` / `#DDE1DC`

**Usage notes**

- Navy anchors headers, hero and footer. Amber is reserved for call-to-action buttons and key highlights (phone number, "24/7" badge).
- Olive adds the "soldier" feel in secondary sections, icons and badges.
- Keep text/background contrast at WCAG AA or better (Charcoal on Off-White; Navy text on Amber).

---

## 3. Typography

**Google Fonts pairing**

- **Headings:** [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed), weights 600 / 700, uppercase for H1/H2 (strong, stencil-adjacent, military-clean)
- **Body:** [Inter](https://fonts.google.com/specimen/Inter), weights 400 / 500 / 600 (highly legible on mobile)

```html
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
```

```css
--font-heading: "Barlow Condensed", "Arial Narrow", sans-serif;
--font-body: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;
```

**Base scale** (base 16px, ratio ~1.25)

| Element | Size | Weight | Line height |
|---|---|---|---|
| Body | 16px (1rem) | 400 | 1.6 |
| Small / caption | 14px (0.875rem) | 400 | 1.5 |
| H4 | 20px (1.25rem) | 600 | 1.3 |
| H3 | 25px (1.563rem) | 600 | 1.25 |
| H2 | 31px → 39px desktop | 700 | 1.2 |
| H1 | 39px → 56px desktop | 700 | 1.1 |

Buttons and phone number: Inter 600, 16-18px. Minimum 16px body text on mobile.

---

## 4. UI Rules

**Buttons**

- **Primary (Call Now / Get Help):** Amber `#FFB400` background, Navy `#12263F` bold text, 8px radius, 14px 28px padding, uppercase Inter 600. Hover: darken to `#E6A200` with a subtle lift.
- **Secondary:** Transparent with a 2px Navy border and Navy text (white border/text on dark sections). Hover: fills Navy.
- **Emergency sticky bar (mobile):** Full-width "📞 Call 24/7" button fixed at the bottom of the screen, always visible.
- Minimum tap target 48px height. Visible focus ring: 3px Amber outline.

**Cards**

- Border-radius: **8px** (sharp but friendly; avoid pill shapes).
- White `#FFFFFF` background, 1px border `#DDE1DC`, soft shadow `0 2px 8px rgba(18, 38, 63, 0.08)`.
- Optional 4px Amber or Olive top border to mark service type (Plumbing / Electrical).

**Spacing vibe**

- **Structured, solid, uncluttered.** Use an 8px base grid (8 / 16 / 24 / 32 / 48 / 80).
- Section padding: 64-80px vertical desktop, 40-48px mobile. Card padding: 24px. Max content width: 1160px.
- Phone number and CTA should be visible above the fold on every page, in the header and hero.
- Icons: simple, bold line or solid style (wrench, bolt, droplet, shield); avoid decorative flourishes.

---

*Core promise to reinforce everywhere: **Fast. Dependable. Always on call.***
