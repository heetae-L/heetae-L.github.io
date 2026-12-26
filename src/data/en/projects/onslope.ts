import type { ProjectData } from "../../types";

export const onslope: ProjectData = {
  slug: "onslope",
  title: "OnSlope",
  icon: "smartphone",
  iconSrc: "/assets/projects/onslope/icon.jpg",
  personal: true,
  cardOnly: true,
  categories: ["development"],
  subtitle: "Ski resort discovery, maps, and forecasts",
  summary: "In development · GPS tracking, run stats, and route replay",
  meta: { sourceType: "Personal Project", scope: [] },
  tags: [],
  links: [
    {
      label: "Google Play",
      value: "Get OnSlope on Google Play",
      href: "https://play.google.com/store/apps/details?id=com.htleestudio.onslope",
      badge: { src: "/assets/projects/duo-flex/google-play-en.png", width: 646, height: 250 }
    },
    {
      label: "App Store",
      value: "Download OnSlope on the App Store",
      href: "https://apps.apple.com/kr/app/id6836821318",
      badge: { src: "/assets/projects/onslope/app-store.svg", width: 120, height: 40 }
    }
  ]
};
