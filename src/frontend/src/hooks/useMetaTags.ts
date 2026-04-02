import { useEffect } from "react";

interface MetaTagsOptions {
  title: string;
  description: string;
  ogImage?: string;
  ogType?: string;
}

export function useMetaTags({
  title,
  description,
  ogImage,
  ogType = "website",
}: MetaTagsOptions) {
  useEffect(() => {
    document.title = `${title} | ROOH — Soulful Dining`;

    const setMeta = (name: string, content: string, property?: boolean) => {
      const attr = property ? "property" : "name";
      let el = document.querySelector(
        `meta[${attr}="${name}"]`,
      ) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.content = content;
    };

    setMeta("description", description.substring(0, 160));
    setMeta("og:title", title, true);
    setMeta("og:description", description.substring(0, 160), true);
    setMeta("og:type", ogType, true);
    if (ogImage) {
      const absImage = ogImage.startsWith("http")
        ? ogImage
        : `${window.location.origin}${ogImage}`;
      setMeta("og:image", absImage, true);
      setMeta("twitter:image", absImage);
      setMeta("twitter:card", "summary_large_image");
    } else {
      setMeta("twitter:card", "summary");
    }
    setMeta("twitter:title", title);
    setMeta("twitter:description", description.substring(0, 160));
  }, [title, description, ogImage, ogType]);
}
