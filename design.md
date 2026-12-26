# Entertainment App Design System

Use this guide when building or modifying the entertainment app. Match the existing Figma screens before creating a new pattern. The UI is dark and image-led: deep navy surfaces, white text, restrained red, and Outfit typography. Let poster art carry most of the color.

The palette, spacing scale, typography presets, and reference dimensions come from Figma. The shadcn role mapping and accessibility adjustments are implementation guidance.

## 1. Theme and tokens

Use semantic shadcn utilities such as `bg-background`, `bg-card`, `text-foreground`, and `border-input` in shared components. Use palette values directly only for specific states or artwork overlays.

```css
:root {
  color-scheme: dark;

  --colors-white: #ffffff;
  --colors-black: #000000;
  --colors-blue-950: #10141e;
  --colors-blue-900: #161d2f;
  --colors-blue-500: #5a698f;
  --colors-red-500: #fc4747;
  --colors-gradient-01: linear-gradient(
    to bottom, rgb(0 0 0 / 0%), rgb(0 0 0 / 75%)
  );

  --background: var(--colors-blue-950);
  --foreground: var(--colors-white);
  --card: var(--colors-blue-900);
  --card-foreground: var(--colors-white);
  --popover: var(--colors-blue-900);
  --popover-foreground: var(--colors-white);
  --primary: var(--colors-white);
  --primary-foreground: var(--colors-blue-900);
  --secondary: var(--colors-blue-900);
  --secondary-foreground: var(--colors-white);
  --muted: var(--colors-blue-900);
  --muted-foreground: color-mix(
    in srgb, var(--colors-white) 50%, var(--colors-blue-900)
  );
  --accent: var(--colors-blue-500);
  --accent-foreground: var(--colors-white);
  --destructive: var(--colors-red-500);
  --destructive-foreground: var(--colors-black);
  --border: var(--colors-blue-500);
  --input: var(--colors-blue-500);
  --ring: var(--colors-white);
  --radius: 0.5rem;

  --sidebar: var(--colors-blue-900);
  --sidebar-foreground: var(--colors-white);
  --sidebar-primary: var(--colors-white);
  --sidebar-primary-foreground: var(--colors-blue-900);
  --sidebar-accent: var(--colors-blue-500);
  --sidebar-accent-foreground: var(--colors-white);
  --sidebar-border: var(--colors-blue-500);
  --sidebar-ring: var(--colors-white);

  /* shadcn compatibility roles; not a Figma chart palette */
  --chart-1: var(--colors-blue-500);
  --chart-2: var(--colors-red-500);
  --chart-3: color-mix(in srgb, var(--colors-blue-500) 55%, var(--colors-white));
  --chart-4: color-mix(in srgb, var(--colors-red-500) 45%, var(--colors-white));
  --chart-5: var(--colors-white);

  --spacing-0: 0px;
  --spacing-100: 8px;
  --spacing-200: 16px;
  --spacing-300: 24px;
  --spacing-400: 32px;
  --spacing-500: 40px;
  --spacing-600: 48px;
  --spacing-700: 56px;
  --spacing-800: 64px;
  --spacing-900: 72px;
  --spacing-1000: 80px;
}
```

- Use these as complete CSS colors: `var(--background)`, not `hsl(var(--background))`. Replace any conflicting `.dark` overrides and keep existing Tailwind utilities mapped to the same semantic names.
- White is the default primary button fill. Reserve red for the logo, errors, and specific interaction states. Use black for normal-sized text on solid Red 500; change any shadcn variant that hardcodes white.
- Use Blue 500 for outlines and inactive icons, not small text on navy. Verify contrast over the actual surface or image.
- Use the spacing scale for gaps and padding. Keep deliberate exceptions, such as 1px field underlines and component-specific corner radii.

## 2. Typography

Load Outfit in weights 300 and 500, with `sans-serif` as fallback. Every preset uses a 1.25 line height and zero letter spacing unless noted.

| Preset | Desktop / tablet | Mobile |
|---|---|---|
| 1 | 32px / 300 / −0.5px tracking | 20px / 300 / −0.3px tracking |
| 2 | 24px / 500 or 300 | 16px / 300 |
| 3 | 18px / 500 | 15px / 500 |
| 4 | 15px / 300 | 14px / 500 |
| 5 | 13px / 300 | 12px / 300 |
| 6 | — | 11px / 300 |

Use light weight for large headings and medium weight for titles or emphasis. Reserve the smallest sizes for compact metadata, not forms or essential instructions. Keep heading levels semantic regardless of visual size.

## 3. Responsive layout

| Reference width | Figma grid: columns / gap / outer offset | Browsing layout |
|---|---|---|
| Desktop: 1440px | 12 / 20px / 100px | 96px vertical nav rail inset 32px; main content begins around x=164px; four-up media grid. |
| Tablet: 768px | 8 / 12px / 80px | 72px horizontal nav with 10px corners; about 24px content inset; three-up media grid. |
| Mobile: 375px | 4 / 16px / 32px | Full-width 56px top nav; 16px content inset; two-up media grid. |

The grid offsets are not global padding values, and the reference widths are not required breakpoints. Use fluid tracks and switch layouts when content no longer fits. Only the trending rail should scroll horizontally, not the entire page.

## 4. Component recipes

### Navigation
- Use a Blue 900 surface for the logo, destinations, and avatar. The desktop rail has 20px corners; tablet and mobile use a top bar.
- Current destination icons are white; inactive icons are Blue 500. Give icon controls accessible names and mark the current destination with `aria-current="page"`.

### Search and authentication
- Search is transparent with a leading magnifier, a subdued placeholder, and white entered text. The active reference adds an underline. Provide an accessible label and show result counts as text.
- Auth fields use a thin underline: Blue 500 by default, white on focus, and red on error. Associate visible error messages with the field and set `aria-invalid`. Do not use placeholders as labels.
- The primary auth button is full width, 48px tall, with 6px corners, a white fill, and a Blue 900 label. Red is a component-specific active state, not the global primary color. Use black text on that red fill in production.
- Auth panels use Blue 900. The desktop reference is 400px wide with about 32px padding and 20px corners; the mobile reference is 327px wide at a 375px viewport, with 24px padding and 10px corners. Keep the panel fluid up to its maximum width. Place the logo above it and the alternate account action below the primary action.

### Media cards and bookmarks
- Use 8px thumbnail corners and `object-fit: cover`. Reference artwork sizes are 255 × 174px for standard cards, 470 × 230px for desktop trending cards, and 240 × 140px for mobile trending cards. Match the proportions without hardcoding those widths at every viewport.
- Put trending titles and metadata over a darkened region of the image; place them below the image on standard cards. Keep metadata in this order: year, category, rating. Give the title more emphasis.
- Bookmarks use a 32px visual circle over the image, with an outline icon when unsaved and a filled icon when saved. Give the control an accessible name, expose `aria-pressed`, and enlarge the hit area where possible.
- Hover reveals Play on darkened artwork. Make Play available on keyboard focus and touch as well. Keep Play and Bookmark independently operable; do not nest interactive controls.

## 5. Screen patterns

- **Home:** Navigation → Search → Trending rail → Recommended grid.
- **Movies / TV Series:** Reuse the browsing shell and media grid, with the relevant category heading.
- **Search:** Keep the query visible and show it with the result count. For zero results, explain what happened and let users edit or clear the query.
- **Bookmarked:** Separate movies and TV series when both exist. Show a clear empty state when nothing is saved.
- **Login / Sign up:** Reuse one auth layout and change the fields, copy, and alternate action.

## 6. Before shipping

1. Reuse existing components and tokens. Do not introduce a theme, type scale, or accent color just to accommodate a default component.
2. Test the three reference widths and at least one intermediate width. Check long titles, missing artwork, empty results, loading, and errors.
3. Check keyboard navigation, visible focus, accessible names, and WCAG AA contrast on actual surfaces. Aim for 44 × 44px target areas where space allows.
4. Confirm that Play, Bookmark, search, and validation work without hover or color alone. Confirm that only the trending rail scrolls horizontally.
