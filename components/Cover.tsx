"use client";

import Image from "next/image";
import { ArrowDown, ArrowUpRight, MapPin, X } from "lucide-react";
import { useRef } from "react";
import { directions, instagram, navigation, type Local } from "@/lib/site";
import menu from "@/lib/menu.json";

const espresso = menu[1];
const featured = espresso.items.find(
  (item) => item.image === "/photos/americano.jpg",
)!;

export function Language({ l, suffix = "" }: Local & { suffix?: string }) {
  return (
    <a
      className="language"
      href={(l ? "/en" : "/ar") + suffix}
      lang={l ? "en" : "ar"}
      hrefLang={l ? "en" : "ar"}
    >
      {l ? "English" : "العربية"}
    </a>
  );
}

export function Cover({ l }: Local) {
  const drawer = useRef<HTMLDialogElement>(null);
  const detail = useRef<HTMLDialogElement>(null);
  const close = l ? "إغلاق" : "Close";
  return (
    <>
      <section className="cover" id="top" aria-labelledby="headline">
        <div className="exposure">
          <picture>
            <source
              media="(max-aspect-ratio: 6/5)"
              type="image/avif"
              srcSet="/photos/americano-stone.avif"
            />
            <source
              media="(max-aspect-ratio: 6/5)"
              srcSet="/photos/americano-stone.jpg"
            />
            <source type="image/avif" srcSet="/photos/coffee-pair.avif" />
            <Image
              className="negative"
              src="/photos/coffee-pair.jpg"
              width={1280}
              height={853}
              alt={l ? "أمريكانو مثلج من يِبو" : "Yebou iced Americano"}
              loading="eager"
              fetchPriority="high"
            />
          </picture>
          <div className="shutter" />
        </div>
        <header className="mast">
          <nav aria-label={l ? "روابط رئيسية" : "Main"}>
            {navigation.slice(0, 3).map(([id, en, ar]) => (
              <a key={id} href={"#" + id}>
                {l ? ar : en}
              </a>
            ))}
          </nav>
          <a className="mobile-menu" href="#menu">
            {l ? "القائمة" : "Menu"}
          </a>
          <a className="brand" href="#top" aria-label={l ? "يِبو" : "Yebou"}>
            <Image
              src="/yebou.png"
              width={120}
              height={62}
              alt="Yebou"
              priority
            />
          </a>
          <div className="right-links">
            <Language l={l} />
            <a className="location-link" href="#visit">
              {l ? "زورونا" : "Visit us"}
            </a>
            <button
              className="hamburger"
              aria-label={l ? "فتح التنقل" : "Open navigation"}
              aria-haspopup="dialog"
              onClick={() => drawer.current?.showModal()}
            >
              <i />
              <i />
              <i />
            </button>
          </div>
        </header>
        <button
          className="focus-tag"
          aria-haspopup="dialog"
          onClick={() => detail.current?.showModal()}
        >
          <span>{featured.name[l]}</span>
          <span aria-hidden="true">·</span>
          <bdi>
            {featured.price} {l ? "ر.ق" : "QAR"}
          </bdi>
          <ArrowUpRight
            size={14}
            className="direction"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </button>
        <div className="cover-copy">
          <h1 id="headline">
            <span>
              <span>{l ? "حُضّر" : "Brewed"}</span>
            </span>{" "}
            <span>
              <em>{l ? "بحُبّ" : "with love"}</em>
            </span>
          </h1>
          <p className="caption-location">
            {l
              ? "قهوة مختصّة في المرخية، الدوحة، قطر."
              : "Specialty coffee in Al Markhiya, Doha."}
          </p>
          <div className="hero-actions">
            <a href="#menu" className="hero-menu">
              {l ? "تصفّح القائمة" : "Explore menu"}
              <ArrowUpRight
                className="direction"
                size={16}
                aria-hidden="true"
              />
            </a>
            <a href={directions} className="line-link hero-directions">
              <MapPin size={16} aria-hidden="true" />
              {l ? "الاتجاهات" : "Get directions"}
            </a>
          </div>
        </div>
        <a
          className="scroll-cue"
          href="#story"
          aria-label={l ? "انتقل إلى حكايتنا" : "Scroll to our story"}
        >
          <ArrowDown strokeWidth={1.25} />
        </a>
      </section>
      <dialog
        ref={drawer}
        className="drawer"
        aria-label={l ? "التنقل" : "Navigation"}
        data-lenis-prevent
        onClick={(e) => {
          if (e.target === e.currentTarget) drawer.current?.close();
        }}
      >
        <div className="contents-panel">
          <button
            className="close circle"
            onClick={() => drawer.current?.close()}
            aria-label={close}
          >
            <X size={20} />
          </button>
          <div className="drawer-mark">
            <Language l={l} />
          </div>
          <nav>
            {navigation.map(([id, en, ar]) => (
              <a
                href={"#" + id}
                key={id}
                onClick={() => drawer.current?.close()}
              >
                {l ? ar : en}
                <ArrowUpRight
                  size={24}
                  strokeWidth={1.2}
                  className="direction"
                />
              </a>
            ))}
          </nav>
          <a href={instagram} dir="ltr">
            @yebou.qa
          </a>
        </div>
      </dialog>
      <dialog
        aria-labelledby="featured-name"
        ref={detail}
        data-lenis-prevent
        onClick={(e) => {
          if (e.target === e.currentTarget) detail.current?.close();
        }}
      >
        <button
          className="close circle"
          aria-label={close}
          onClick={() => detail.current?.close()}
        >
          <X size={20} />
        </button>
        <div className="detail">
          <Image
            src={featured.image}
            width={853}
            height={1280}
            alt={featured.name[l]}
          />
          <div className="detail-copy">
            <h2 id="featured-name">
              <em>{featured.name[l]}</em>
            </h2>
            <bdi>
              {featured.price} {l ? "ر.ق" : "QAR"}
            </bdi>
            <p>{featured.description[l]}</p>
            <a
              className="line-link"
              href="#cold"
              onClick={() => detail.current?.close()}
            >
              {l ? "المشروبات الباردة" : "Iced coffees"}{" "}
              <ArrowUpRight className="direction" size={16} />
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
