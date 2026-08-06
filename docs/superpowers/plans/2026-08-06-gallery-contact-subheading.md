# Gallery & Contact Subheading Copy Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the last two Lorem ipsum subheading paragraphs on the site — Gallery page and Contact page — with real copy.

**Architecture:** Pure static-content edits — two plain string replacements in two existing server components. No new components, props, state, or logic.

**Tech Stack:** Next.js App Router (TypeScript, server components), no test framework for prose content — verification is via `pnpm typecheck`, `pnpm lint`, and grep-based content checks.

## Global Constraints

- Gallery page (`app/gallery/page.tsx`) subheading must be exactly: `A look at recent bricklaying, paving, tiling, and general maintenance work completed across Perth.` — evergreen wording, no "coming soon"/pending-photos language.
- Contact page (`app/contact/page.tsx`) intro paragraph must be exactly: `Tell us about the job and we'll get back to you with a free, no-obligation quote — servicing homes and businesses within 30km of Caversham.`
- Out of scope: the Contact page's separate Service Area sidebar paragraph (already resolved in an earlier pass) and anything else on either page — only the one named `<p>` per file changes.

---

### Task 1: Replace Gallery and Contact subheading copy

**Files:**
- Modify: `app/gallery/page.tsx`
- Modify: `app/contact/page.tsx`

**Interfaces:** None — no shared types or functions involved, plain JSX text content only.

- [ ] **Step 1: Replace the Gallery page subheading**

In `app/gallery/page.tsx`, find:

```tsx
        <p className="text-muted-foreground">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Real photos
          of completed work go here — see PLAN.md &gt; Blocking Items.
        </p>
```

Replace with:

```tsx
        <p className="text-muted-foreground">
          A look at recent bricklaying, paving, tiling, and general
          maintenance work completed across Perth.
        </p>
```

- [ ] **Step 2: Replace the Contact page intro paragraph**

In `app/contact/page.tsx`, find:

```tsx
      <p className="mb-10 max-w-2xl text-muted-foreground">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Placeholder
        intro copy — written in PLAN.md Phase 3.
      </p>
```

Replace with:

```tsx
      <p className="mb-10 max-w-2xl text-muted-foreground">
        Tell us about the job and we&apos;ll get back to you with a free,
        no-obligation quote — servicing homes and businesses within 30km of
        Caversham.
      </p>
```

Note the `&apos;` entity for the apostrophe in "we'll", matching this codebase's existing convention for apostrophes inside JSX text (see e.g. `app/page.tsx`'s "Perth's" usage).

- [ ] **Step 3: Verify the placeholders are gone and new copy is present**

Run:
```bash
grep -rn "Lorem ipsum" app/gallery/page.tsx app/contact/page.tsx
```
Expected: no matches.

Run:
```bash
grep -c "recent bricklaying, paving, tiling" app/gallery/page.tsx
grep -c "servicing homes and businesses within 30km of" app/contact/page.tsx
```
Expected: `1` for each.

- [ ] **Step 4: Confirm the Contact page's Service Area sidebar text is untouched**

Run:
```bash
grep -n "Within 30km of Caversham, WA." app/contact/page.tsx
```
Expected: one match (this is the separate sidebar paragraph from an earlier pass — confirming Step 2 didn't accidentally duplicate or remove it).

- [ ] **Step 5: Typecheck and lint**

Run: `pnpm typecheck && pnpm lint`
Expected: both exit 0.

- [ ] **Step 6: Visual check**

With the dev server running, open `/gallery` and `/contact` and confirm each shows its new copy under the H1, and that the Contact page's sidebar "Service Area" text is still present and unchanged.

- [ ] **Step 7: Commit**

```bash
git add app/gallery/page.tsx app/contact/page.tsx
git commit -m "content: replace Gallery and Contact page subheading placeholders"
```

---

## Final Verification

- [ ] `pnpm typecheck && pnpm lint` from a clean state — both exit 0.
- [ ] `grep -rn "Lorem ipsum" app/gallery/page.tsx app/contact/page.tsx` — no matches.
- [ ] Visually confirm both pages in a browser.
