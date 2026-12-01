import Image from "@11ty/eleventy-img";
import path from "node:path";
import fs from "node:fs";

// Resolve an image value from the CMS / front matter to a file on disk.
// "01.jpg" -> src/projects/<slug>/01.jpg ; "/files/x.jpg" -> src/files/x.jpg
function resolveImage(value, slug) {
  if (!value) return null;
  if (value.startsWith("/")) return path.join("src", value);
  if (slug) return path.join("src/projects", slug, value);
  return path.join("src", value);
}

async function picture(value, slug, alt = "", sizes = "100vw", cls = "", eager = false) {
  const file = resolveImage(value, slug);
  if (!file || !fs.existsSync(file)) {
    return `<div class="img-missing ${cls}" aria-hidden="true"></div>`;
  }
  const meta = await Image(file, {
    widths: [800, 1600, 2560],
    formats: ["webp", "jpeg"],
    outputDir: "_site/img/",
    urlPath: "/img/",
    sharpJpegOptions: { quality: 82 },
    sharpWebpOptions: { quality: 80 },
  });
  return Image.generateHTML(meta, {
    alt,
    sizes,
    class: cls,
    loading: eager ? "eager" : "lazy",
    decoding: "async",
  });
}

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/admin");
  eleventyConfig.addPassthroughCopy("src/files");

  eleventyConfig.addAsyncShortcode("picture", picture);

  // Published projects, newest first (lower "order" wins inside a year)
  eleventyConfig.addCollection("projects", (api) =>
    api
      .getFilteredByGlob("src/projects/*/index.md")
      .filter((p) => !p.data.draft)
      .sort((a, b) => (b.data.year || 0) - (a.data.year || 0) || (a.data.order || 99) - (b.data.order || 99))
  );

  eleventyConfig.addFilter("byCategory", (items, cat) => items.filter((p) => p.data.category === cat));
  eleventyConfig.addFilter("homeSlides", (items) => items.filter((p) => p.data.home));
  const firstStill = (d) => (d.stills && d.stills.length ? d.stills[0].image : "");
  eleventyConfig.addFilter("coverOf", (d) => d.cover || firstStill(d));
  eleventyConfig.addFilter("heroOf", (d) => d.home_image || d.cover || firstStill(d));
  eleventyConfig.addFilter("take", (arr, n) => (arr || []).slice(0, n));
  eleventyConfig.addFilter("loc", (data, field, lang) =>
    (lang === "cs" && data[field + "_cs"]) || data[field + "_en"] || data[field] || ""
  );
  eleventyConfig.addFilter("vimeoId", (url) => {
    const m = String(url || "").match(/vimeo\.com\/(?:video\/)?(\d+)/);
    return m ? m[1] : "";
  });
  eleventyConfig.addFilter("neighbours", (items, slug) => {
    const i = items.findIndex((p) => p.page.fileSlug === slug);
    const n = items.length;
    return { prev: items[(i - 1 + n) % n], next: items[(i + 1) % n] };
  });
  eleventyConfig.addFilter("paragraphs", (text) =>
    String(text || "")
      .split(/\n\s*\n/)
      .filter(Boolean)
      .map((p) => `<p>${p.trim()}</p>`)
      .join("")
  );

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
