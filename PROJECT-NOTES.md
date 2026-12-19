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
- Pilot: 《身知年華．安「身」之所》 "The Body Knows Home" at Choi Hung Estate 彩虹邨. 15 older residents from the estate and nearby, 20 workshops.
- After the pilot: a documentary screening, solos and group dances, then training workshops and sharing sessions.
- Team: 梁海頤 Alysa Leung, 俞若玫 Cally Yu, 周亮 Jamie Chau.
- Partners: 循道衛理楊震社會服務處彩虹長者綜合服務中心; 九龍城浸信會彩坪閱覽室; 嶺南大學文化研究系.
- Funded by: 社區伙伴 Partnerships for Community Development.
- All participants were interviewed (life and work stories), plus a few neighbourhood stories. All consent has been given.

**Website goal:** a main site for 銀青乒乓 with 身知年華 as a subpage. 身知年華 should ALSO exist as a standalone site, using the same content written once.

---

## 2. About me and how I like to work
- I'm Jamie Chau (GitHub: JamieChau-HK). I'm not a coder. I work in GitHub Codespaces in the browser.
- Please discuss first, then give step-by-step instructions.
- What works best: Claude gives ONE setup script (`setup-partX.sh`) that writes or patches all the files. I create it at the top level of the repo, run `bash setup-partX.sh`, then `rm setup-partX.sh`. Creating files one by one caused nested-folder mistakes.
- I run git commands one at a time, and run `git status` before publishing.
- The look I want: poetic, performance-related, community arts; headlines NOT too big; animation with real aesthetic sense; a rainbow motif for Choi Hung Estate. Cartoon looks feel silly; prefer realistic or cinematic.
- Bilingual: Traditional Chinese (Hong Kong context) and English.

---

## 3. Technical setup
- Framework: Astro (static site). Hosting: GitHub Pages, deployed by GitHub Actions. Cost: free.
- GitHub organisation: `greygreenpingpong`
- Repository: `greygreenpingpong.github.io` (PUBLIC: anything committed can be read by anyone)
- Live site: https://greygreenpingpong.github.io/
- The Codespace folder is still `/workspaces/greygreenpingpong` (old name; this is fine).
- `astro.config.mjs`: `site: 'https://greygreenpingpong.github.io'`, with no `base`.
- `.github/workflows/deploy.yml` uses `actions/checkout@v7`, `withastro/action@v6` and `actions/deploy-pages@v5`. The Pages source is set to "GitHub Actions".
- Languages: Chinese (`zh-hk`) at the root, English under `/en/`. Interface words live in `src/i18n/ui.ts` (helpers: `t()`, `localePath()`, `pathFor()`).
- `package.json`: `name` is still "site-temp" (harmless). `esbuild` was added as a devDependency (needed by the lock script).

---

## 4. File map
**Main site**
- `src/i18n/ui.ts`: menu labels and other interface words, in both languages
- `src/layouts/Base.astro`: shared header, menu, language switch, A+ larger-text button, footer, font loading, brush-reveal script. Props: `lang`, `title`, `description`, `theme` (`rally` | `trace` | `archive`).
- `src/styles/global.css`: main colours, fonts, paper grain, header, rally hero, cards, footer
- `src/styles/ek.css`: 身知年華 theme
- `src/styles/archive.css`: 過去計劃 theme
- `src/components/RallyHero.astro`: homepage ping-pong canvas animation
- `src/components/ek/EKPage.astro`: the whole 身知年華 page body (shared by both languages). Contains a link slot below the banner that loads `StoriesLink.astro` through `import.meta.glob`, so it shows only if that file exists.
- `src/components/ek/SilkRibbon.astro`: the rainbow silk ribbon canvas (a `<silk-ribbon>` custom element)
- `src/components/archive/PastProjects.astro`: the 過去計劃 timeline with filters
- `src/data/embodied-knowing.ts`: ALL 身知年華 text in both languages (reuse this for the standalone site)
- `src/data/past-projects.ts`: ALL 過去計劃 entries in both languages
- `src/pages/`: `index`, `about`, `embodied-knowing/index`, `embodied-knowing/stories`, `past-projects`, plus the same set under `en/`
- `public/images/ek/banner.jpg` (wide banner, now on all screens) and `public/images/ek/square.jpg` (round hand, used only on the homepage card)

**身體記得 stories page** (`/embodied-knowing/stories/`, `/en/embodied-knowing/stories/`)
- `src/data/stories.ts`: PRIVATE (gitignored). All story content: stories, decades, day moments, 那個年代 context notes. Never committed.
- `src/data/stories-ui.ts`: public interface words only (lock screen, tabs, labels, speed buttons, link text)
- `src/data/stories-status.json`: `{ "locked": true }` or `false`. Written by the lock script.
- `src/components/stories/StoriesPage.astro`: page shell, lock screen, and all the interactive code (loom, decades, day scene, story dialog). Builds the page in the browser after unlocking.
- `src/components/stories/StoriesLink.astro`: the link shown below the 身知年華 banner (with 確認中・需要密碼 while locked)
- `src/components/stories/stories.css`: all stories-page styles
- `scripts/lock-stories.mjs`: locks (encrypts) `stories.ts` plus portraits into `public/stories-locked.json`. `--open` publishes without a password.
- `scripts/make-portraits.mjs`: makes woven-thread portrait SVGs from photos
- `public/stories-locked.json`: the ONLY published copy of the stories (encrypted)
- `public/images/stories/`: PRIVATE (gitignored) generated portrait SVGs; they're packed into the locked file
- `portraits-private/`: PRIVATE original photos. NEVER publish.
- `.gitignore` keeps these private: `src/data/stories.ts`, `public/images/stories/`, `.stories-tmp.mjs`, `portraits-private/`

---

## 5. Design system
- **Fonts (Google Fonts):**
  - LXGW WenKai TC 霞鶩文楷 for titles and poetry (`--font-poem`)
  - Noto Serif TC for body text (`--font-body`)
  - Cormorant Garamond, often italic, for English titles and poetry (`--font-latin`)
- **Main palette** (`:root` in `global.css`): ink `#2a2b27`, grey `#8a8f87`, green `#3d6b55`, olive `#a89e74`, paper `#f6f3ea`. Paper-grain overlay (`body::before`).
- **Three themes:** Rally (main site), Trace (身知年華, also the stories page), Archive (過去計劃, sepia paper).
- **身知年華 colours:** vermilion `#d9442b` / `#b0331d`, ribbon pink, peach `#c8714a`, pale blue `#9dbfd6`, cream `#f8f1e4`.
- **彩虹邨 rainbow:** `#e9796b` `#f2a562` `#f3d36b` `#8cc5a0` `#7fb3d5` `#a99bd3`. Muted "real paint" version for the day scene: `#c46a5c` `#d08e5c` `#d6b86a` `#86a98a` `#7398b5` `#8d85b0`.
- **Interactions (main site):**
  - Rally hero: 8-shot canvas rally, ball turns grey to green, ink trails, ripples, memory traces, pause / 再來一局.
  - Silk ribbon: rainbow and pink twist, flows with scroll, bends towards pointer.
  - Brush reveal: `data-brush` on any element.
  - Scroll-driven archive cards and timeline thread.
  - Vertical text (直排) for the Chinese poem and some titles.
- **Stories page interactions:**
  - **人物之線 Threads (loom):** each person is a braid of three strands (their colour, a pale tint, a fine rainbow strand) with frayed ends, on faint crossing weft threads. Knots are one per decade entry plus one per gesture. Threads lean towards the pointer. Hover or focus lifts one thread, dims the others, and "embroiders" their quote along it. When idle, quotes appear one by one ("whispers"), so phones see them too.
  - **年代 Decades:** rainbow timeline with 那個年代 context notes.
  - **一日 A day:** realistic, cinematic canvas scene.
    - The scene: a large estate block with muted rainbow bands and a detailed facade (curtains, air-conditioners, laundry, stains, roof tanks); ground-floor market, clinic and café that open and close; a rooftop basketball court foreground with a hoop and a court lamp; far hazy blocks, a school with a flag, hills, and the sea with 阿海's boat (lamp and fish at night).
    - Light and weather: realistic sky, sun and moon with sea reflections, drifting noise clouds, stars, dawn mist, birds at dawn and dusk. Windows light up at night (some TV-blue flicker). Vignette and film grain.
    - Moments: a soft light at the place, a hairline up to a small dark name tag, and a caption with ink-reveal text and a "閱讀故事" button.
    - Controls: drag the scene, the time bar, or the coloured marks. Play / pause, with speed 慢 / 中 / 快 (0.2 / 0.35 / 0.75 hours per second; Medium is the default, and the choice is remembered). Playback lingers near each moment.
  - **Story dialog:** woven-thread portrait (lines "weave" in), quote revealed like ink, story, gesture tags, previous / next.
  - **Lock screen:** title, 「此頁正在與參加者確認中」 / "This page is being reviewed with participants", password box. Stays unlocked for the browser session.
- **Accessibility:** A+ larger-text button, skip link, alt text, still versions when "reduce motion" is on (also on the stories page: no autoplay, static scenes), keyboard-usable tabs, threads and marks.
- **Banner on 身知年華:** the wide banner on all screens. Framed (max ~54rem) on laptops, edge to edge on phones.

---

## 6. Pages (status)
- **Home** (`/`, `/en/`): rally hero, intro paragraph, cards for 身知年華 (round hand key visual, rainbow edge) and 過去計劃.
- **About** (`/about/`): placeholder only.
- **身知年華** (`/embodied-knowing/`): full content from the Instagram launch text. Link to the stories page below the banner (shows "確認中・需要密碼" while locked).
- **身體記得 stories** (`/embodied-knowing/stories/`): TRIAL, password-locked. Three stories with placeholder names; the other participants are hidden for now.
- **過去計劃** (`/past-projects/`): seven entries, 2014–2018, paper cards with seals and filters.
- **Last completed step:** Part 5i (day-scene speed control). Earlier this session: 5a banner + trial stories page; 5b loom threads, painted day, stories link; 5c new quote for 阿玫; 5d password lock; 5e/5f visible password prompt; 5g link always shown; 5h realistic day scene.
- **To verify:** that the last push went through (Actions tab green tick), the live stories page shows the password box, and the link appears under the 身知年華 banner.

---

## 7. Stories: content rules and status
**Editorial rules (agreed)**
- Raw interview notes NEVER go into the repo or online. Only edited, participant-approved public versions go into `stories.ts`.
- Never publish:
  - health details (mental illness, medication, diagnoses, surgery)
  - family and marriage matters
  - the link between 玉蓮 and the 陳健康 case
  - comments about other participants
  - Cally's private observations
- Display nicknames only (no full names). Faces are shown only as woven-thread portraits made from photos; original photos stay private.

**Trial stories (placeholder names → real nicknames, internal only)**
- 阿海 = 萍萍: fisher childhood at 滘西洲, Sai Kung; factory 啤工. Quote: 「魚好聰明，唔好以為你有光，佢哋就會過嚟。」
- 阿聲 = 斯斯: university law faculty admin; life with her mother; the radio. Quote (her English): "It's always empty. It's always reserved something for them." Dance: "A dance for the absent one".
- 阿玫 = 小龍女 / 哈哈笑 (玉蓮): volunteer ambassador escorting elders to the doctor; SLR photography; latte-art roses. Quote: 「被我照顧嘅長者都好開心，我識得逗佢哋。」 (Alternative, only with her OK: 「楊震幫了我，在我最不開心嘅時候。」)

**Still to confirm**
- All three edited stories and quotes, with the participants and against the recordings (quotes are Cantonese renderings of the notes).
- Years marked 約 and all 一日 times are guesses.
- 那個年代 context notes are drafts (fact-check).
- 萍萍 appears twice in the notes (五金 and 啤工): same person?
- 玉蓮 is listed as 車衫 but says she didn't work after moving: was 車衫 when she was young?
- 萍萍's loss of her sisters is left out; only add a gentle line if she agrees.

**Other participants (hidden for now):** 梅花 (boutique 老闆娘), 華姐, 蔡許美瑞, 紅豆 (車仔麵), 馨馨 (教書, 80+), 葉燕珍 (醫院搬運工), 簡玉杏 Ann (時裝設計), 朱琼馨 (外賣), 周瑋羚 (水墨畫教師/車衣), 尹蕙珍 (91), 余愛香 (雜貨店老闆娘), 惠珍 Candy. For each, collect:
- display nickname
- work (中/英)
- roughly when they started working
- one moment in a day, with its time and place (sea / school / market / home / clinic / cafe)
- one gesture
- one quote checked against the recording
- a short public story (80–150 字)
- a front-facing photo

---

## 8. Draft text to confirm (main site)
- Homepage intro: Claude's wording, adapted from the old About page.
- Footer tagline 跨代社區藝術計劃 / "An intergenerational community arts project": placeholder.
- 過去計劃 one-line descriptions and English subtitles are drafts. Only "Glowing Memories" is official. 開口笑 and 又鼓又畫 entries are thin.
- 身知年華 language mismatch: Chinese 用動作記下回憶 vs English "Writing memories into words".

---

## 9. Next steps
1. **Verify the locked stories page is live** (see section 6).
2. **Confirm the three stories** with participants; then swap the placeholder names for nicknames.
3. **Collect the other participants' stories** (fields in section 7), add them to `stories.ts`, re-lock, publish.
4. **Real portraits:** put photos in `portraits-private/` named `<id>.jpg`, run `node scripts/make-portraits.mjs sea radio rose …`, then re-lock and publish.
5. **Neighbourhood stories** (only a few): decide how to show them (e.g. moments in the day scene, or short interludes).
6. **When approved:** `node scripts/lock-stories.mjs --open`, then publish. The lock disappears and the link drops the password note. Remove the trial notice.
7. **Optional:** a photographic version of the day scene using our own estate photo (with rights), with time-of-day light and windows over it.
8. **Standalone 身知年華 site** (formerly "Part 4"): reuse `src/data/embodied-knowing.ts` and the `ek` components (and decide whether it includes the stories page). Add a canonical link to the main site's page. CAUTION: an org repo named `embodied-knowing` would publish at `greygreenpingpong.github.io/embodied-knowing/`, which clashes with the main site's subpage. Choose another repo name, or a custom domain / subdomain.
9. **Bring over the old WordPress posts and photos** without the login, e.g. through the public WordPress.com API.
10. **Instagram handle** for the 身知年華 "follow us" link.
11. **Contact details:** intentionally blank for now. **Main-site credits** and **About page** content: later.
12. **Ideas not built yet:** oral history archive (Cantonese audio + transcript + English), gesture archive (short movement clips), collective-memory map, rehearsal diary, methods toolkit, "join us" page (phone / WhatsApp), ethics and consent statement with tiered consent (name / face / voice) and easy takedown.
13. **Optional:** custom domain (.hk etc.); rename `package.json` "site-temp".

---

## 10. Everyday workflows
**Edit the stories**
1. Edit `src/data/stories.ts`.
2. (If there are new photos) `node scripts/make-portraits.mjs <ids>`
3. `node scripts/lock-stories.mjs`: type the password twice (a `*` shows per letter) and wait for "✓ N stories locked".
4. `git status` (must NOT list `stories.ts`, `public/images/stories` or `portraits-private`), then `git add -A`, `git commit -m "…"`, `git push`.

If you skip step 3, the live site keeps the old version.

**Change the password:** run the lock script again with the new password, then publish. Older locked copies stay in GitHub's history.

**The password:** kept by Jamie and the team. Deliberately NOT written in this file.

---

## 11. Troubleshooting
- "Another astro dev server is already running": run `npx astro dev stop`.
- Terminal not responding: press Enter, or press Ctrl+C to stop a running preview.
- "Could not import" / file not found: list the files with
  `find . -type f -not -path "./node_modules/*" -not -path "./.git/*" -not -path "./.astro/*"`
- To preview: `npm run dev`, then click "Open in Browser" (or Ports tab → port 4321). Restart the preview after running the lock script.
- To publish, run one at a time: `git status`, `git add -A`, `git commit -m "message"`, `git push`. Then check the Actions tab for a green tick. The live site can take a few minutes to update.
- Lock script says "Needs esbuild": run `npm install --save-dev esbuild`.
- Only type the password AFTER the `Password:` line appears. If it was typed into the terminal by mistake, run `history -c`.
- Stories page shows 暫時未能載入: `public/stories-locked.json` is missing. Run the lock script and publish.
- The stories link or page doesn't appear live: the stories files haven't been pushed yet, or the Actions run failed (open the run and copy the red error lines).
- To see the phone layout in the preview: press F12, then Ctrl+Shift+M.
