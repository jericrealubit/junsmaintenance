# Gallery & Contact page subheading copy — design

## Context

Two pages still show hardcoded Lorem ipsum under their H1: the Gallery page (`app/gallery/page.tsx`) and the Contact page (`app/contact/page.tsx`, its own intro paragraph — distinct from the Service Area sidebar text and the CTASection subheading, both already resolved in an earlier pass). This closes both remaining placeholders.

## Copy

**Gallery page** (`app/gallery/page.tsx`) — evergreen, no "coming soon" language so it stays accurate once real photos replace the 9 placeholder squares:
> A look at recent bricklaying, paving, tiling, and general maintenance work completed across Perth.

**Contact page** (`app/contact/page.tsx`) — reinforces free/no-obligation and the 30km service area right above the quote form, giving a hesitant visitor one more reason to fill it out:
> Tell us about the job and we'll get back to you with a free, no-obligation quote — servicing homes and businesses within 30km of Caversham.

## Implementation notes

- Both are single-paragraph string replacements — no structural, styling, or logic changes.
- `app/gallery/page.tsx`: replace the `<p className="text-muted-foreground">` block (currently Lorem ipsum + "see PLAN.md > Blocking Items" reference).
- `app/contact/page.tsx`: replace the `<p className="mb-10 max-w-2xl text-muted-foreground">` block (currently Lorem ipsum + "written in PLAN.md Phase 3" reference). Do not touch the separate Service Area sidebar paragraph on the same page (already resolved in an earlier pass) or anything else on the page.

## Verification

- `pnpm typecheck` / `pnpm lint`.
- Grep confirms no `Lorem ipsum` remains in either file.
- Visual check: `/gallery` and `/contact` show the new copy under their H1s.
