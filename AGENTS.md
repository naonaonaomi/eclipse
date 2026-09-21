# Project Rules

## Structure and Data

- Use `app` for page composition, `components` for UI, and `lib` for data and shared logic.
- Keep display data in one place. Reference language-independent constants from `lib/constants` and translations from `lib/i18n/dictionaries`.

## Code and Colors

- Use line breaks and indentation to show JSX hierarchy. Put each attribute on its own line when a tag has many attributes.
- Use `white`, `black`, `lime`, and `purple` from `app/globals.css`. Do not add aliases for the same color.

## Comments

- Write in the language of the request. Briefly explain what each major type, data definition, or function does, using plain language a beginner can understand. Prefer one line; use up to three when needed.
- For single-line comments in Japanese, omit the final Japanese full stop (`。`). This rule does not apply to other languages.
- Use `//` in JS/TS, `{/* ... */}` in JSX, and `/* ... */` in CSS. Do not use JSDoc.
- Describe the role of the code, not its syntax line by line. Add reasons or pitfalls only when needed. Do not recount history or rejected alternatives, copy design specs, or use references that lack standalone meaning.
- No dividers, emoji, bold, or other decoration. Put any necessary Figma link once at the top of the file.

Use these formats for comments that identify roles:

- **Component headers:** Describe the component's role in one line at the top, above `"use client"`.
- **JSX blocks:** Add a short name only, such as `{/* News list */}`, to meaningful blocks, not every element.
- **Member notes:** For types, enums, inline parameter object types, and object constants with one member per line, comment only where needed, at the end of the line. Align `//` within each block. Shorten long notes instead of wrapping them.

The locale list and language-addition instructions at the top of `lib/i18n/config.ts` are exempt from the comment line limit.
