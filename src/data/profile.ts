const github = "https://github.com/amsryq";

export const profile = {
  github,
  displayName: "Amsyar Rasyiq",
  summary: "I'm a computer science college student who likes building things that are useful for me and hopefully for others too. Most of what I work on or create involves modding, so I'm more into reverse-engineering than software development. These days, my focus is on web development as a way to get into \"proper software development\".",
  email: "me@amsryq.dev",
  socials: [
    { name: "GitHub", icon: "siGithub", url: github },
    { name: "LinkedIn", icon: "siLinkedin", url: "https://linkedin.com/in/amsryq" },
    { name: "X", icon: "siX", url: "https://x.com/amsryq" },
    { name: "Instagram", icon: "siInstagram", url: "https://instagram.com/amsryq" },
    { name: "Threads", icon: "siThreads", url: "https://threads.net/@amsryq" },
  ],
  tools: [
    { name: "TypeScript", icon: "typescript", url: "https://www.typescriptlang.org/" },
    { name: "JavaScript", icon: "javascript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
    { name: "Kotlin", icon: "kotlin", url: "https://kotlinlang.org/" },
    { name: "C#", icon: "csharp", url: "https://learn.microsoft.com/en-us/dotnet/csharp/" },
    { name: "PHP", icon: "php", url: "https://www.php.net/" },
    { name: "Laravel", icon: "laravel", url: "https://laravel.com/" },
    { name: "React", icon: "react", url: "https://react.dev/" },
    { name: "Svelte", icon: "svelte", url: "https://svelte.dev/" },
    { name: "Astro", icon: "astro", url: "https://astro.build/" },
    { name: "Tailwind CSS", icon: "tailwindcss", url: "https://tailwindcss.com/" },
    { name: "VS Code", icon: "vscode", url: "https://code.visualstudio.com/" },
    { name: "Android Studio", icon: "androidstudio", url: "https://developer.android.com/studio" },
    { name: "JetBrains", icon: "jetbrains", url: "https://www.jetbrains.com/" },
  ],
  journey: [
    {
      stage: "Diploma in Computer Science",
      organization: "Universiti Teknologi MARA (UiTM)",
      icon: "uitm",
      note: "CGPA 3.96 / 4.00",
      details: "Two of my projects started with everyday problems at UiTM. I built Weekview to catch timetable clashes and uwrench to make UFuture easier to use.",
    },
    {
      stage: "Internship",
      organization: "AMTIS Solution Sdn. Bhd.",
      icon: "amtis",
      note: "Present",
      details: "Most of my projects started as tools I wanted for myself. During my internship, I’m keen to learn how a team builds software for other people.",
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
      stack: "React, TanStack Start, Cloudflare Workers",
      url: "https://weekview.amsryq.dev/",
      summary: "Import classes from UiTM, spot timetable clashes and export a colour-coded schedule as a PNG or SVG.",
    },
    {
      slug: "uwrench",
      name: "uwrench",
      stack: "TypeScript, Svelte, WXT",
      url: "https://github.com/amsryq/uwrench",
      summary: "A browser extension for UiTM’s UFuture portal. Pin course folders, find upcoming classes and pick up where you left off after signing in.",
    },
    {
      slug: "wintry",
      name: "Wintry",
      stack: "TypeScript, React Native",
      url: "https://github.com/amsryq/wintry",
      summary: "An experimental Discord mod for Android with built-in plugins for chat bubbles, emoji tools and privacy controls.",
    },
  ],
} as const;
