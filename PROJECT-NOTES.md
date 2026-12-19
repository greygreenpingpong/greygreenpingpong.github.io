# 銀青乒乓 Website: Project Notes

Last updated: 19 December 2026

## How to use this file
Paste this whole file at the start of a new chat with Claude and say:
"These are my project notes. Please read them and continue helping me from 'Next steps'."
At the end of each session, ask Claude to update this file.

---

## 1. The project

**銀青乒乓 Grey and Green Ping Pong Project**
- Independent community arts project in Hong Kong, active since at least 2014.
- Builds a conversation platform between older ("grey") and younger ("green") generations through art and creative workshops: equal, two-way, ordinary, easy and embodied. Mission: "Creative Aging".
- Curator: 俞若玫 Cally Yu.
- Old website: greygreenpingpong.wordpress.com. The login is LOST, but the site is still public.

**身知年華：長者創意舞動 Embodied Knowing: Creative Dance in Later Life** (the recent project)
- A community arts project rooted in creative dance and somatic movement.
- Pilot: 《身知年華．安「身」之所》 "The Body Knows Home" at Choi Hung Estate 彩虹邨 (literally "rainbow estate"). 15 older residents from the estate and nearby, 20 workshops.
- After the pilot: a documentary screening, solos and group dances, then training workshops and sharing sessions.
- Team: 梁海頤 Alysa Leung, 俞若玫 Cally Yu, 周亮 Jamie Chau.
- Partners: 循道衛理楊震社會服務處彩虹長者綜合服務中心; 九龍城浸信會彩坪閱覽室; 嶺南大學文化研究系.
- Funded by: 社區伙伴 Partnerships for Community Development.

**Website goal:** a main site for 銀青乒乓 with 身知年華 as a subpage. 身知年華 should ALSO exist as a standalone site, using the same content written once.

---

## 2. About me and how I like to work
- I'm Jamie Chau (GitHub: JamieChau-HK). I'm not a coder. I work in GitHub Codespaces in the browser.
- Please discuss first, then give step-by-step instructions.
- What works best: Claude gives ONE setup script (`setup-partX.sh`) that writes all the files using heredocs. I create it at the top level of the repo, run `bash setup-partX.sh`, then `rm setup-partX.sh`. Creating files one by one caused nested-folder mistakes.
- I run git commands one at a time.
- The look I want: poetic, performance-related, community arts; headlines NOT too big; animation with real aesthetic sense; a rainbow motif for Choi Hung Estate.
- Bilingual: Traditional Chinese (Hong Kong context) and English.

---

## 3. Technical setup
- Framework: Astro (static site). Hosting: GitHub Pages, deployed by GitHub Actions. Cost: free.
- GitHub organisation: `greygreenpingpong`
- Repository: `greygreenpingpong.github.io` (renamed from `greygreenpingpong`)
- Live site: https://greygreenpingpong.github.io/
- The Codespace folder is still `/workspaces/greygreenpingpong` (old name; this is fine).
- `astro.config.mjs`: `site: 'https://greygreenpingpong.github.io'`, with no `base`.
- `.github/workflows/deploy.yml` uses `actions/checkout@v7`, `withastro/action@v6` and `actions/deploy-pages@v5`. The Pages source is set to "GitHub Actions".
- Languages: Chinese (`zh-hk`) at the root, English under `/en/`. Interface words live in `src/i18n/ui.ts` (helpers: `t()`, `localePath()`, `pathFor()`).
- The `name` in `package.json` is still "site-temp" (harmless).

---

## 4. File map
- `src/i18n/ui.ts`: menu labels and other interface words, in both languages
- `src/layouts/Base.astro`: shared header, menu, language switch, A+ larger-text button, footer, font loading, brush-reveal script. Props: `lang`, `title`, `description`, `theme` (`rally` | `trace` | `archive`).
- `src/styles/global.css`: main colours, fonts, paper grain, header, rally hero, cards, footer
- `src/styles/ek.css`: 身知年華 theme
- `src/styles/archive.css`: 過去計劃 theme
- `src/components/RallyHero.astro`: homepage ping-pong canvas animation
- `src/components/ek/EKPage.astro`: the whole 身知年華 page body (shared by both languages)
- `src/components/ek/SilkRibbon.astro`: the rainbow silk ribbon canvas (a `<silk-ribbon>` custom element)
- `src/components/archive/PastProjects.astro`: the 過去計劃 timeline with filters
- `src/data/embodied-knowing.ts`: ALL 身知年華 text in both languages (reuse this for the standalone site)
- `src/data/past-projects.ts`: ALL 過去計劃 entries in both languages
- `src/pages/`: `index`, `about`, `embodied-knowing/index`, `past-projects`, plus the same set under `en/`
- `public/images/ek/banner.jpg` (wide banner) and `public/images/ek/square.jpg` (round hand key visual)

---

## 5. Design system
- **Fonts (Google Fonts):**
  - LXGW WenKai TC 霞鶩文楷 for titles and poetry (`--font-poem`)
  - Noto Serif TC for body text (`--font-body`)
  - Cormorant Garamond, often italic, for English titles and poetry (`--font-latin`)
- **Main palette** (`:root` in `global.css`): ink `#2a2b27`, grey `#8a8f87`, green `#3d6b55`, olive `#a89e74` (a nod to the old site), paper `#f6f3ea`. A paper-grain overlay sits on top (`body::before`).
- **Three themes:**
  - Rally: the main site
  - Trace: 身知年華, colours taken from the key visual
  - Archive: 過去計劃, sepia paper
- **身知年華 colours:** vermilion `#d9442b` / `#b0331d`, ribbon pink, peach `#c8714a`, pale blue `#9dbfd6`, cream `#f8f1e4`.
- **彩虹邨 rainbow:** `#e9796b` `#f2a562` `#f3d36b` `#8cc5a0` `#7fb3d5` `#a99bd3`.
- **Interactions:**
  - Rally hero: an 8-shot canvas rally. 銀青 / 乒乓 stand vertically on either side of the table. The ball turns from grey to green as it crosses, leaving ink trails, bounce ripples and fading "memory" traces. There's a pause / 再來一局 button.
  - Silk ribbon: twists between rainbow stripes and pink, with rainbow threads alongside. It flows with scroll and bends towards the pointer or finger.
  - Brush reveal: add `data-brush` to any element and its text appears character by character.
  - Scroll-driven effects in newer browsers: archive cards rise in and the timeline thread draws.
  - Vertical text (直排) for the Chinese poem and some titles.
- **Accessibility:** A+ larger-text button (remembered between visits), skip link, alt text, and a still version of everything when "reduce motion" is on.
- **Banner:** framed (max about 54rem). Phones show the square visual instead (max about 24rem).

---

## 6. Pages (status)
- **Home** (`/`, `/en/`): rally hero, intro paragraph, cards for 身知年華 (with key visual and rainbow edge) and 過去計劃.
- **About** (`/about/`): placeholder only.
- **身知年華** (`/embodied-knowing/`): full content from the Instagram launch text: opening poem, about, pilot, what comes next, team, partners, funder.
- **過去計劃** (`/past-projects/`): seven entries, 2014–2018, as paper cards with seals and filters (全部 / 工作坊 / 展覽 / 交流).
- **Last completed step:** Part 3d (rainbow ribbon, framed banner, archive timeline). Check that it's published: Actions tab should show a green tick.

---

## 7. Draft text to confirm
- Homepage intro: Claude's wording, adapted from the old About page.
- Footer tagline 跨代社區藝術計劃 / "An intergenerational community arts project": placeholder.
- 過去計劃 one-line descriptions and English subtitles are drafts. Only "Glowing Memories" is the official English title. The 開口笑 and 又鼓又畫 entries are thin.
- 身知年華 language mismatch: Chinese 用動作記下回憶 vs English "Writing memories into words".

---

## 8. Next steps
1. **Part 4: the standalone 身知年華 site.** Reuse `src/data/embodied-knowing.ts` and the `ek` components. Add a canonical link pointing to the main site's page. CAUTION: an org repo named `embodied-knowing` would publish at `greygreenpingpong.github.io/embodied-knowing/`, which clashes with the main site's subpage. Choose another repo name, or a custom domain / subdomain.
2. **Bring over the old WordPress posts and photos** without the login, e.g. through the public WordPress.com API from the Codespace.
3. **Instagram handle** for the 身知年華 "follow us" link (still needed).
4. **Contact details:** intentionally left blank for now.
5. **Main-site credits:** to fill in later.
6. **About page content.**
7. **Ideas from the first discussion, not built yet:**
   - oral history archive (Cantonese audio + transcript + English translation)
   - gesture archive (short movement clips linked to memories)
   - collective-memory map / timeline
   - process / rehearsal diary
   - methods toolkit
   - "join us" page (phone / WhatsApp)
   - ethics and consent statement, with tiered consent (name / face / voice) and easy takedown
8. **Optional:** custom domain (.hk etc.); rename `package.json` "site-temp".

---

## 9. Troubleshooting
- "Another astro dev server is already running": run `npx astro dev stop`.
- Terminal not responding: press Enter, or press Ctrl+C to stop a running preview.
- "Could not import" / file not found: list the files with
  `find . -type f -not -path "./node_modules/*" -not -path "./.git/*" -not -path "./.astro/*"`
- To preview: `npm run dev`, then click "Open in Browser" (or Ports tab → port 4321).
- To publish, run one at a time: `git add -A`, then `git commit -m "message"`, then `git push`. Then check the Actions tab for a green tick.
- The live site can take a few minutes to update.
