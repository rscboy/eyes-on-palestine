import fs from "node:fs/promises";
import path from "node:path";

const ORIGIN = "https://echoesofgaza.org";
const raw = JSON.parse(await fs.readFile("data/blog_posts.json", "utf8"));
const posts = (Array.isArray(raw) ? raw : raw.posts || [])
  .filter((post) => {
    const status = String(post.status || "published").toLowerCase();
    if (["draft", "deleted"].includes(status)) return false;
    const release = Date.parse(post.scheduledAt || post.publishedAt || post.date || "");
    return status !== "scheduled" || (Number.isFinite(release) && release <= Date.now());
  })
  .filter((post) => /^[a-z0-9-]+$/.test(post.slug || ""))
  .sort((a, b) => Date.parse(b.publishedAt || b.date || 0) - Date.parse(a.publishedAt || a.date || 0));

const escape = (value) => String(value || "").replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);
const author = (post) => typeof post.author === "string" ? post.author : post.author?.name || "Echoes of Gaza";
const url = (post) => `${ORIGIN}/blog/${post.slug}/`;
const summary = (post) => String(post.subtitle || "").replace(/\s+/g, " ").trim();
const cleanContent = (content) => String(content || "")
  .replace(/<(script|style|head|title|meta|link)\b[^>]*>(?:[\s\S]*?<\/\1>)?/gi, "")
  .replace(/<\/?(?:html|body|main)\b[^>]*>/gi, "")
  .replace(/\son\w+\s*=\s*(?:"[^"]*"|'[^']*')/gi, "")
  .replace(/[\t ]+$/gm, "");

const blogTemplate = await fs.readFile("blog.html", "utf8");

for (const post of posts) {
  const canonical = url(post);
  const headline = escape(post.title);
  const description = escape(summary(post));
  const image = post.shareImage || post.featureImage || "";
  const schema = {
    "@context": "https://schema.org", "@type": "BlogPosting",
    mainEntityOfPage: canonical, headline: post.title, description: summary(post),
    datePublished: post.publishedAt || post.date, author: { "@type": "Person", name: author(post) },
    publisher: { "@type": "Organization", name: "Echoes of Gaza", url: ORIGIN },
    ...(image ? { image } : {})
  };
  const articleHead = `
<title>${headline} | Echoes of Gaza</title><meta name="description" content="${description}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="article"><meta property="og:title" content="${headline}"><meta property="og:description" content="${description}">
<meta property="og:url" content="${canonical}">${image ? `<meta property="og:image" content="${escape(image)}">` : ""}
<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>`;
  const articleBody = `<a href="/blog" class="blog-breadcrumb">← Back to Voices</a>
<article><h1>${headline}</h1><p class="summary">${description}</p><p class="byline">By ${escape(author(post))} · <time datetime="${escape(post.date || post.publishedAt || "")}">${escape(post.date || post.publishedAt || "")}</time></p>
${cleanContent(post.content)}</article><p class="more"><a href="/blog?post=${post.slug}" rel="nofollow">View responses and join the discussion</a> · <a href="/blog">More voices and testimonies</a></p>`;
  const html = blogTemplate
    .replace(/<title>[\s\S]*?<\/title>/, "")
    .replace(/<meta\b[^>]*(?:name="(?:description|twitter:[^"]+)"|property="(?:og:|article:)[^"]+")[^>]*>/g, "")
    .replace(/<link rel="canonical"[^>]*>/, "")
    .replace("<head>", () => `<head><meta name="eog-article" content="${escape(post.slug)}">${articleHead}`)
    .replace(/(<main id="app-container"[^>]*>)[\s\S]*?(<\/main>)/,
      (_, opening, closing) => `${opening}<div class="blog-post-body mx-auto px-5 py-10 md:py-12">${articleBody}</div>${closing}`);
  const directory = path.join("blog", post.slug);
  await fs.mkdir(directory, { recursive: true });
  await fs.writeFile(path.join(directory, "index.html"), html.replace(/[ \t]+$/gm, ""));
  if (post.path && /^[a-z0-9-]+\.html$/.test(post.path)) {
    const alternate = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex,follow"><link rel="canonical" href="${canonical}"><meta http-equiv="refresh" content="0;url=${canonical}"><title>${headline} | Echoes of Gaza</title></head><body><p>This article moved to <a href="${canonical}">${headline}</a>.</p></body></html>\n`;
    await fs.writeFile(path.join("blog", post.path), alternate);
  }
}

const blogPath = "blog.html";
let blog = await fs.readFile(blogPath, "utf8");
const fallback = `<section class="max-w-[1100px] mx-auto px-5 py-10 md:py-12" aria-label="Voices and testimonies">
  <h1 class="font-serif text-4xl md:text-6xl font-bold text-off-white mb-4">Voices</h1>
  <p class="text-ash-gray mb-8">Essays, poems and firsthand accounts from people writing about Palestine.</p>
  <ul class="space-y-5">${posts.map((post) => `<li><a href="/blog/${post.slug}/" class="text-off-white font-serif text-xl hover:underline">${escape(post.title)}</a><p class="text-ash-gray text-sm">${escape(author(post))} · ${escape(post.date || "")}</p></li>`).join("")}</ul>
</section>`;
blog = blog.replace(/(<main id="app-container"[^>]*>)[\s\S]*?(<\/main>)/, `$1\n<!-- Static crawlable listing; the interactive view replaces this after loading. -->\n${fallback}\n$2`);
await fs.writeFile(blogPath, blog);
console.log(`Built ${posts.length} published article pages and the Voices fallback.`);
