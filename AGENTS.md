# UI implementation guidelines

- Make the Kujaku UI website itself an example of universal design best
  practices. Design its content, navigation, and interactions to be usable by
  people with a wide range of abilities, devices, and input methods.
- Use shadcn/ui components as provided whenever possible. Before building an
  equivalent component, check `src/components/ui/` and prefer existing
  components, component parts, and available `variant` and `size` options.
- Reserve `src/components/ui/` for components from the shadcn/ui registry.
  Place Kujaku-specific components such as `KujakuFillPatternsProvider` elsewhere under
  `src/components/` and install them outside the shadcn/ui directory when
  distributing them through the Kujaku registry.
- Use the theme variables in `src/styles/global.css` for site-wide adjustments
  such as colors, fonts, and corner radii. Preserve each component's default
  appearance and add classes only as needed for page layout, sizing, or behavior.
- Define base styles for HTML elements such as `h1` and `h2` in
  `src/styles/global.css`.
- Define readability settings such as line height and letter spacing in shared
  theme styles that can be distributed to Kujaku UI consumers. Keep these
  settings out of page-, component-, and element-level overrides.
- Publish a consistent shadcn/ui theme. Use its standard semantic tokens for
  shared UI colors, including `destructive` and `chart-1` through `chart-5`.
  Use the same tokens in the site, gallery, and registry so the examples show
  what consumers install.
- Adjust the standard palette before adding a color variable or overriding a
  shadcn/ui variant. Keep variables for Kujaku-specific features tied to those
  features. Check text and control contrast in both modes, including hover and
  focus states, before publishing palette changes.

# Registry CSS verification

- When adding, removing, moving, or changing the selector of a CSS rule
  intended for `base` or `theme`, regenerate the registry and confirm that
  each affected item includes the intended rules. Update
  `scripts/generate-registry.ts` if its rule selection no longer matches the
  intended CSS.
- When changing the CSS delivered by `base` or `theme`, install the affected
  registry item in a temporary project using the shadcn CLI. Check that the
  rules it ships match the same elements and states and preserve the
  specificity and cascade behavior of the corresponding rules in
  `src/styles/global.css`.

# Localized routes

- Use the same URL path after the locale prefix for each translation. For
  example, use `/en/example/` and `/ja/example/` for the same page.
- Use lowercase English slugs with hyphens between words. Translate page titles,
  navigation labels, and content. Keep route slugs consistent across locales.

# License checks

- After changing code, check whether any dependencies, incorporated code or
  assets, or distribution contents have changed. For any changes, verify that
  the applicable licenses are compatible with publishing Kujaku UI under the
  MIT License and check their redistribution requirements.
- Include all copyright notices, license texts, and other notices required for
  redistribution. If a change affects the distribution, build the project and
  verify that `dist/` contains the required files.
