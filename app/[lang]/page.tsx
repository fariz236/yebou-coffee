import { instagram, phone, maps, origin } from "@/lib/site";
import {
  Philosophy,
  Craft,
  TakeHome,
  Visit,
  Footer,
} from "@/components/Sections";
import { Menu } from "@/components/Menu";
import { PlainMenu } from "@/components/PlainMenu";
import { Motion } from "@/components/Motion";
import { Cover } from "@/components/Cover";
import { Selection } from "@/components/Selection";

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ view?: string | string[] }>;
}) {
  const { lang } = await params;
  const { view } = await searchParams;
  const l = lang === "ar" ? 1 : 0;
  const schema = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    "@id": origin + "/#cafe",
    name: "Yebou",
    alternateName: "يِبو",
    url: origin + "/" + lang,
    image: origin + "/photos/coffee-pair.jpg",
    logo: origin + "/yebou.png",
    telephone: phone,
    hasMap: maps,
    hasMenu: origin + "/" + lang + "#menu",
    sameAs: [instagram],
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Al Markhiya Petrol Station, Al Yousefiya Street, Madinat Khalifa North",
      addressLocality: "Doha",
      addressCountry: "QA",
    },
    currenciesAccepted: "QAR",
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <a className="skip" href="#menu">
        {l ? "تخطّ إلى القائمة" : "Skip to menu"}
      </a>
      <main>
        <Cover l={l} />
        <Philosophy l={l} />
        <Craft l={l} />
        <Selection l={l} />
        <Menu l={l} initialList={view === "list"} />
        <PlainMenu l={l} />
        <TakeHome l={l} />
        <Visit l={l} />
      </main>
      <Footer l={l} />
      <Motion />
    </>
  );
}
