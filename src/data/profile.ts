const github = "https://github.com/amsryq";

const tools = {
  typescript: { name: "TypeScript", icon: "typescript", url: "https://www.typescriptlang.org/" },
  javascript: { name: "JavaScript", icon: "javascript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  kotlin: { name: "Kotlin", icon: "kotlin", url: "https://kotlinlang.org/" },
  csharp: { name: "C#", icon: "csharp", url: "https://learn.microsoft.com/en-us/dotnet/csharp/" },
  php: { name: "PHP", icon: "php", url: "https://www.php.net/" },
  laravel: { name: "Laravel", icon: "laravel", url: "https://laravel.com/" },
  react: { name: "React", icon: "react", url: "https://react.dev/" },
  reactnative: { name: "React Native", icon: "react", url: "https://reactnative.dev/" },
  svelte: { name: "Svelte", icon: "svelte", url: "https://svelte.dev/" },
  astro: { name: "Astro", icon: "astro", url: "https://astro.build/" },
  tanstackstart: { name: "TanStack Start", icon: "tanstack", url: "https://tanstack.com/start" },
  tailwindcss: { name: "Tailwind CSS", icon: "tailwindcss", url: "https://tailwindcss.com/" },
  cloudflareworkers: { name: "Cloudflare Workers", icon: "cloudflareworkers", url: "https://developers.cloudflare.com/workers/" },
  vscode: { name: "VS Code", icon: "vscode", url: "https://code.visualstudio.com/" },
  androidstudio: { name: "Android Studio", icon: "androidstudio", url: "https://developer.android.com/studio" },
  jetbrains: { name: "JetBrains", icon: "jetbrains", url: "https://www.jetbrains.com/" },
} as const;

export const profile = {
  github,
  displayName: "Amsyar Rasyiq",
  summary: "I'm a computer science student at UiTM. Most of my projects involve modding and reverse engineering. Lately I've been learning web development by building tools I use at university.",
  email: "me@amsryq.dev",
  socials: [
    { name: "GitHub", icon: "siGithub", url: github },
    { name: "LinkedIn", icon: "siLinkedin", url: "https://linkedin.com/in/amsryq" },
    { name: "X", icon: "siX", url: "https://x.com/amsryq" },
    { name: "Instagram", icon: "siInstagram", url: "https://instagram.com/amsryq" },
    { name: "Threads", icon: "siThreads", url: "https://threads.net/@amsryq" },
  ],
  tools: Object.values(tools),
  journey: [
    {
      stage: "Diploma in Computer Science",
      organization: "Universiti Teknologi MARA (UiTM)",
      icon: "uitm",
      note: "CGPA 3.96 / 4.00",
      details: "I built Weekview and uwrench while studying here.",
    },
    {
      stage: "Internship",
      organization: "AMTIS Solution Sdn. Bhd.",
      icon: "amtis",
      note: "Present",
      details: "I want to learn how a team builds software for other people.",
    },
  ],
  // Public merged PRs outside the personal account.
  openSource: {
    repositories: 32,
    mergedPullRequests: 68,
  },
  projects: [
    {
      slug: "weekview",
      name: "Weekview",
      stack: [
        tools.react,
        tools.tanstackstart,
        tools.cloudflareworkers,
      ],
      url: "https://weekview.amsryq.dev/",
      summary: "Import classes from UiTM, spot timetable clashes and export a colour-coded schedule as a PNG or SVG.",
    },
    {
      slug: "uwrench",
      name: "uwrench",
      stack: [
        tools.typescript,
        tools.svelte,
        { name: "WXT", icon: "wxt", url: "https://wxt.dev/" },
      ],
      url: "https://github.com/amsryq/uwrench",
      summary: "A browser extension for UiTM’s UFuture portal. Pin course folders, find upcoming classes and pick up where you left off after signing in.",
    },
    {
      slug: "wintry",
      name: "Wintry",
      stack: [
        tools.typescript,
        tools.reactnative,
      ],
      url: "https://github.com/amsryq/wintry",
      summary: "An experimental Discord mod for Android with built-in plugins for chat bubbles, emoji tools and privacy controls.",
    },
  ],
} as const;
