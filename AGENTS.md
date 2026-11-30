# Project Rules

## Structure and Data

- Use `app` for page composition, `components` for UI, and `lib` for data and shared logic.
- Keep display data in one place. Reference language-independent constants from `lib/constants` and translations from `lib/i18n/dictionaries`.

## Code and Colors

- Use line breaks and indentation to show JSX hierarchy. Put each attribute on its own line when a tag has many attributes.
- Use `white`, `black`, `lime`, and `purple` from `app/globals.css`. Do not add aliases for the same color.

## Icons

- Take every icon from `react-icons`. Do not inline an SVG or use a text glyph such as `⟶`.
- Use `MdOutlineKeyboardArrowRight` for every right arrow, and the matching `MdOutlineKeyboardArrowDown`, `Left`, or `Up` for the other directions. Do not draw one with rotated borders.
- Size an icon with `h-` and `w-`, not `text-`. Add `flex-none` when it sits beside text inside a flex container.

## CSS Modules

- Nest every rule inside one parent class, and put that class on the component's outermost tag.
- Use `&` when the selector attaches to the parent itself: `&:hover`, `&:after`, `& > span`. Keep low-specificity resets as `:where(&) a { ... }`.

## Tailwind

- Keep a `className` on one line. Wrap it into two lines only when the class list itself exceeds 120 characters: base classes first, then `transition-`, states (`hover:`, `focus-visible:`, `motion-reduce:`, `aria-`) and breakpoints. 
- Use arbitrary values (`h-[16.4vw]`, `h-[48px]`), not the rem-based canonical classes (`h-12`). Ignore the editor hint that suggests them.
- Never name a variable after a utility (`underline`, `grid`). Tailwind scans source text and would emit unused CSS.

## Sizing

- Express sizes, spacing, and font sizes as `vw` so they scale with the viewport width. Do not fix them in `px`.
- Convert from the design mock with `px ÷ mock width × 100`. The mock is 390px wide for mobile and 1920px for desktop, so `24px` becomes `6.15vw` in the base rules and `1.25vw` inside the `min-width` block.
- Scale border widths of 2px or more too, with a 1px floor. Leave a 1px border in `px` (`border`, `1px solid`). Use `border-[length:var(--line-2)]` from `app/globals.css` for a border that is 2px in the mock. Browsers round a border width down to whole pixels, so convert with `(px + 0.5) ÷ mock width × 100`: `2px` becomes `max(1px, .64vw)` in the base rules and `max(1px, .13vw)` inside the `min-width` block.
- Do not let a `clip-path` edge run along a border. Push the polygon 1px outside the box on the straight sides so it cuts only the corners.
- Keep `px` only where a value must not scale: 1px borders, focus outlines, and the 44px minimum tap target.

## Responsive Layout

- Write mobile-first: mobile values in the base rules, desktop values in a `@media(min-width:761px)` block nested inside the rule it overrides (Tailwind: the `desktop:` variant).
- Use `min-width` only. Never add `max-width`.
- Desktop-only elements: `display: none` in the base rules, the rest inside the `min-width` block.

## Stacking Order

- Never use a negative `z-index` (`z-index: -1`, `-z-10`, `-z-[1]`).
- To put a layer behind the content, draw it as the element's own `background`, or place it earlier in the DOM and give the content above it `position: relative`.

## Comments

- Write in the language of the request. Briefly explain what each major type, data definition, or function does, using plain language a beginner can understand. Prefer one line; use up to three when needed.
- For single-line comments in Japanese, omit the final Japanese full stop (`。`). This rule does not apply to other languages.
- Use `//` in JS/TS, `{/* ... */}` in JSX, and `/* ... */` in CSS. Do not use JSDoc.
- Describe the role of the code, not its syntax line by line. Add reasons or pitfalls only when needed. Do not recount history or rejected alternatives, copy design specs, or use references that lack standalone meaning.
- Do not add a comment each time you fix or change code. Leave existing comments as short as they are; do not lengthen them to explain the change. Explain what you changed in your reply, not in the code.
- No dividers, emoji, bold, or other decoration. Put any necessary Figma link once at the top of the file.

Use these formats for comments that identify roles:

- **Component headers:** Describe the component's role in one line at the top, above `"use client"`, followed by one blank line.
- **JSX blocks:** Add a short name only, such as `{/* News list */}`, to meaningful blocks, not every element. Do not append where the block appears, how it is laid out, or how it behaves: write `{/* モバイルメニューの一覧 */}`, not `{/* モバイルメニューの一覧。ヘッダーのすぐ下に、左右の余白の内側いっぱいで出す */}`.
- **Member notes:** For types, enums, inline parameter object types, and object constants with one member per line, comment only where needed, at the end of the line. Align `//` within each block. Shorten long notes instead of wrapping them.

The locale list and language-addition instructions at the top of `lib/i18n/config.ts` are exempt from the comment line limit.
