import { readFile, writeFile } from "node:fs/promises"
import postcss, { type AtRule, type ChildNode, type Rule } from "postcss"
import {
  registryBaseConfigSchema,
  registrySchema,
  type RegistryItem,
} from "shadcn/schema"

const GLOBAL_CSS_PATH = "../src/styles/global.css"
const COMPONENTS_PATH = "../components.json"

const css = postcss.parse(
  await readFile(new URL(GLOBAL_CSS_PATH, import.meta.url), "utf8")
)

function readVariables(label: string, rule: AtRule | Rule | undefined) {
  const variables = Object.fromEntries(
    (rule?.nodes ?? [])
      .filter((node) => node.type === "decl")
      .filter(({ prop }) => prop.startsWith("--"))
      .map(({ prop, value }) => [prop.slice(2), value])
  )

  if (Object.keys(variables).length === 0) {
    throw new Error(
      `No theme variables found in ${label} in ${GLOBAL_CSS_PATH}`
    )
  }

  return variables
}

// Ship state, focus, chart pattern, and text emphasis rules.
const themeStyles = cssRules(
  css.nodes.filter((node) =>
    node.type === "rule"
      ? node.selector !== ":root" && node.selector !== ".dark"
      : node.type === "atrule" && ["media", "utility"].includes(node.name)
  )
)

const baseLayer = css.nodes.find(
  (node): node is AtRule =>
    node.type === "atrule" && node.name === "layer" && node.params === "base"
)
// Both items ship typography defaults. The base also styles the page.
const themeBaseRules = (baseLayer?.nodes ?? []).filter(
  (node) =>
    node.type === "rule" &&
    (node.selector.startsWith("a[href]:not(") ||
      node.selector === ":where(code:not(pre code))" ||
      node.selector === "dt" ||
      node.selector === "dd" ||
      node.selector === ":where(dd + dt)" ||
      node.selector
        .split(",")
        .every((selector) => /^h[1-6]$/.test(selector.trim())))
)

const imports = css.nodes.filter(
  (node): node is AtRule => node.type === "atrule" && node.name === "import"
)
const fontPackages = ["@fontsource/biz-udpgothic", "@fontsource/biz-udpmincho"]
// Existing projects receive the font weights used by the theme without pulling in its CSS entry point.
const fontImports = imports.filter((node) =>
  fontPackages.some((fontPackage) => node.params.startsWith(`"${fontPackage}/`))
)

const codeHighlightingDependency = "shiki@^4.7.0"
const codeHighlightingFiles = [
  {
    path: "src/lib/highlighter.tsx",
    target: "@lib/highlighter.tsx",
    type: "registry:lib",
  },
  {
    path: "LICENSE",
    target: "@lib/kujaku-ui/LICENSE",
    type: "registry:file",
  },
] satisfies NonNullable<RegistryItem["files"]>

const theme = {
  name: "theme",
  type: "registry:theme",
  title: "Kujaku UI",
  description: "The Kujaku UI theme for shadcn/ui and Tailwind CSS v4.",
  dependencies: [...fontPackages, "lucide-react", codeHighlightingDependency],
  cssVars: {
    theme: readVariables(
      "@theme inline",
      css.nodes.find(
        (node): node is AtRule =>
          node.type === "atrule" &&
          node.name === "theme" &&
          node.params === "inline"
      )
    ),
    light: readVariables(
      ":root",
      css.nodes.find(
        (node): node is Rule =>
          node.type === "rule" && node.selector === ":root"
      )
    ),
    dark: readVariables(
      ".dark",
      css.nodes.find(
        (node): node is Rule =>
          node.type === "rule" && node.selector === ".dark"
      )
    ),
  },
  css: {
    ...cssRules(fontImports),
    "@layer base": cssRules(themeBaseRules),
    ...themeStyles,
  },
  files: [
    {
      path: "src/components/kujaku-ui/fill-patterns-provider.tsx",
      target: "@components/kujaku-ui/kujaku-fill-patterns-provider.tsx",
      type: "registry:component",
    },
    {
      path: "src/lib/kujaku-ui/consts.ts",
      target: "@lib/kujaku-ui/consts.ts",
      type: "registry:lib",
    },
    ...codeHighlightingFiles,
  ],
} satisfies RegistryItem

const codeHighlighting = {
  name: "code-highlighting",
  type: "registry:lib",
  title: "Kujaku UI Code Highlighting",
  description:
    "Applies the Kujaku code surfaces and replaces the shadcn/ui Shiki highlighter.",
  dependencies: [codeHighlightingDependency],
  cssVars: {
    light: Object.fromEntries(
      Object.entries(theme.cssVars.light).filter(([name]) =>
        name.startsWith("code-")
      )
    ),
    dark: Object.fromEntries(
      Object.entries(theme.cssVars.dark).filter(([name]) =>
        name.startsWith("code-")
      )
    ),
  },
  css: Object.fromEntries(
    Object.entries(themeStyles).filter(([selector]) =>
      selector.includes('[data-slot="code-block')
    )
  ),
  files: codeHighlightingFiles,
} satisfies RegistryItem

const siteConfig = JSON.parse(
  await readFile(new URL(COMPONENTS_PATH, import.meta.url), "utf8")
)
const config = registryBaseConfigSchema.parse({
  style: siteConfig.style,
  iconLibrary: siteConfig.iconLibrary,
  menuColor: siteConfig.menuColor,
  menuAccent: siteConfig.menuAccent,
  tailwind: {
    baseColor: siteConfig.tailwind.baseColor,
    cssVariables: siteConfig.tailwind.cssVariables,
  },
})

interface CssRules {
  [key: string]: string | CssRules
}

function cssRules(nodes: ChildNode[], parentSelector?: string): CssRules {
  const rules: CssRules = {}

  for (const node of nodes) {
    if (node.type === "decl") {
      rules[node.prop] = node.value
    } else if (node.type === "atrule") {
      const key = `@${node.name}${node.params ? ` ${node.params}` : ""}`
      rules[key] = cssRules(node.nodes ?? [])
    } else if (node.type === "rule") {
      const selector = parentSelector
        ? expandNestedSelector(node, parentSelector)
        : node.selector
      rules[selector] = cssRules(
        node.nodes.filter((child) => child.type !== "rule")
      )
      const nestedRules = node.nodes.filter((child) => child.type === "rule")
      Object.assign(rules, cssRules(nestedRules, selector))
    }
  }

  return rules
}

function expandNestedSelector(rule: Rule, parentSelector: string): string {
  // shadcn's selector expansion can change the match. :is() preserves the
  // parent list's specificity and applies the suffix to the whole list.
  return rule.selectors
    .map((selector) => {
      if (!selector.startsWith("&") || selector.indexOf("&", 1) !== -1) {
        throw rule.error(`Cannot expand registry selector: ${selector}`)
      }
      return `:is(${parentSelector})${selector.slice(1)}`
    })
    .join(", ")
}

const registry = registrySchema.parse({
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "kujaku-ui",
  homepage: "https://github.com/furisake/kujaku-ui",
  items: [
    theme,
    {
      ...theme,
      name: "base",
      type: "registry:base",
      title: "Kujaku UI Base",
      description:
        "Initializes shadcn/ui with the Kujaku configuration and theme.",
      extends: "none",
      config,
      dependencies: [
        ...theme.dependencies,
        "@base-ui/react",
        "class-variance-authority",
        "cn",
        "shadcn",
        "tw-animate-css",
      ],
      css: {
        ...cssRules(imports),
        ...cssRules(
          css.nodes.filter(
            (node) => node.type === "atrule" && node.name === "custom-variant"
          )
        ),
        "@layer base": cssRules(baseLayer?.nodes ?? []),
        ...themeStyles,
      },
      files: [
        ...theme.files,
        {
          path: "src/lib/utils.ts",
          type: "registry:lib",
          target: "@lib/utils.ts",
        },
      ],
    },
    codeHighlighting,
  ],
})

await writeFile(
  new URL("../registry.json", import.meta.url),
  `${JSON.stringify(registry, null, 2)}\n`
)
