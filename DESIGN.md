# AI software engineering portfolio

December 2026. The home screen prioritizes the name, AI Software Engineer role at PolyAI and a direct PDF download. The experience section also offers a PDF preview.

## Content sources

The December résumé is authoritative for roles, dates, results, education and contact information. Both PDF paths serve its exact bytes. The professional script informs the explanations of interruption handling, retrieval, background processing and meeting controls. Examples from the script do not establish specific customer deployments. The Darwinbox query improvement was a target. The TravelMate percentages are the owner's reported project results.

TravelMate and Fashion AI are featured in the résumé. Accio remains as a supplementary project from the previous site, with links to its repository and interface capture. All three cover illustrations are conceptual. The TravelMate walkthrough uses local examples and makes no external requests.

## Motion and artwork

The opening artwork is a 3D neural network rendered in the browser by `assets/motion.js`. The script connects neighboring points in space once and projects the moving points and light pulses on a canvas. Cursor movement tilts the network. A fixed random seed keeps its starting orientation consistent. Reduced motion uses one still frame, and visitors without JavaScript see `assets/network.webp`, a WebP export of that frame. The social preview in `assets/share.jpg` is a 1200 × 630 browser capture of the opening artwork and text.

Scroll progress and the experience timeline use native CSS scroll animations where available. The page, illustrations and project disclosures remain usable without JavaScript. The built-in Imagegen tool created the three project illustrations below.

<details>
<summary>Project illustration prompt for assets/projects.webp</summary>

```text
Use case: stylized-concept
Create a vertical triptych of three separate widescreen cinematic illustrations. Single tall 2:3 image consisting of three stacked equal-height edge-to-edge panoramic images (each in a wide 2:1 aspect ratio). Each scene occupies exactly one third of the image's height. Horizontal straight cuts at exactly 1/3 and 2/3. No dividers, no borders, absolutely no text or typography.
A premium, art-directed series of three beautifully rendered data sculptures for an AI engineer's projects. All three frames are on an inky near-black backdrop, illuminated with glowing dots, intricate fine digital point clouds and sweeping fiber-optic light with subtle depth of field. Each frame is a different color. Stylish high contrast, cinematic VFX quality. Elegant and minimal. Important subjects centered in each frame, with dark breathing room on all sides; each individual scene fades to near-black on the top and bottom edges.
TOP THIRD ONLY: color is electric ice cyan blue. A bird's eye view flight over dark 3D topographic wireframe mountains with an illuminated ribbon of light tracing a winding journey along peaks into the distance, bright small glossy white cyan pinpoints marking 3 locations on the path. Magical atmospheric mountains receding to a blue horizon, glowing with fine gridded contours. No globe. No UI.
MIDDLE THIRD ONLY: color is beautiful vivid violet, indigo and lavender. A single iridescent fashionable high collar puffer jacket floating in mid-air in the center, rotated a little to show a striking dramatic three-quarter view. Lit along its edges with purple rim light. Its right half dissolves into hundreds of tiny lavender digital particles and fine garment wireframe mesh, like a fashion object being scanned. No humans, no head, no hanger, no logos. Cinematic black backdrop with violet ambient glow and sparse floating dust.
BOTTOM THIRD ONLY: color is golden amber and soft copper. A knowledge graph floating in space seen from within: a radiant large spherical glowing amber node in center connected to a complex network of smaller glowing beads by fine threads of light, expansive and dimensional like a luminous branching neuron. Deep black with shallow depth of field, a few out of focus large nodes on edges. No letters, no symbols, no text whatsoever.
Respect the even three-way vertical split with exactly equal height allocations.
```

</details>

---

## Archived September 2026 design notes

The following audit covers the previous design. Its content choices and performance assumptions belong to that release.

# The engineering folio

Redesign of Venkata Shreesh Poojari's portfolio, September 2026. The audit and direction below were established before changing the site. The intended audience is recruiters and engineering teams hiring Full Stack, Software, and AI Engineers.

## Phase 1 — Repository audit

Reviewed every tracked site, script, configuration, and documentation file, the existing PDF, the new résumé, and supporting project descriptions. The local checkout points to [pvshreesh/Portfolio](https://github.com/pvshreesh/Portfolio). Historical screenshots are from an earlier light version; current layout concerns were identified from the actual source, including its later dark-theme overrides.

| Area | Finding in the original site | Design response |
| --- | --- | --- |
| Strengths | Real AI, backend, and systems projects; direct contact information; simple static deployment | Preserve factual material and the static stack |
| Technical identity | Generic hero, student positioning, and repeated D3 emphasis dilute the Full Stack / AI story | State the role directly and surface current AI work |
| Outdated content | Degree described as in progress; no Mystik Science; old Fashion AI stack; April résumé | Use `resume/New Resume.pdf`, including completed May 2026 MSCS and August 2026 current role |
| Project hierarchy | Full-height hero, redundant entry CTA, a 640px network, then project bubbles; flagship appears after skills and timeline | Put TravelMate directly after the introduction, followed by Fashion AI and Accio |
| Storytelling | Single-paragraph project summaries, no problem/decision/architecture/outcome structure | Add substantive, inspectable case studies |
| Force network | Dragging skills reveals no additional evidence or navigable project detail | Remove |
| Bubble chart | Arbitrary numeric sizing implies importance; hover/click reveals one project at a time; long labels are truncated | Replace with visible project articles and real links |
| Radar | Self-assigned scores of 86–92 lack a meaningful scale | Replace with grouped technologies |
| Timeline | Sparse SVG labels omit professional contributions; “Full-Time Search” is a milestone | Replace with dated experience articles and separate education |
| Counters | Counts of projects, roles, and degrees consume attention without demonstrating impact | Remove; retain relevant sourced professional results in context |
| Accessibility | SVG groups have focus handlers but no tab stops or keyboard activation; drag-only interaction; no skip link or reduced-motion support; content depends on D3 | Semantic HTML, native details, accessible tabs, visible focus, motion preferences, readable no-JS content |
| Mobile | Late desktop hero rules override earlier breakpoints; a minimum 20rem second column can force overflow; 48rem SVG timeline scrolls sideways | Responsive reading order; vertical architecture on phones; persistently visible compact navigation |
| Visual system | Conflicting light/dark colors, glass panels, gradients, pointer glow, large radii, and repeated shadows | One coherent paper/ink palette; flat surfaces, rules, type, and spacing |
| Maintenance | Unused CSS, repeated rules, stray `*** End Patch` marker, missing LaTeX source referenced by build script | Replace the old presentation code and update tooling/documentation |
| Missing assets | No product screenshots or recordings in the portfolio; no project-specific URLs | Verify public source URLs, reuse the available Accio image, illustrate documented architecture |
| Recruiter information | Current work and graduation are absent; actual professional impact is buried; résumé is stale | Current role in hero, clear experience, current résumé and contact actions |

No framework migration: a single document with three case studies and one small interactive system does not require a client application. Static HTML also keeps the primary evidence available before JavaScript runs.

## Phase 2 — Creative direction

**Concept:** an engineering folio with an editorial reading rhythm. Project-specific system diagrams provide the visual signature. The result should feel like someone carefully explaining their work, with the technical depth available one level below the overview.

- **Typography:** self-hosted variable Manrope, weights 400–800. Headlines use 600 with restrained negative tracking. System monospace is reserved for dates, stage labels, and technology annotations. Fluid display sizes; body copy is never scaled as part of an image.
- **Palette:** paper `#f7f5ef`, ink `#242823`, muted text `#62665d`, rust `#a84930`, rules `#d7d8ce`. TravelMate uses a flat deep-green canvas; Fashion AI has a warm neutral field; Accio has a muted sage field.
- **Spacing:** a 4px base with 8, 12, 16, 24, 32, 48, 64, and 96px intervals. A 1280px maximum reading canvas and fluid page gutters. Sections use 56px on phones and 80–96px on larger screens.
- **Layout:** asymmetrical hero and flagship; paired secondary projects; aligned experience and toolkit rows. Borders define relationships without turning every paragraph into a card.
- **Hero:** technical identity, full name, four direct actions, and a marginal note about present voice-agent work.
- **Navigation:** four visible anchors. On small screens, compact typography fits all four actions without an extra menu interaction. Sticky header offsets protect anchor targets.
- **Projects:** readable summaries and technologies, followed by native expandable notes covering problem, architecture, decisions, flow, outcome, and material tradeoffs.
- **Experience:** current role first, with employer, dates, role, location, and concrete contributions. Earlier internships remain concise. Education is separate.
- **Toolkit:** Frontend, Backend, AI, Cloud, and Data. No scores, logos, or decorative meters.
- **Interaction:** direct anchor navigation, 160ms hover/focus feedback, native disclosures, and user-controlled architecture stages. No autoplay, cursor effects, scroll hijacking, reveal gates, physics, or counters.
- **Mobile:** a single reading column; the architecture sequence stacks above its explanation; details work with touch and keyboard; the full content remains available without JavaScript.

This fits a Full Stack / AI engineer because the visual emphasis is on system boundaries, orchestration, state, evidence, and outcomes. It shows how the software works without making visualization the author's primary identity.

## Phase 3 — Information architecture

1. **Identity and current work:** role, name, proposition, résumé, social links, Mystik Science, ASU.
2. **Project index:** direct jumps to TravelMate, Fashion AI, and Accio.
3. **Selected work:** TravelMate overview and interactive six-stage architecture; Fashion AI and Accio; concise systems projects.
4. **Experience:** Mystik Science → Darwinbox → BlueJeans by Verizon → BHEL.
5. **Toolkit and education:** grouped technologies, completed ASU MSCS, BITS degree.
6. **Contact:** target roles, email, résumé, GitHub, LinkedIn, phone.

The first desktop scroll reaches TravelMate. The following scrolls expose the secondary projects. No animation or visualization must be completed to read the work. Each case study has a stable fragment URL.

## Content provenance and asset decisions

- **Current résumé:** `resume/New Resume.pdf` in the parent workspace, supplied by the user. The site publishes an identical copy at `assets/venkata-shreesh-poojari-resume.pdf`. The legacy résumé filename also contains the new PDF to preserve existing inbound links.
- **TravelMate:** the local `project reports/TravelMate Hackathon Project.md` provides workflow and implementation details. No public repository URL, live deployment, product screenshot, or recording was verified. The interactive illustration represents documented architecture; example prompts and payloads are explicitly labeled illustrative. It does not call AI or mapping services.
- **TravelMate metrics:** the new résumé includes percentage improvements, but the supporting brief has no evaluation method or benchmark evidence. The web case study uses implemented product outcomes instead of turning those numbers into headline claims.
- **Fashion AI:** the local `PROJECT_SUMMARY.md`, local project README, and [public repository](https://github.com/pvshreesh/FashionAI) support the AWS stack and engineering decisions. Available repository images are garment inputs, not product screenshots. The diagram represents the architecture; no product capture is fabricated.
- **Accio:** résumé evaluation figures plus the [public README](https://github.com/pvshreesh/Accio/blob/main/README.md). The project interface/citation image is reused from the README's [original attachment](https://github.com/user-attachments/assets/2831bbc9-17b8-436d-ace3-f5d36cada827), downloaded locally and loaded only when needed. The caption identifies its source. The evaluation numbers are identified as résumé-reported project evaluation, not independently reproduced benchmarks.
- **Professional results:** the new résumé supplies employer dates, role names, and Darwinbox/BlueJeans outcomes. No invented users, adoption, revenue, or production-scale claims were added.
- **Other systems work:** original repository descriptions of graph-based taxi analytics and automated warehouse planning. The NBA visualization project is omitted to sharpen the engineering story.
- **Font:** Manrope Latin variable WOFF2, with its SIL Open Font License included in `assets/manrope-LICENSE.txt`.

## Phase 4 — Implementation

The site remains semantic HTML, one CSS file, and one deferred browser script. D3 and all other production JavaScript dependencies were removed. Architecture links progressively become ARIA tabs with arrow/Home/End/Space keyboard support and deep links. Without JavaScript, all stages render as regular sections. Case studies use native `details`/`summary`.

A small Node preview server serves only public files. The build copies HTML, CSS, JavaScript, and assets to `dist/`, keeping source documentation, tests, and packages out of deployment. Playwright and axe are development-only dependencies. Fonts and the project image are served locally; there are no third-party requests on initial load.

## Phase 5 — Quality and self-critique

See `QUALITY.md` for the final verified results, limitations, and refinement decisions. The reproducible browser check and screenshots are generated with `npm test`.
