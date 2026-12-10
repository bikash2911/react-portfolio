import { useEffect } from "react";

function SEO({ title, description, path, noindex = false }) {
  useEffect(() => {
    // Page title update
    document.title = title;

    // Meta tag create or update गर्ने function
    const updateMeta = (attribute, key, content) => {
      let tag = document.querySelector(`meta[${attribute}="${key}"]`);

      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attribute, key);
        document.head.appendChild(tag);
      }

      tag.setAttribute("content", content);
    };

    // Canonical URL
    const canonicalUrl = `${window.location.origin}${path}`;

    let canonical = document.querySelector('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }

    canonical.setAttribute("href", canonicalUrl);

    // Robots
    updateMeta("name", "robots", noindex ? "noindex, follow" : "index, follow");

    // Meta Description
    updateMeta("name", "description", description);

    // Open Graph
    updateMeta("property", "og:type", "website");
    updateMeta("property", "og:url", canonicalUrl);
    updateMeta("property", "og:title", title);
    updateMeta("property", "og:description", description);
    updateMeta("property", "og:image", "https://bikashrai.com/og-img.webp");

    // Twitter Card
    updateMeta("name", "twitter:card", "summary_large_image");
    updateMeta("name", "twitter:title", title);
    updateMeta("name", "twitter:description", description);
    updateMeta("name", "twitter:image", "https://bikashrai.com/og-img.webp");
  }, [title, description, path, noindex]);

  return null;
}

export default SEO;
