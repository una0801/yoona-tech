import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// /robots.txt: 전체 크롤링 허용 (API 제외), sitemap 위치 안내
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
