export const openSource = [
  {
    repoName: "HHS/simpler-grants-gov",
    repoUrl: "https://github.com/HHS/simpler-grants-gov",
    summary:
      "Upstream contributions to the federal grants platform maintained by the U.S. Department of Health and Human Services.",
    contributions: [
      {
        title: "Skip frontend E2E on main for docs and analytics-only changes",
        url: "https://github.com/HHS/simpler-grants-gov/pull/12399",
        note: "CI/workflows. Avoids running the browser test suite on merges that only touch docs or analytics.",
      },
      {
        title: "Fix typos in the paid contributor terms of service",
        url: "https://github.com/HHS/simpler-grants-gov/pull/12176",
      },
      {
        title: "Hide Storybook Sass deprecation warnings from dependencies",
        url: "https://github.com/HHS/simpler-grants-gov/pull/11977",
        note: "Storybook and Vite config, so dependency warnings stop drowning out project output.",
      },
      {
        title: "Remove unused Storybook stories and add a Storybook landing page",
        url: "https://github.com/HHS/simpler-grants-gov/pull/11971",
      },
      {
        title: "Align Storybook story titles and file names with their components",
        url: "https://github.com/HHS/simpler-grants-gov/pull/11858",
      },
    ],
  },
];
