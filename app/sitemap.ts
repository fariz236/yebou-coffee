import { origin } from "@/lib/site";
export default function sitemap() {
  return ["en", "ar"].map((lang) => ({
    url: origin + "/" + lang,
    alternates: { languages: { en: origin + "/en", ar: origin + "/ar" } },
  }));
}
