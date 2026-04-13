# Design Brief — Bhimashankar Portfolio

## Direction
Premium single-page vanilla HTML/CSS/JS portfolio for CSE student. Sticky nav with gradient animated underlines, hero with floating decorative blob and dot pattern, grouped skills, card-based projects, contact form. Refined minimalism meets tech-forward engagement.

## Tone
Intentional refined minimalism — indigo/violet gradients on interactive elements only, clean hierarchy, zero decoration clutter.

## Color Palette
| Token | OKLCH | Role |
| background | 0.995 0.002 240 | Off-white canvas |
| foreground | 0.12 0.015 264 | Deep charcoal |
| primary | 0.49 0.23 269 | Indigo CTAs |
| secondary | 0.44 0.22 293 | Violet highlights |
| muted | 0.94 0.01 240 | Light sections |
| accent | 0.55 0.22 269 | Active states |

## Typography
Plus Jakarta Sans via @font-face. Hero `clamp(2rem, 8vw, 3.5rem)`, body `1rem`, labels `0.75rem font-semibold`.

## Zones
| Zone | Background | Treatment |
| Header/Nav | white card | Sticky, gradient underline, border-bottom |
| Hero | Gradient + dot pattern | Floating blob, full viewport |
| Sections | Alternating muted/card | 6rem gaps, 1.5rem padding |
| Cards | White + border | 6px lift hover, shadow-card |
| Footer | Muted | border-top |

## Spacing
6rem vertical section gaps, 1.5rem horizontal content padding, 0.5rem micro-spacing on interactive elements.

## Interactive
- Buttons: Gradient `#4f46e5→#7c3aed`, lift 2px, shadow on hover, 200ms ease
- Cards: 6px lift, shadow-elevated on hover, 280ms cubic-bezier
- Links: Gradient underline animates in, 250ms ease
- Inputs: Border focus with primary color, 150ms transition

## Motion
Fade-up entrance on scroll (0→1 opacity, 24px→0 Y), staggered 0.08–0.48s. Float 6s infinite on decorative elements. Hover lifts 2–6px. No glow or neon effects.

## Signature Detail
Sticky nav with gradient-animated underlines extend smoothly on hover/active — visual guide through scroll navigation. Floating decorative blob in hero adds premium polish.
