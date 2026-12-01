import type { MetadataRoute } from "next";
import { getAllBlogs } from "@/lib/markdown";
import { getPageRoutes } from "@/lib/routes-config";
import { docFileExists } from "@/lib/nav-server";
import { DOC_CATEGORIES, SITE_URL } from "@/lib/site";
import { stringToDate } from "@/lib/utils";

// /sitemap.xml: 블로그 글 + 실제 파일 있는 문서 + 주요 목록 페이지
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogs = (await getAllBlogs()).map((b) => ({
    url: `${SITE_URL}/blog/${b.slug}`,
    lastModified: stringToDate(b.date),
  }));

  const docs = DOC_CATEGORIES.flatMap((category) =>
    getPageRoutes(category)
      .filter((item) => docFileExists(`/${category}${item.href}`))
      .map((item) => ({ url: `${SITE_URL}/${category}${item.href}` })),
  );

  const pages = ["", "/blog", "/about", ...DOC_CATEGORIES.map((c) => `/${c}`)].map((p) => ({
    url: `${SITE_URL}${p}`,
  }));

  return [...pages, ...blogs, ...docs];
}
