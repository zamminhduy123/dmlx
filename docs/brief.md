# Build brief: dmlx.app Hub

Build the **Hub** at dmlx.app: the site for a two-person AI **Studio** that shows its **Products** and offers **Services** when a **Slot** is free. Terms are defined in [GLOSSARY.md](../GLOSSARY.md).

**Source of truth for look and behaviour:** [prototype/hub-denoise.html](../prototype/hub-denoise.html), published at https://claude.ai/artifact/GCD7db848CEKw2ibDiZySH. Port it faithfully; don't redesign it.

## Decisions (settled)
| Topic | Decision |
|---|---|
| Name | "dmlx", no expansion and no Diffusion MLX backstory |
| Audience | Potential clients first, product visitors second |
| Team | Faceless. Two general roles: Senior AI Engineer and Applied AI Researcher. No names, years, stacks or paper lists |
| Products | difflx → `difflx.dmlx.app` (macOS image app, moving off the dmlx.app root). Topokkey → `topokkey.dmlx.app` (iOS) |
| Services | Secondary to Products. Outsourced AI work only when a Slot is free |
| Concept | "Denoise": dithered noise resolves into content. The motion is ambient and the information stays readable |
| Palette | Coral only. Dark by default, light by toggle |
| Languages | English at `/`, Vietnamese at `/vi`. Manual EN/VI switch, no auto-redirect |
| Stack | Astro (static) on Vercel, matching the existing projects |
| Contact | `mailto:hello@dmlx.app` with a Copy button. No form |
| Removed | Log section, placeholder "Next" product, palette picker |

## Pages and sections
`/` and `/vi` share one layout, with all copy pulled from one dictionary per language:
1. **Nav:** dmlx wordmark · Products · Team · Work with us · Contact · EN/VI · theme toggle.
2. **Hero:** a noise canvas that denoises into "dmlx", then a resampling band sweeps across it every 9 s. Caption: `step n/30 · seed · 2 engineers`. Below it: the Slot line, the H1 "Two AI engineers. Our products, and yours.", the lead, and two CTAs.
3. **Team:** heading "Research to production, in one team of two." Two cards, each with a noise avatar (a network diagram for the engineer, a signal with an anomaly spike for the researcher) and a one-line general description.
4. **Products:** two **Showcases**, each with text (status, name, pitch, 4 features, subdomain link) next to a self-playing demo.
5. **Work with us:** the heading "Bring us the noisy problem.", the pitch, the Slot line, the noise→signal band over the 3 steps (Call / Prototype / Ship), and 4 tags.
6. **Contact** and **Footer**.

## Denoise system (after the unslop pass)
- **Only two visual moments:** the hero wordmark denoise and the two product demos. The Work band is a static noise→signal picture that moves only when the cursor stirs it.
- **Glyph-noise** plays once, on the hero H1. Every other heading is plain text.
- **Nav strip:** the scroll-progress noise appears only after the hero has scrolled past.
- **Status marker:** a static two-colour dither checker. No pulsing, no green dots, no colour washes behind the stages.
- **At a glance:** an index under the hero (Products, Capabilities, Work with us with the Slot, Partners) so visitors know at once what is on the page.
- **Studio framing:** "AI product studio" of software engineers and AI researchers. No headcount anywhere. H1: "We build AI products. Four live, more on the way".
- **Order:** Hero → Products (index of all 4 + difflx/Topokkey showcases) → Capabilities (hairline rows: area, one line, where it shows) → Work with us ("Bring us a project" + "Help us grow our products" in one section) → Contact.
- **Partners:** Distribution partner and App marketer, for current and future products. Terms agreed together; none promised on the page.
- **Product URLs** live in `PRODUCTS` in `src/i18n.ts`.

## Slot
Define it as one constant, for example `SLOT = { open: true, date: 'Feb 2027' }`. It renders in the hero and in Work with us. When closed it reads "Fully booked · next slot {date}" with a grey dot.

## Demos (HTML recreations, no video)
- **difflx:** a macOS window. The demo types a chat prompt, shows the agent's plan line, denoises the image over 30 steps as v1, then runs an edit ("remove the boat") as a partial re-noise into v2. Copy comes from the live difflx page (currently on dmlx.app).
  - Ask the difflx owner for the 3 key moments before finalising the script.
- **Topokkey:** reuse `/Users/rzy/Desktop/ai_projects/langkey/landing/`:
  - `src/lib/hangul.ts`: the Hangul composer (`compose`, `toKeys`).
  - The `src/phone/demo.ts` pattern: timed `[ms, patch]` scripts.
  - `src/styles.css`: tokens on lines 1–66 and phone CSS on lines 329–472.
  - Real copy and the Vietnamese strings from `src/i18n.ts`.
  - **Fix vs prototype:** after Insert, the text must land in the host message field with a "Send is yours" tip, followed by a Send tap. The prototype skips the Send step.
- Each demo loops, pauses when off-screen (IntersectionObserver) and shows a still final frame under `prefers-reduced-motion`.

## SEO and accessibility
- Static HTML per route.
- `hreflang` tags for en, vi and x-default, plus a canonical URL per route.
- OG image per language, a sitemap and `robots.txt`.
- Every claim is real text; canvases are `aria-hidden`.
- No claims the Products can't back up (for example "0 bytes sent": Topokkey sends text when you tap Check).
- 44px tap targets, visible focus states, a usable layout at 360px wide, and Lighthouse ≥ 95 in all four categories.

## Vietnamese
The agent drafts `/vi`, reusing the Topokkey strings in `i18n.ts`. The owner reviews it before launch.

## Open before launch
- [ ] Final Slot date.
- [ ] difflx demo moments confirmed by its owner.
- [ ] Vietnamese copy reviewed.
- [ ] DNS: move the current dmlx.app app to `difflx.dmlx.app` with 301 redirects for its docs paths. The Hub then takes the root.
