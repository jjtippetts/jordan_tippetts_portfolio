# Jordan Tippetts — A life of curiosity

Personal portfolio and journal. Built with Astro 5 and Markdown; statically generated for Firebase Hosting. The existing Firebase project and `dist` hosting directory are retained.

## Development

Use Node.js 22+.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

`npm run serve` is also available as an alias for `dev`, matching the original site's command. Astro generates HTML to `dist/`.

## Writing and publishing

Each post lives in `src/content/posts/` as a Markdown file. Its file name is the URL slug. Copy an example or use this template:

```md
---
title: "My new project"
description: "A short summary"
date: 2026-12-19
category: woodworking
tags: ["cedar", "handmade"]
image: "/images/my-project.jpg"
imageAlt: "Describe the photograph"
status: In progress
draft: true
---
Write the post here using Markdown.
```

Categories: `photography`, `recipes`, `woodworking`, `software`, `adventures`, `journal`.

- Put your photos in `public/images/`; use a root-relative URL such as `/images/bird.jpg`. Supply descriptive alt text for every meaningful picture.
- See the example curry post for the recipe fields. These produce a printable recipe with an ingredient checklist.
- Photography entries can include `photography` metadata (species, location, camera, lens, settings) and a `gallery` array with `src`, `alt` and optional `caption`.
- Mark work in progress using `status: In progress`; non-sample posts with that status show up on the Now page.
- Set `draft: false` (or remove `draft`) when ready; draft posts do not appear in the generated site.
- The latest entries appear automatically in the journal and on the homepage, and topic pages update automatically.
- Sample entries use `sample: true`; remove or replace those before publishing. The six tiled illustrative images in `public/images/editorial-illustrations.webp` are AI-generated placeholder imagery, not Jordan's work. Replace the imagery in `Photo.astro` and page layouts with your own as you collect it. The original three software entries are retained as historical portfolio entries.
- Update `src/pages/now.astro` and `src/pages/about.astro` to personalize those pages. Review your existing résumé for currency before publishing.

There is no database or web login; content is maintained with Git. No Firebase Authentication, Firestore, or Storage changes are required.

## Firebase preview (does not replace the live site)

After logging into Firebase CLI with your existing account:

```sh
npm run build
firebase hosting:channel:deploy personal-website
```

The CLI prints a temporary preview URL. Review the content and preview before any live deployment.

When ready to intentionally replace the live site, merge the branch, build it, and run `firebase deploy --only hosting`. Do not run that command until you are ready for the production site to change.
