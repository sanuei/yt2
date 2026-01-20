import { FeatureLdg, InfoLdg, TestimonialType } from "types";

export const infos: InfoLdg[] = [
  {
    title: "AI-Powered Script Writing",
    description:
      "Generate engaging video scripts in seconds using advanced AI. Overcome writer's block and stream your content creation process.",
    image: "/_static/illustrations/feature-script.png",
    list: [
      {
        title: "Smart Generation",
        description: "Generate drafts based on titles and keywords.",
        icon: "laptop",
      },
      {
        title: "Tone Adjustment",
        description: "Customize the tone to match your channel's style.",
        icon: "settings",
      },
      {
        title: "SEO Optimized",
        description:
          "Scripts designed to engage viewers and rank higher.",
        icon: "search",
      },
    ],
  },
  {
    title: "Visual Idea Mapping",
    description:
      "Organize your thoughts and video structures with interactive mind maps. Visualize connections and plan complex series effortlessly.",
    image: "/_static/illustrations/feature-mindmap.png",
    list: [
      {
        title: "Drag & Drop",
        description:
          "Intuitive interface for building content structures.",
        icon: "laptop",
      },
      {
        title: "Script Integration",
        description: "Link mind map nodes directly to your scripts.",
        icon: "search",
      },
      {
        title: "Real-time Save",
        description:
          "Never lose an idea with automatic cloud saving.",
        icon: "settings",
      },
    ],
  },
];

export const features: FeatureLdg[] = [
  {
    title: "AI Script Generator",
    description:
      "Generate high-quality video scripts tailored to your niche.",
    link: "/",
    icon: "google",
  },
  {
    title: "Channel Management",
    description:
      "Manage multiple YouTube channels and track their content pipelines.",
    link: "/",
    icon: "laptop",
  },
  {
    title: "Mind Map Planner",
    description:
      "Visualize your video ideas with our powerful mind mapping tool.",
    link: "/",
    icon: "gitHub",
  },
  {
    title: "SEO Tools",
    description:
      "Optimize your titles and descriptions for maximum reach (Coming Soon).",
    link: "/",
    icon: "search",
  },
  {
    title: "Team Collaboration",
    description:
      "Invite editors and writers to collaborate on your projects (Coming Soon).",
    link: "/",
    icon: "user",
  },
  {
    title: "Content Calendar",
    description:
      "Schedule and track your uploads with a visual calendar (Coming Soon).",
    link: "/",
    icon: "post",
  },
];

export const testimonials: TestimonialType[] = [
  {
    name: "Alex Creator",
    job: "YouTuber (100k+ subs)",
    image: "https://randomuser.me/api/portraits/men/1.jpg",
    review:
      "YoutubePlanner has completely changed how I plan my videos. The AI script generation is a game changer!",
  },
  {
    name: "Sarah Vlog",
    job: "Lifestyle Vlogger",
    image: "https://randomuser.me/api/portraits/women/2.jpg",
    review:
      "I love the mind map feature. It helps me organize my messy thoughts into coherent video series.",
  },
  {
    name: "Tech Reviewer",
    job: "Tech Channel",
    image: "https://randomuser.me/api/portraits/men/3.jpg",
    review:
      "Managing multiple channels was a nightmare until I found this tool. Highly recommended!",
  },
];
