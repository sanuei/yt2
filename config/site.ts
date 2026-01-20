import { SidebarNavItem, SiteConfig } from "types";
import { env } from "@/env.mjs";

const site_url = env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export const siteConfig: SiteConfig = {
  name: "YoutubePlanner",
  description:
    "The ultimate all-in-one platform for YouTube creators. Plan scripts with AI, visualize ideas with mind maps, and manage your channels efficiently.",
  url: site_url,
  ogImage: `${site_url}/_static/og.jpg`,
  links: {
    twitter: "https://twitter.com/miickasmt", // 可以换成项目自己的 push
    github: "https://github.com/mickasmt/next-saas-stripe-starter",
  },
  mailSupport: "support@ytplanner.com",
};

export const footerLinks: SidebarNavItem[] = [
  {
    title: "Product",
    items: [
      { title: "Features", href: "#features" },
      { title: "Pricing", href: "/pricing" },
      { title: "Dashboard", href: "/dashboard" },
    ],
  },
  {
    title: "Resources",
    items: [
      { title: "Blog", href: "/blog" },
      { title: "Community", href: "#" },
      { title: "Help Center", href: "#" },
    ],
  },
  {
    title: "Legal",
    items: [
      { title: "Terms", href: "/terms" },
      { title: "Privacy", href: "/privacy" },
    ],
  },
];
