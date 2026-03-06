## What changed

Modified `Nav.svelte` to change the site logo container from an `<h1>` to a `<div>`, and promoted secondary headings (`<h2>`) to primary headings (`<h1>`) in the Homepage chart, Records page, and Record Detail micro-page.

## Issue

**#4** Ensure unique H1 tags across all pages

🟡 **Severity:** medium
**Category:** `seo`
**Rule:** [`uniqueness-and-presence-h1-tags`](https://docs.squirrelscan.com/rules/uniqueness-and-presence-h1-tags)

### Why this was flagged

The site used an `<h1>` for the logo in the navigation menu, causing every page to have an `<h1>` that didn't describe the page content, and often resulting in multiple `<h1>` tags when the page also had its own header. Additionally, several key pages were missing their primary `<h1>` tag entirely.

## How it was fixed

- Changed `src/lib/components/Nav.svelte`: Demoted logo from `<h1>` to `<div>`.
- Changed `src/routes/(main)/records/+page.svelte`: Promoted "Records" title to `<h1>`.
- Changed `src/lib/components/info-graphics/fossil-fuels-renewables/Chart.svelte`: Promoted homepage hero title to `<h1>`.
- Changed `src/routes/(micro)/record/[id]/+page.svelte`: Promoted record descriptive title to `<h1>`.

## Validation

- [ ] Lint passes
- [ ] Build succeeds
- [ ] Tests pass (or N/A)
- [x] Change is minimal and focused
