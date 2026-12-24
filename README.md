# jomiloju7-spec.github.io

Portfolio of Oluwajomiloju Dare-Esan, drawn as one continuous pipe. Built with Next.js and published as static files on GitHub Pages.

| Path | What it is |
| --- | --- |
| `site/` | The Next.js project. This is what you edit |
| `lexicon/` | Vocabulary practice app, a separate project served at `/lexicon` |
| `.github/workflows/deploy.yml` | Builds `site/`, adds `lexicon/` and publishes |

## Run it

```bash
cd site
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in site/out
npm run lint
```

## Add content

Everything on the page comes from `site/src/data/content.ts`. Add an entry to a list and the layout, the pipe and the counts in headings (`{count}`) follow. No layout edits are needed.

| To add | List | Fields |
| --- | --- | --- |
| A job, fellowship or volunteer role | `experience` | `role`, `org`, `period`, `summary`, optional `more`, `logo`, `art`, `artLabel`, `engineering` |
| Laboratory work | `lab.entries` | `title`, `date`, `question`, `did`, `matters`, optional `result`, `art` |
| A project | `projects` | `slug`, `title`, `kind`, `description`, `year`, `tech`, optional `link`, `stages` |
| A skill group | `skills.groups` | `group`, `items` |
| A certification | `certifications.entries` | `name`, `issuer`, `year`, optional `logo` |
| A hackathon | `hackathons.entries` | `name`, `issuer`, `year`, optional `logo` |
| A question in About | `about.entries` | `q`, `a` |
| A membership | `memberships` | `org`, `detail`, optional `logo` |

For example, a certification:

```ts
{ name: 'Process Simulation Basics', issuer: 'AIChE', year: '2027', logo: logos.aiche },
```

**Drawings (`art`).** `energy`, `filter`, `pen` and `camera` suit jobs, `step` and `venturi` suit lab entries. Leave `art` out for a plain pipe with a gauge. `energy` and `filter` entries get a section to themselves; `artLabel` is the caption above the drawing.

**Order.** Roles marked `engineering: true` come first, then the laboratory work, then the other roles.

**Writing.** Write like a CV: start with a verb and leave out "I". Headings say plainly what each thing is. Explain a technical term the first time it appears.

**Project stages.** Each stage is an inspection window: `{ name, does, icon }`, where `icon` is `lock`, `bars`, `branch` or `gauge`. A project without `stages` gets one gauge window.

**Logos.** Put a trimmed PNG in `site/public/logos/` named `something-logo.png`, then add it to `logos` with its size in pixels. An entry without a logo still looks finished.

**Dates.** The degree gauge fills from `education.start` to the visitor's date. Change `start` and `end` there.

**Intros.** Check the sentence under a heading still holds after adding to a list. The Hackathons one mentions one finalist place.

**CV, photo and share image.** Replace `site/public/resume.pdf`, `site/public/portrait.jpg` and `site/public/share.png` (1200 x 630, the picture shown when the link is shared).

## How the pipe works

Elements carry `data-pipe` and `data-slot` attributes that say what the pipe must meet. `site/src/lib/router.ts` measures them after layout and joins them with right-angle runs. `site/src/components/pipeline.tsx` draws the result, redraws it when the page changes size, and fills it with scroll. Below 860 px the pipe runs down the left gutter.

The font is Recursive. Set `font-variation-settings` on its own, never next to a `font:` shorthand, because the shorthand resets it.

## Publishing

Every push to `main` publishes the site. The workflow builds `site/`, copies `lexicon/` into the export untouched and deploys it to GitHub Pages. Work on a branch and merge when you are ready. In the repository settings, Pages must have its source set to "GitHub Actions".
