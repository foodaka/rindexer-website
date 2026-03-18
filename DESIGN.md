# Design System — rindexer

## Product Context
- **What this is:** High-performance EVM blockchain indexing tool — no-code YAML configuration or full Rust framework
- **Who it's for:** Blockchain developers, DeFi teams, web3 infrastructure engineers
- **Space/industry:** Web3 developer tools / blockchain infrastructure (peers: The Graph, Ponder, Goldsky)
- **Project type:** Marketing site for open-source developer tool

## Aesthetic Direction
- **Direction:** Brutally Minimal — one cinematic moment (the terminal/code showcase), then get out of the way
- **Decoration level:** Intentional — subtle grain texture on dark surfaces only. No floating blobs, orbiting particles, wave dividers, or decorative SVGs. Typography carries the design.
- **Mood:** Confident, precise, fast. The site should feel like the tool: zero bloat, maximum performance. Think Linear or Vercel, not The Graph or generic web3.
- **Reference sites:** linear.app, vercel.com (quality ceiling); thegraph.com, ponder.sh (competitors to differentiate from)

## Typography
- **Display/Hero:** Satoshi (via Fontshare) — geometric, modern, commanding at large sizes. Weight 900 for headlines, 700 for section heads.
- **Body:** Geist Sans — developer-native, clean, excellent readability. Built-in tabular-nums for data.
- **UI/Labels:** Geist Sans at 13-14px, weight 500
- **Data/Tables:** Geist Sans with font-feature-settings: "tnum" — consistent column alignment
- **Code:** Geist Mono — same family as body, consistent visual language
- **Loading:** Satoshi from `api.fontshare.com/v2/css`, Geist from `cdn.jsdelivr.net/npm/geist@1.2.0`
- **Scale:** 14 / 16 / 18 / 24 / 32 / 48 / 64 / 80px
- **Letter spacing:** Display: -0.035em, Section heads: -0.03em, Body: 0, Mono labels: 0.02-0.1em

## Color
- **Approach:** Restrained — single amber accent, zinc neutrals, semantic colors only where needed
- **Background:** #09090B (near-black zinc-950)
- **Surface:** #18181B (zinc-900, for cards and elevated elements)
- **Surface raised:** #1f1f23 (hover states on surface)
- **Border:** #27272A (zinc-800)
- **Border subtle:** #1e1e22 (section dividers)
- **Text primary:** #FAFAFA (zinc-50)
- **Text secondary:** #A1A1AA (zinc-400)
- **Text muted:** #71717A (zinc-500)
- **Accent:** #F59E0B (amber-500) — warm gold, connects to Rust identity without being literal orange
- **Accent dim:** rgba(245, 158, 11, 0.15) — badges, subtle backgrounds
- **Accent glow:** rgba(245, 158, 11, 0.08) — hover states
- **Semantic:** success #22C55E, warning #F59E0B, error #EF4444, info #3B82F6
- **Light mode:** Background #FAFAFA, Surface #FFFFFF, Border #E4E4E7, Text #09090B, Muted #52525B, Accent #D97706

## Spacing
- **Base unit:** 4px
- **Density:** Spacious (Apple-like breathing room — intentional risk vs. dense competitors)
- **Scale:** 2xs(2) xs(4) sm(8) md(16) lg(24) xl(32) 2xl(48) 3xl(64) 4xl(96)
- **Section padding:** 140px vertical (--space-section)
- **Max content width:** 1200px

## Layout
- **Approach:** Grid-disciplined — strict alignment, one concept per viewport section
- **Grid:** 12 columns, 24px gutter
- **Max content width:** 1200px
- **Border radius:** sm:4px, md:8px, lg:12px, xl:16px, full:9999px
- **Feature sections:** 2-column grid (text + visual), 64px gap

## Motion
- **Approach:** Minimal-functional — motion responds to user action only
- **Easing:** enter(cubic-bezier(0.16, 1, 0.3, 1)) exit(ease-in) move(ease-in-out)
- **Duration:** fast(100ms) normal(150ms) slow(300ms)
- **Entrance:** Subtle fade-up on scroll-into-view (once, via IntersectionObserver)
- **Hover:** 150ms ease-out for color/border transitions
- **Forbidden:** No looping animations (float, bounce, pulse, shimmer, orbit, spin). No blob morphing. No gradient shifting. No confetti.

## Anti-patterns (never use)
- Purple/violet gradients
- Floating decorative blobs
- Orbiting particles
- Wave section dividers
- 3-column feature grid with gradient icon circles
- Centered-everything layouts with uniform spacing
- Bubbly uniform border-radius
- Gradient buttons as primary CTA
- "Built for X" / "Designed for Y" generic marketing copy
- Cream/warm white backgrounds (undermines "infrastructure" positioning)

## Decisions Log
| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-03-18 | Dark mode primary | Dev infrastructure products signal seriousness with dark mode. Competitors (The Graph) use dark; we match the convention but execute with more restraint. |
| 2026-03-18 | Amber accent (#F59E0B) | Distinctive in blockchain space (everyone uses blue/purple). Warm connection to Rust identity without literal orange. |
| 2026-03-18 | Satoshi + Geist type system | Satoshi is geometric and commanding for headlines. Geist is developer-native (created by Vercel). Geist Mono keeps the code specimens in the same family. |
| 2026-03-18 | Ultra-generous spacing (140px sections) | Apple-level breathing room in a space where dense = serious. Intentional risk: communicates confidence over clutter. |
| 2026-03-18 | No decorative animation | Current site has 15+ keyframe animations (float, orbit, blob-morph, shimmer, etc.). These create visual noise that contradicts "blazing fast" positioning. Motion should only respond to user action. |
| 2026-03-18 | Subtle grain texture | Single decorative choice: barely-visible noise overlay on dark surfaces. Adds depth without distraction. |
