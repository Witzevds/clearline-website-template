# Component Library Schema

**This is the contract Claude reads before generating a page.** It lists every available component, its props, and when to use which variant.

---

## Themes

Pick exactly one. Set `themeName` prop on `<BaseLayout>`.

| Theme | When to use |
|-------|-------------|
| `modern-minimal` | SaaS, tech, professional services. Clean + sans-serif. |
| `elegant-serif` | Lawyers, consultancies, real estate, luxury. Serif headings. |
| `bold-startup` | Startups, agencies, creative studios. Vibrant + bold. |

**Override the accent color** per project by adding to the page's `<style is:global>`:
```css
[data-theme="modern-minimal"] { --color-accent: #YOUR_HEX; }
```

---

## Headers (pick 1)

### `HeaderMinimal`
Simple logo left, nav right. No CTA. Editorial/personal feel.
```tsx
<HeaderMinimal
  logoText="Brand"
  logoImageUrl?="https://..."   // optional — prefers image if present
  navLinks={[{ label: "Home", href: "/" }, ...]}
/>
```

### `HeaderWithCTA`
Logo + nav + prominent CTA button. **Default choice for conversion-focused sites.**
```tsx
<HeaderWithCTA
  logoText="Brand"
  logoImageUrl?="..."
  navLinks={[...]}
  ctaText="Get started"
  ctaHref="#contact"
/>
```

### `HeaderCentered`
Symmetric — nav left / logo center / nav right. Luxury/fashion brands.
```tsx
<HeaderCentered
  logoText="Brand"
  navLinksLeft={[...]}
  navLinksRight={[...]}
/>
```

---

## Heroes (pick 1)

### `HeroSplit`
Text left, image right (or reverse). **Highest converting. Default for B2B/SaaS.**
```tsx
<HeroSplit
  eyebrow?="Optional small tagline above headline"
  headline="Main value proposition — max 10 words"
  subheadline="One-sentence explanation of what you do and why it matters"
  primaryCtaText="Start free trial"
  primaryCtaHref="#contact"
  secondaryCtaText?="Watch demo"
  secondaryCtaHref?="#video"
  imageUrl="https://..."       // from Figma or stock
  imageAlt?="Descriptive alt text"
  reverse?={false}             // true = image left, text right
/>
```

### `HeroFullImage`
Edge-to-edge background image + overlay + centered text. Hospitality, real estate, premium brands.
```tsx
<HeroFullImage
  eyebrow?="Eyebrow"
  headline="Bold statement"
  subheadline="Supporting text"
  primaryCtaText="Book now"
  primaryCtaHref="#book"
  backgroundImageUrl="https://..."
  overlayOpacity?={0.5}        // 0.0 – 1.0
  align?="center"              // or "left"
/>
```

### `HeroCentered`
Single centered column, optional product image below. Simple announcements, launches.
```tsx
<HeroCentered
  eyebrow?="..."
  headline="..."
  subheadline="..."
  primaryCtaText="..."
  primaryCtaHref="..."
  secondaryCtaText?="..."
  secondaryCtaHref?="..."
  imageUrl?="..."              // shows screenshot/product below CTAs
  imageAlt?="..."
/>
```

---

## Features / Body (pick 1, sometimes 2 if page is longer)

### `Features3Col`
3-column icon+title+description grid. **Default for services/value props.**
```tsx
<Features3Col
  eyebrow?="..."
  headline="..."
  subheadline?="..."
  features={[
    { icon: "⚡", title: "...", description: "..." },
    { icon: "🔐", title: "...", description: "..." },
    { icon: "🤖", title: "...", description: "..." },
  ]}
/>
```
Icons: emoji (preferred — no assets) or image URL.

### `FeaturesAlternating`
Zigzag rows: text+image alternating. Use for detailed product tours or story pages.
```tsx
<FeaturesAlternating
  eyebrow?="..."
  headline="..."
  subheadline?="..."
  features={[
    {
      title: "...",
      description: "...",
      imageUrl: "...",
      imageAlt?: "...",
      bullets?: ["Point 1", "Point 2", "Point 3"],
    },
    // 2-4 rows work best
  ]}
/>
```

---

## Contact (pick 1 — required)

### `ContactForm`
Simple vertical form: Name, Email, Message. Good default.
```tsx
<ContactForm
  eyebrow?="..."
  headline="..."
  subheadline?="..."
  submitText?="Send message"
  submitHref?="mailto:..."     // or Formspree URL
/>
```

### `ContactSplit`
Form + contact info side-by-side (phone/email/address/hours). For physical businesses.
```tsx
<ContactSplit
  eyebrow?="..."
  headline="..."
  subheadline?="..."
  email?="..."
  phone?="..."
  address?="Multi-line\naddress"
  hours?="Mon–Fri 9:00–17:00"
  submitText?="Send message"
  submitHref?="..."
/>
```

---

## Footers (pick 1 — required)

### `FooterSimple`
One-line footer with brand + socials + copyright. For sites without many pages.
```tsx
<FooterSimple
  companyName="..."
  tagline?="..."
  socialLinks?={[{ platform: "twitter", url: "..." }, ...]}
  copyrightOwner?="..."        // defaults to companyName
/>
```

Supported social platforms: `twitter | instagram | linkedin | facebook | youtube`

### `FooterDetailed`
Multi-column with link groups. For sites with legal/sitemap.
```tsx
<FooterDetailed
  companyName="..."
  tagline?="..."
  logoImageUrl?="..."
  columns={[
    {
      title: "Product",
      links: [{ label: "Features", href: "#features" }, ...],
    },
    {
      title: "Company",
      links: [{ label: "About", href: "/about" }, ...],
    },
  ]}
  socialLinks?={[...]}
/>
```

---

## Assembly rules

1. **Every page MUST have:** 1 header, 1 hero, 1 contact, 1 footer.
2. **Optional:** 1–2 feature/body sections between hero and contact.
3. **Always use `client:load`** on React components (they need hydration for styling).
4. **Theme applies globally** via `<BaseLayout themeName="...">` — do NOT set inline colors.
5. **Images:** prefer Figma-exported assets; fall back to Unsplash URLs with `?w=1200&q=80` params.
6. **Copy tone:** match the industry (formal for legal, playful for startups).
7. **CTAs:** every hero must have at least one CTA pointing to `#contact`.
8. **SEO:** `<BaseLayout title>` = primary keyword + brand. `description` = 150–160 chars summary.

---

## Example assembly

See `src/pages/index.astro` for a complete working example using:
`HeaderWithCTA` + `HeroSplit` + `Features3Col` + `ContactForm` + `FooterSimple` with `modern-minimal` theme.
