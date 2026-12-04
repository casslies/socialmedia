/* ============ EDIT YOUR SITE HERE ============
   Everything on the site comes from this file.
   Put images in the /images folder and reference them like "images/twitch.jpg".
   Leave image as "" and a colored placeholder is shown instead. */
window.SITE = {
  name: "Casslie",
  headline: ["Social Media Manager", "you've been searching for."],
  subline: "Content strategist, professional planner, and human spell checker.",
  resumeLink: "images/resume.pdf",
  polaroidImage: "",              // optional photo for the polaroid
  about: {
    text: "Write a short bio here. Who you are, what you love about social, what you're great at.",
    skills: ["Content strategy", "Community management", "Influencer marketing", "Analytics", "Video editing"],
    email: "you@email.com"
  },
  jobs: [
    {
      id: "twitch", featured: true,
      company: "Twitch", role: "Social Media Coordinator", dates: "May 2025 - Current",
      image: "", color: "#9146ff",
      summary: "Replace with a 2-3 sentence overview of your role, the scale of the audience, and what you own.",
      stats: [{ n: "0M", l: "followers managed" }, { n: "0%", l: "engagement lift" }, { n: "0", l: "campaigns launched" }],
      projects: [
        { title: "Project name", blurb: "What the goal was, what you did, and what happened.",
          results: ["+0% reach", "0M views"],
          posts: [{ platform: "X", image: "", caption: "Paste the post copy here", link: "" },
                  { platform: "Instagram", image: "", caption: "Another post", link: "" },
                  { platform: "TikTok", image: "", caption: "Another post", link: "" }] },
        { title: "Second project", blurb: "Short story of this project.", results: ["Result one"], posts: [] }
      ]
    },
    { id: "warframe", company: "Warframe", role: "Influencer Marketing Co-op", dates: "Sept 2024 - Dec 2024",
      image: "", color: "#2aa3c9", summary: "Overview of this co-op.", stats: [],
      projects: [{ title: "Project name", blurb: "Details.", results: [], posts: [] }] },
    { id: "chatime", company: "Chatime", role: "Digital Marketing Coordinator", dates: "May 2022 - Feb 2024",
      image: "", color: "#e8863a", summary: "Overview of this role.", stats: [],
      projects: [{ title: "Project name", blurb: "Details.", results: [], posts: [] }] },
    { id: "warriors", company: "Warriors Esports", role: "Social Media Manager", dates: "Oct 2023 - May 2025",
      image: "", color: "#d4a017", summary: "Overview of this role.", stats: [],
      projects: [{ title: "Project name", blurb: "Details.", results: [], posts: [] }] }
  ]
};
