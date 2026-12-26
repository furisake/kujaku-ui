export const languages = {
  en: "EN",
  ja: "JA",
} as const

export type Locale = keyof typeof languages
export const defaultLang: Locale = "en"

export const languageAccessibleLabels = {
  en: "EN (English)",
  ja: "JA（日本語）",
} satisfies Record<Locale, string>

export const navigation = [
  { id: "Getting started", path: "getting-started", ja: "はじめに" },
  { id: "Example", path: "example", ja: "使用例" },
  { id: "Gallery", path: "gallery", ja: "ギャラリー" },
  { id: "About", path: "about", ja: "Kujaku UI について" },
] as const

export type NavigationPage = (typeof navigation)[number]["id"]
export type Route = "" | (typeof navigation)[number]["path"]

export const pageDescriptions = {
  en: {
    "": "Kujaku UI is a shadcn/ui theme and registry with light and dark palettes designed for people with diverse visual needs.",
    "getting-started":
      "Install Kujaku UI in a new or existing shadcn/ui project. See code examples for chart fill patterns, Recharts presets, and text emphasis.",
    example:
      "Try an interactive dashboard built with Kujaku UI, featuring charts with fill patterns, a calendar, and a chat interface.",
    gallery:
      "Try buttons, forms, dialogs, and other shadcn/ui components in the Kujaku UI gallery. Explore them in light and dark mode.",
    about:
      "Read Kujaku UI’s design principles and visual accessibility requirements, including color contrast, keyboard focus, and chart readability.",
  },
  ja: {
    "": "Kujaku UI は、色覚の違いなど見え方の多様性に配慮した shadcn/ui テーマとレジストリです。ライトとダークの配色を備えています。",
    "getting-started":
      "新規・既存の shadcn/ui プロジェクトに Kujaku UI を導入する方法を紹介します。グラフの塗りパターン、Recharts のプリセット、文字強調のコード例も確認できます。",
    example:
      "Kujaku UI で作ったダッシュボードの使用例です。塗りパターン付きのグラフ、カレンダー、チャットを実際に操作できます。",
    gallery:
      "Kujaku UI のギャラリーで、ボタン、フォーム、ダイアログなどの shadcn/ui コンポーネントをライト・ダークの両モードで試せます。",
    about:
      "Kujaku UI の設計原則と、色のコントラスト、キーボードフォーカス、グラフの読みやすさなど、視覚的なアクセシビリティの要件を紹介します。",
  },
} satisfies Record<Locale, Record<Route, string>>

export const layoutMessages = {
  en: {
    home: "Home",
    breadcrumb: "Breadcrumb",
    navigation: "Main navigation",
    externalLink: "external link",
    menu: "Menu",
    openMenu: "Open navigation",
    closeMenu: "Close",
    darkMode: "Dark mode",
    copy: "Copy",
    copied: "Copied",
  },
  ja: {
    home: "ホーム",
    breadcrumb: "パンくずリスト",
    navigation: "メインナビゲーション",
    externalLink: "外部リンク",
    menu: "メニュー",
    openMenu: "メニューを開く",
    closeMenu: "閉じる",
    darkMode: "ダークモード",
    copy: "コピー",
    copied: "コピーしました",
  },
} satisfies Record<Locale, Record<string, string>>

export const pageMessages = {
  en: {
    exampleTitle: "Dashboard example — Kujaku UI",
    galleryTitle: "Gallery — Kujaku UI",
    galleryHeading: "Gallery",
    galleryDescription: "Browse and try the UI components in the Kujaku theme.",
  },
  ja: {
    exampleTitle: "ダッシュボードの使用例 — Kujaku UI",
    galleryTitle: "ギャラリー — Kujaku UI",
    galleryHeading: "ギャラリー",
    galleryDescription:
      "Kujaku テーマの UI コンポーネントを見て、実際に操作できます。",
  },
} as const

export const homeMessages = {
  en: {
    title: "Kujaku UI | Accessible Themes and Components for shadcn/ui",
    introduction: [
      "An accessible shadcn/ui registry for building ",
      "inclusive",
      ", ",
      "barrier-free",
      " websites.",
    ],
    getStarted: "Get started",
    exploreExamples: "Explore examples",
    universalDesignTitle: "Universal by design.",
    styleAndAccessibilityTitle: "Cooler than cool.",
    breakTheBarriersTitle: "Break the barriers.",
    emptyProjectsTitle: "No projects?",
    barrierComparisonTitle: "Fewer barriers, better access",
    access: "Access",
    barriers: "Barriers",
    barriersCleared: "Barriers cleared",
    visualNeedsIntro: "Kujaku UI makes your website accessible to people with ",
    visualNeedsLink: "diverse visual needs",
    visualNeedsEnd: " and, of course, to everyone.",
    visualNeedsTooltipLabel: "More about visual accessibility",
    visualNeedsTooltip:
      "Accessibility is for everyone. After all, we all get older.",
    styleAndAccessibilityDescription:
      "Great design isn't just about how it looks. It's about who can experience it. Kujaku UI brings style and accessibility together.",
    breakTheBarriersDescription:
      "Accessibility can be easy. Kujaku UI helps to build inclusive websites.",
    chartCaption: "One chart, two ways to read it",
    chartPatternsLabel: "Chart fill patterns",
    patterns: {
      solid: "Fill color 1 · Solid",
      dots: "Fill color 2 · Dots",
      stripes: "Fill color 3 · Stripes",
    },
    emptyProjectsDescription:
      "If people can’t access it, it might as well be empty.",
    sliderInstruction: "Slide right to remove barriers",
    closeToast: "Close toast",
    toastViewport: "Notifications",
  },
  ja: {
    title: "Kujaku UI | アクセシビリティに配慮したshadcn/uiテーマ",
    introduction: [
      "",
      "インクルーシブ",
      "・",
      "バリアフリー",
      "なウェブサイトのための、shadcn/uiレジストリ。",
    ],
    getStarted: "はじめる",
    exploreExamples: "使用例を見る",
    universalDesignTitle: "Universal by design.",
    styleAndAccessibilityTitle: "Cooler than cool.",
    breakTheBarriersTitle: "Break the barriers.",
    emptyProjectsTitle: "No projects?",
    barrierComparisonTitle: "Fewer barriers, better access",
    access: "Access",
    barriers: "Barriers",
    barriersCleared: "Barriers cleared",
    visualNeedsIntro: "Kujaku UI を使えば、",
    visualNeedsLink: "多様な見え方",
    visualNeedsEnd: "に配慮し、誰もが使いやすいウェブサイトを作れます。",
    visualNeedsTooltipLabel: "視覚のアクセシビリティについて詳しく",
    visualNeedsTooltip:
      "アクセシビリティは誰にとっても身近なものです。年齢を重ねると、見え方も変わります。",
    styleAndAccessibilityDescription:
      "すべての人にとって優れたデザイン。Kujaku UIなら見た目もアクセシビリティも両立できます。",
    breakTheBarriersDescription:
      "Kujaku UI を使えば、誰もが使いやすいウェブサイトづくりを始めやすくなります。",
    chartCaption: "1つのグラフに、2つの見え方",
    chartPatternsLabel: "グラフの塗りパターン",
    patterns: {
      solid: "色1 · 無地",
      dots: "色2 · 水玉",
      stripes: "色3 · 斜線",
    },
    emptyProjectsDescription:
      "情報があっても、アクセスできなければ無いのと同じです。",
    sliderInstruction: "スライダーを右に、バリアを減らす",
    closeToast: "通知を閉じる",
    toastViewport: "通知",
  },
} as const

export const calendarMessages = {
  ja: {
    navigation: "カレンダーのナビゲーション",
    previousMonth: "前の月",
    nextMonth: "次の月",
    today: (day: string) => `今日、${day}`,
    selected: (day: string) => `${day}、選択済み`,
  },
} as const
